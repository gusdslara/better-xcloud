import { BxLogger, type XcloudGamepad } from "./bx";

// Aims by dragging on the screen, for games with their own touch UI (Fortnite...): any stick input makes those
// games switch to their controller UI. While a finger is down on the right side of the screen the gyro rides on
// that finger, so finger and gyro aim together; otherwise it drags a virtual finger.
// Same behavior as scripts/gyro-custom-script.js, which is for hosts running the official Better xCloud script.

const SOURCE = 'bxGyro';
// Positions are fractions of the video's width / height
const POINTER_ID = 4242;
const ANCHOR = [0.55, 0.45];            // where the virtual finger lands: no buttons there
const MIN = [0.15, 0.08];
const MAX = [0.95, 0.85];
const PER_DEG = 0.004;                  // screen widths per degree at 100%
const ASPECT = 16 / 9;
const IDLE_MS = 120;                    // lift the virtual finger after this long without movement
const CARRIER_MIN_X = 0.45;             // real fingers right of this carry the gyro (left = move stick)
const NOISE_DPS = 1.2;                  // slower than this = hand tremor / sensor noise

type Finger = {
    id: number; carrier: boolean;
    // Offset added by the gyro
    ox: number; oy: number;
    x: number; y: number; cw: number; ch: number;
    width: number; height: number; pressure: number; twist: number;
};

const clamp = (val: number, min: number, max: number) => val < min ? min : (val > max ? max : val);

export class GyroTouch {
    private fingers: Map<number, Finger> = new Map();
    private down = false;
    private px = 0;
    private py = 0;
    private rx = 0;
    private ry = 0;
    private movedAt = 0;
    private tickAt = 0;

    /** When a real finger last touched the stream */
    lastTouchAt = 0;

    /** `isRiding`: whether the gyro may move the real fingers right now */
    constructor(private isRiding: () => boolean) {}

    get hasCarrier(): boolean {
        for (const finger of this.fingers.values()) {
            if (finger.carrier) {
                return true;
            }
        }
        return false;
    }

    /** Real fingers reach the server through inputChannel.queuePointerInput(): hook it to see them */
    hook(): ((timestamp: number, events: any[]) => void) | null {
        const channel = window.BX_EXPOSED?.inputChannel as any;
        if (!channel || typeof channel.queuePointerInput !== 'function') {
            return null;
        }

        if (!channel._bxGyroQueuePointer) {
            const orig = channel.queuePointerInput.bind(channel);
            channel._bxGyroQueuePointer = orig;
            channel.queuePointerInput = (timestamp: number, events: any[]) => {
                if (Array.isArray(events)) {
                    try {
                        events = events.map(this.onRealPointer);
                    } catch (e) {
                        BxLogger.warning('GyroTouch', e);
                    }
                }
                return orig(timestamp, events);
            };
        }
        return channel._bxGyroQueuePointer;
    }

    private shifted(finger: Finger, type: string) {
        return {
            pointerId: finger.id,
            type,
            x: clamp(finger.x + finger.ox * finger.cw, 0, finger.cw),
            y: clamp(finger.y + finger.oy * finger.ch, 0, finger.ch),
            width: finger.width, height: finger.height,
            pressure: finger.pressure, twist: finger.twist,
            clientWidth: finger.cw, clientHeight: finger.ch,
        };
    }

