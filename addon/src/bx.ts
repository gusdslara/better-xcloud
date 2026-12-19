// Compatibility layer: everything the add-on needs from Better xCloud, read only through what the official
// script exposes on `window` (BX_EXPOSED, BxEventBus, BxLogger, its localStorage keys and CSS classes).
// Nothing here patches Better xCloud itself.

import { STRINGS } from './strings';

/** One gamepad report as xCloud's input channel sends it */
export type XcloudGamepad = {
    GamepadIndex: number;
    A: number; B: number; X: number; Y: number;
    LeftShoulder: number; RightShoulder: number;
    LeftTrigger: number; RightTrigger: number;
    View: number; Menu: number;
    LeftThumb: number; RightThumb: number;
    DPadUp: number; DPadDown: number; DPadLeft: number; DPadRight: number;
    Nexus: number;
    LeftThumbXAxis: number; LeftThumbYAxis: number;
    RightThumbXAxis: number; RightThumbYAxis: number;
    PhysicalPhysicality: number;
    VirtualPhysicality: number;
    Dirty: boolean;
    Virtual: boolean;
};

declare global {
    interface Window {
        BX_EXPOSED?: any;
        BxEventBus?: any;
        BxLogger?: any;
        AppInterface?: any;
        BX_GYRO?: any;
        BX_STREAM_SETTINGS?: any;
    }
}

const w = window as any;

/** Better xCloud is loaded and exposes what the add-on uses */
export function bxReady(): boolean {
    return !!(w.BX_EXPOSED && w.BxEventBus && w.BxEventBus.Stream && w.BxEventBus.Script);
}

export function bxVersion(): string {
    // The settings dialog shows it; the script sets no global with it, so read the header of the dialog when needed
    return (document.querySelector('.bx-settings-dialog .bx-settings-title, a[href*="better-xcloud"] span') as HTMLElement | null)?.textContent || '';
}

/** xCloud's input channel, exposed by Better xCloud's patcher */
export function inputChannel(): any {
    return w.BX_EXPOSED?.inputChannel;
}

/** xCloud's stream session, exposed by Better xCloud's patcher */
export function streamSession(): any {
    return w.BX_EXPOSED?.streamSession;
}

// Stream state, followed through Better xCloud's event bus
const state = {
    isPlaying: false,
};

export const STATES = {
    get isPlaying() {
        return state.isPlaying;
    },
    currentStream: {
        get titleInfo() {
            try {
                return w.BX_EXPOSED?.getTitleInfo?.();
            } catch (e) {
                return undefined;
            }
        },
    },
    userAgent: {
        capabilities: {
            get touch() {
                return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
            },
        },
    },
};

type Callback = (payload: any) => void;

/** The add-on's own events (gyro.*), plus a bridge to Better xCloud's buses for stream and dialog events */
class Bus {
    private listeners = new Map<string, Set<Callback>>();
    constructor(private group: 'Stream' | 'Script') {}

    on(event: string, cb: Callback) {
        if (event.startsWith('gyro.')) {
            (this.listeners.get(event) || this.listeners.set(event, new Set()).get(event)!).add(cb);
            return;
        }
        // Better xCloud's own events
        w.BxEventBus?.[this.group]?.on(event, cb);
    }

    off(event: string, cb: Callback) {
        if (event.startsWith('gyro.')) {
            this.listeners.get(event)?.delete(cb);
            return;
        }
        w.BxEventBus?.[this.group]?.off(event, cb);
    }

    emit(event: string, payload: any) {
        // Only the add-on's events: emitting on Better xCloud's bus would also call into its Android app
        for (const cb of this.listeners.get(event) || []) {
            try {
                cb(payload);
            } catch (e) {
                BxLogger.error('BxGyro', e);
            }
        }
    }
}

export const BxEventBus = {
    Stream: new Bus('Stream'),
    Script: new Bus('Script'),
};

export function followStreamState() {
    // Loaded in the middle of a stream (a custom script can run late): start from what the page shows
    state.isPlaying = !!document.querySelector('#game-stream video');
    BxEventBus.Stream.on('state.playing', () => (state.isPlaying = true));
    BxEventBus.Stream.on('state.stopped', () => (state.isPlaying = false));
}

