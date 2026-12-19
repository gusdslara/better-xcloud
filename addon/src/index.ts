// BX Gyro: gyroscope aiming, touch aiming and their settings, as an add-on for the official Better xCloud script.
// It runs next to it (a userscript manager, the "Custom script" field of the Better xCloud Android app, or a host
// app such as CloudPad that injects both) and uses only what Better xCloud exposes on `window`.

import { BxLogger, STATES, bxReady, followStreamState } from './bx';
import { GyroManager, type ExternalGyroSample, type HostController } from './gyro-manager';
import { GyroToggleButton, StreamPref, getStreamPref, onPrefChange } from './prefs';
import { setupSdpFix } from './sdp-fix';
import { setupUi } from './ui';

declare const BX_GYRO_VERSION: string;

/** API for native hosts (CloudPad feeds controller and phone sensor samples through it) */
export type BxGyroApi = {
    version: string;
    feed(sample: ExternalGyroSample): void;
    setControllers(controllers: HostController[]): void;
    isActive(): boolean;
    source(): string;
    debug(): string;
    status(): ReturnType<GyroManager['getSensorStatus']>;
    toggle(force?: boolean): Promise<boolean>;
};

// Buttons of the standard gamepad mapping
const BTN_VIEW = 8;
const BTN_L3 = 10;
const BTN_R3 = 11;

/** The controller button chosen in the settings toggles the gyro (checked on press, not while held) */
function watchToggleButton() {
    let wasDown = false;
    window.setInterval(() => {
        const choice = getStreamPref<GyroToggleButton>(StreamPref.GYRO_TOGGLE_BUTTON);
        if (choice === GyroToggleButton.NONE || !STATES.isPlaying) {
            wasDown = false;
            return;
        }
        let down = false;
        for (const gp of navigator.getGamepads ? navigator.getGamepads() : []) {
            if (!gp || !gp.connected) {
                continue;
            }
            const b = (i: number) => !!gp.buttons[i]?.pressed;
            down ||= choice === GyroToggleButton.L3 ? b(BTN_L3) : choice === GyroToggleButton.R3 ? b(BTN_R3) : b(BTN_VIEW) && b(BTN_L3);
        }
        down && !wasDown && GyroManager.getInstance().toggle();
        wasDown = down;
    }, 50);
}

function start() {
    followStreamState();
    const gyro = GyroManager.getInstance();
    onPrefChange(() => gyro.refreshSettings());
    setupSdpFix();
    setupUi();
    watchToggleButton();

    const api: BxGyroApi = {
        version: BX_GYRO_VERSION,
        feed: sample => gyro.feedExternalSample(sample),
        setControllers: controllers => gyro.setHostControllers(controllers),
        isActive: () => gyro.isActivelyPolling(),
        source: () => gyro.getSource(),
        debug: () => gyro.getDebugLine(),
        status: () => gyro.getSensorStatus(),
        toggle: force => gyro.toggle(force),
    };
    window.BX_GYRO = api;
    window.dispatchEvent(new Event('bxgyro:ready'));
    BxLogger.info('BxGyro', 'ready', BX_GYRO_VERSION);
}

(() => {
    if (window.BX_GYRO || (window as any).__bxGyroLoading) {
        return;
    }
    (window as any).__bxGyroLoading = true;

    // Better xCloud runs at document-start; a userscript manager may run this one first
    if (bxReady()) {
        start();
        return;
    }
    const started = Date.now();
    const timer = window.setInterval(() => {
        if (bxReady()) {
            window.clearInterval(timer);
            start();
        } else if (Date.now() - started > 30000) {
            window.clearInterval(timer);
            console.warn('[BxGyro] Better xCloud not found: the add-on needs the official Better xCloud script');
        }
    }, 50);
})();