    private onRealPointer = (ev: any) => {
        if (!ev || ev.pointerId === POINTER_ID) {
            return ev;
        }
        this.lastTouchAt = performance.now();

        const $video = document.querySelector<HTMLVideoElement>('#game-stream video');
        const cw = ev.clientWidth || $video?.scrollWidth || window.innerWidth;
        const ch = ev.clientHeight || $video?.scrollHeight || window.innerHeight;

        let finger = this.fingers.get(ev.pointerId);
        if (ev.type === 'pointerdown' || !finger) {
            finger = { id: ev.pointerId, carrier: ev.x / cw > CARRIER_MIN_X, ox: 0, oy: 0 } as Finger;
            this.fingers.set(ev.pointerId, finger);
            // The real finger takes over the aiming, the game follows only one finger
            finger.carrier && this.lift();
        }

        Object.assign(finger, {
            x: ev.x, y: ev.y, cw, ch,
            width: ev.width, height: ev.height, pressure: ev.pressure, twist: ev.twist,
        });

        if (ev.type === 'pointerup' || ev.type === 'pointercancel') {
            this.fingers.delete(ev.pointerId);
        }

        // A finger that was moved by the gyro keeps its offset until it is lifted, or the aim would jump back
        const moved = finger.ox !== 0 || finger.oy !== 0;
        return finger.carrier && (moved || this.isRiding()) ? this.shifted(finger, ev.type) : ev;
    }

    private pointer(type: 'pointerdown' | 'pointermove' | 'pointerup') {
        const session = window.BX_EXPOSED?.streamSession;
        if (!session || typeof session.onVirtualPointerInput !== 'function') {
            return;
        }

        try {
            // Same shape the touch controller uses: position relative to a 1x1 client area
            session.onVirtualPointerInput(SOURCE, performance.now(), {
                pointerId: POINTER_ID,
                type,
                x: this.px, y: this.py,
                width: 0.02, height: 0.02,
                pressure: type === 'pointerup' ? 0 : 0.5,
                twist: 0,
                clientWidth: 1, clientHeight: 1,
            });
        } catch (e) {
            BxLogger.warning('GyroTouch', e);
        }
    }

    private lift() {
        if (this.down) {
            this.down = false;
            this.pointer('pointerup');
        }
    }

    /** Stop aiming: lifts the virtual finger, real fingers stay where they are */
    release() {
        this.lift();
        this.rx = this.ry = 0;
        this.tickAt = 0;
    }

    reset() {
        this.release();
        this.fingers.clear();
        this.lastTouchAt = 0;
    }

    /** Once per frame, rates in deg/s (right, up) with the sensitivity already applied. True when something moved. */
    tick(rightRate: number, upRate: number): boolean {
        const now = performance.now();
        const dt = this.tickAt ? clamp((now - this.tickAt) / 1000, 0, 0.05) : 0;
        this.tickAt = now;

        const queue = this.hook();
        this.rx += (rightRate - this.rx) * 0.6;
        this.ry += (upRate - this.ry) * 0.6;

        if (Math.hypot(this.rx, this.ry) < NOISE_DPS) {
            this.down && now - this.movedAt > IDLE_MS && this.lift();
            return false;
        }
        this.movedAt = now;

        const dx = this.rx * PER_DEG * dt;
        const dy = -this.ry * PER_DEG * ASPECT * dt;

        // Fingers on the right side of the screen: add the gyro movement to them
        let carried = false;
        if (queue) {
            for (const finger of this.fingers.values()) {
                if (!finger.carrier) {
                    continue;
                }
                carried = true;
                finger.ox = clamp(finger.ox + dx, 0.02 - finger.x / finger.cw, 0.98 - finger.x / finger.cw);
                finger.oy = clamp(finger.oy + dy, 0.02 - finger.y / finger.ch, 0.98 - finger.y / finger.ch);
                queue(now, [this.shifted(finger, 'pointermove')]);
            }
        }
        if (carried) {
            this.lift();
            return true;
        }

        // Nobody is touching: drag a virtual finger
        if (!this.down) {
            // Put the finger down first; start dragging on the next frame
            this.px = ANCHOR[0];
            this.py = ANCHOR[1];
            this.down = true;
            this.pointer('pointerdown');
            return true;
        }

        this.px += dx;
        this.py += dy;
        const out = this.px < MIN[0] || this.px > MAX[0] || this.py < MIN[1] || this.py > MAX[1];
        this.px = clamp(this.px, MIN[0], MAX[0]);
        this.py = clamp(this.py, MIN[1], MAX[1]);
        this.pointer('pointermove');
        // Ran out of screen: lift, the next frame lands on the anchor again
        out && this.lift();
        return true;
    }
}
