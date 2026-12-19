// Better xCloud 6.7.13 limits the video bitrate by editing the "b=AS:" line of the offer's video section. When
// that line is missing it adds one before the next "m=" line, so the limit is lost when video is the last media
// of the description (what xCloud sends). This adds the missing line in the right place, right after "m=", "i="
// and "c="; Better xCloud's own code then finds it and sets the value as usual.

const MAX_BITRATE = 15 * 1024 * 1000; // Better xCloud's "unlimited"

function maxVideoKbps(): number {
    try {
        const value = JSON.parse(localStorage.getItem('BetterXcloud') || '{}')['stream.video.maxBitrate'];
        return typeof value === 'number' && value > 0 && value < MAX_BITRATE ? Math.round(value / 1000) : 0;
    } catch (e) {
        return 0;
    }
}

export function addMissingVideoBandwidth(sdp: string, kbps: number): string {
    const lines = sdp.split('\r\n');
    const start = lines.findIndex(l => l.startsWith('m=video'));
    if (start < 0) {
        return sdp;
    }
    let i = start + 1;
    while (i < lines.length && (lines[i].startsWith('i=') || lines[i].startsWith('c='))) {
        i++;
    }
    if (lines[i]?.startsWith('b=')) {
        return sdp;
    }
    lines.splice(i, 0, `b=AS:${kbps}`);
    return lines.join('\r\n');
}

function patchConnection(pc: RTCPeerConnection) {
    // Own property: runs before the prototype's setLocalDescription, which is Better xCloud's wrapper
    const next = pc.setLocalDescription;
    pc.setLocalDescription = function (this: RTCPeerConnection, description?: RTCLocalSessionDescriptionInit) {
        const kbps = maxVideoKbps();
        if (kbps && description?.sdp) {
            try {
                arguments[0] = { type: description.type, sdp: addMissingVideoBandwidth(description.sdp, kbps) };
            } catch (e) {}
        }
        return next.apply(this, arguments as any);
    } as any;
}

export function setupSdpFix() {
    // Better xCloud replaces window.RTCPeerConnection with a function of its own, so the connections' prototype
    // is not reachable from here: wrap the constructor and patch each connection instead
    const Base = window.RTCPeerConnection as any;
    if (!Base || Base.__bxGyroSdpFix) {
        return;
    }
    const Wrapped = function (this: any, ...args: any[]) {
        const pc = new Base(...args);
        try {
            patchConnection(pc);
        } catch (e) {}
        return pc;
    } as any;
    Wrapped.prototype = Base.prototype;
    Object.setPrototypeOf(Wrapped, Base);
    Wrapped.__bxGyroSdpFix = true;
    (window as any).RTCPeerConnection = Wrapped;
}