export const BxLogger = {
    info: (tag: string, ...args: any[]) => w.BxLogger?.info?.(tag, ...args),
    warning: (tag: string, ...args: any[]) => w.BxLogger?.warning?.(tag, ...args),
    error: (tag: string, ...args: any[]) => (w.BxLogger?.error ? w.BxLogger.error(tag, ...args) : console.error('[BxGyro]', tag, ...args)),
};

export const AppInterface = w.AppInterface;

export const UserAgent = {
    isSafari: () => /^((?!chrome|android).)*safari/i.test(navigator.userAgent),
    isMobile: () => /android|iphone|ipad/i.test(navigator.userAgent),
};

/** Language of Better xCloud's UI (its own setting), else the browser's */
export function locale(): 'en' | 'es' | 'pt' {
    const code = (localStorage.getItem('BetterXcloud.Locale') || navigator.language || 'en').toLowerCase();
    return code.startsWith('pt') ? 'pt' : code.startsWith('es') ? 'es' : 'en';
}

export function t(key: string): string {
    const entry = STRINGS[key];
    if (!entry) {
        return key;
    }
    return entry[locale()] || entry.en;
}

/** A toast with Better xCloud's look (its CSS styles .bx-toast) */
export const Toast = {
    $wrapper: null as HTMLElement | null,
    timer: 0,
    show(msg: string, status?: string, _opts?: { instant?: boolean }) {
        let $w = this.$wrapper;
        if (!$w) {
            $w = document.createElement('div');
            $w.className = 'bx-toast bx-offscreen bx-gyro-toast';
            $w.innerHTML = '<span class="bx-toast-msg"></span><span class="bx-toast-status"></span>';
            this.$wrapper = $w;
        }
        $w.isConnected || document.documentElement.appendChild($w);
        ($w.querySelector('.bx-toast-msg') as HTMLElement).textContent = msg;
        const $status = $w.querySelector('.bx-toast-status') as HTMLElement;
        $status.textContent = status || '';
        $status.classList.toggle('bx-gone', !status);
        $w.classList.remove('bx-offscreen', 'bx-hide');
        window.clearTimeout(this.timer);
        this.timer = window.setTimeout(() => $w!.classList.add('bx-hide'), 2000);
    },
};

export function generateVirtualControllerMapping(index: number, override: Partial<XcloudGamepad> = {}): XcloudGamepad {
    return Object.assign({
        GamepadIndex: index,
        A: 0, B: 0, X: 0, Y: 0,
        LeftShoulder: 0, RightShoulder: 0,
        LeftTrigger: 0, RightTrigger: 0,
        View: 0, Menu: 0,
        LeftThumb: 0, RightThumb: 0,
        DPadUp: 0, DPadDown: 0, DPadLeft: 0, DPadRight: 0,
        Nexus: 0,
        LeftThumbXAxis: 0, LeftThumbYAxis: 0,
        RightThumbXAxis: 0, RightThumbYAxis: 0,
        PhysicalPhysicality: 0,
        VirtualPhysicality: 0,
        Dirty: false,
        Virtual: false,
    }, override);
}

const GYRO_CAPABLE_REGEX = /054c|057e|28de|2dc8|dualsense|dualshock|wireless controller|pro controller|joy-con|steam controller|8bitdo|flydigi|gulikit/i;
const MOTION_SENSOR_GAMEPAD_REGEX = /motion sensors|accelerometer|gyroscope/i;

export function isMotionSensorSubGamepad(gamepad: Gamepad | null | undefined): boolean {
    if (!gamepad) {
        return false;
    }
    return MOTION_SENSOR_GAMEPAD_REGEX.test(gamepad.id) || (gamepad.buttons.length === 0 && gamepad.axes.length >= 6);
}

export function isGyroCapableGamepad(gamepad: Gamepad | null | undefined): boolean {
    if (!gamepad) {
        return false;
    }
    if (isMotionSensorSubGamepad(gamepad)) {
        return true;
    }
    if ((gamepad as any).pose && ((gamepad as any).pose.angularVelocity || (gamepad as any).pose.orientation)) {
        return true;
    }
    return GYRO_CAPABLE_REGEX.test(gamepad.id);
}
