// The add-on's settings, kept in their own localStorage key so Better xCloud's storage is never touched.

import { t } from './bx';

export const enum GyroMode {
    OFF = 'off',
    ON = 'on',
    LT = 'lt',
    RT = 'rt',
}

export const enum GyroSource {
    AUTO = 'auto',
    DEVICE = 'device',
    CONTROLLER = 'controller',
}

// What the gyro moves
export const enum GyroOutput {
    AUTO = 'auto',
    STICK = 'stick',
    TOUCH = 'touch',
}

export const enum GyroStick {
    RS = 'rs',
    LS = 'ls',
}

export const enum GyroBehavior {
    AUTO = 'auto',
    MOTION = 'motion',
    TILT = 'tilt',
}

export const enum GyroAxes {
    AUTO = 'auto',
    BOTH = 'both',
    HORIZONTAL = 'x',
    VERTICAL = 'y',
}

// Controller button that turns the gyro on/off (held together with nothing else)
export const enum GyroToggleButton {
    NONE = 'none',
    L3 = 'l3',
    R3 = 'r3',
    VIEW_L3 = 'view+l3',
}

export const enum StreamPref {
    GYRO_MODE = 'gyro.mode',
    GYRO_SOURCE = 'gyro.source',
    GYRO_OUTPUT = 'gyro.output',
    GYRO_STICK = 'gyro.stick',
    GYRO_BEHAVIOR = 'gyro.behavior',
    GYRO_AXES = 'gyro.axes',
    GYRO_SENSITIVITY_X = 'gyro.sensitivityX',
    GYRO_SENSITIVITY_Y = 'gyro.sensitivityY',
    GYRO_DEADZONE = 'gyro.deadzone',
    GYRO_INVERT_X = 'gyro.invertX',
    GYRO_INVERT_Y = 'gyro.invertY',
    GYRO_TOGGLE_BUTTON = 'gyro.toggleButton',
}

export type PrefDefinition = {
    label: string;
    default: any;
    options?: Record<string, string>;
    min?: number;
    max?: number;
    steps?: number;
    suffix?: string;
};

export function definitions(): Record<StreamPref, PrefDefinition> {
    return {
        [StreamPref.GYRO_MODE]: {
            label: t('gyroscope'),
            default: GyroMode.OFF,
            options: {
                [GyroMode.OFF]: t('off'),
                [GyroMode.ON]: t('always-on'),
                [GyroMode.LT]: t('gyro-mode-lt'),
                [GyroMode.RT]: t('gyro-mode-rt'),
            },
        },
        [StreamPref.GYRO_SOURCE]: {
            label: t('gyro-source'),
            default: GyroSource.AUTO,
            options: {
                [GyroSource.AUTO]: t('auto'),
                [GyroSource.DEVICE]: t('device'),
                [GyroSource.CONTROLLER]: t('controller'),
            },
        },
        [StreamPref.GYRO_OUTPUT]: {
            label: t('gyro-output'),
            default: GyroOutput.AUTO,
            options: {
                [GyroOutput.AUTO]: t('auto'),
                [GyroOutput.STICK]: t('gyro-output-stick'),
                [GyroOutput.TOUCH]: t('gyro-output-touch'),
            },
        },
        [StreamPref.GYRO_STICK]: {
            label: t('gyro-stick'),
            default: GyroStick.RS,
            options: {
                [GyroStick.RS]: t('gyro-right-stick-aim'),
                [GyroStick.LS]: t('gyro-left-stick-racing'),
            },
        },
        [StreamPref.GYRO_BEHAVIOR]: {
            label: t('gyro-behavior'),
            default: GyroBehavior.AUTO,
            options: {
                [GyroBehavior.AUTO]: t('auto'),
                [GyroBehavior.MOTION]: t('gyro-behavior-motion'),
                [GyroBehavior.TILT]: t('gyro-behavior-tilt'),
            },
        },
        [StreamPref.GYRO_AXES]: {
            label: t('gyro-axes'),
            default: GyroAxes.AUTO,
            options: {
                [GyroAxes.AUTO]: t('auto'),
                [GyroAxes.BOTH]: t('gyro-axes-both'),
                [GyroAxes.HORIZONTAL]: t('gyro-axes-horizontal'),
                [GyroAxes.VERTICAL]: t('gyro-axes-vertical'),
            },
        },
        [StreamPref.GYRO_SENSITIVITY_X]: { label: t('horizontal-sensitivity'), default: 100, min: 5, max: 250, steps: 5, suffix: '%' },
        [StreamPref.GYRO_SENSITIVITY_Y]: { label: t('vertical-sensitivity'), default: 100, min: 0, max: 250, steps: 5, suffix: '%' },
        [StreamPref.GYRO_DEADZONE]: { label: t('gyro-deadzone'), default: 2, min: 0, max: 30, steps: 1, suffix: '%' },
        [StreamPref.GYRO_INVERT_X]: { label: t('gyro-invert-x'), default: false },
        [StreamPref.GYRO_INVERT_Y]: { label: t('gyro-invert-y'), default: false },
        [StreamPref.GYRO_TOGGLE_BUTTON]: {
            label: t('gyro-toggle-button'),
            default: GyroToggleButton.NONE,
            options: {
                [GyroToggleButton.NONE]: t('none'),
                [GyroToggleButton.L3]: 'L3',
                [GyroToggleButton.R3]: 'R3',
                [GyroToggleButton.VIEW_L3]: 'View + L3',
            },
        },
    };
}

export const STORAGE_KEY = 'BxGyro.Settings';
// Where CloudPad 0.2.x (the old fork) kept them: inside Better xCloud's stream settings
const LEGACY_KEY = 'BetterXcloud.Stream';

let cache: Record<string, any> | null = null;

function load(): Record<string, any> {
    if (cache) {
        return cache;
    }
    let data: Record<string, any> = {};
    try {
        data = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null') || {};
    } catch (e) {}

    if (!localStorage.getItem(STORAGE_KEY)) {
        try {
            const legacy = JSON.parse(localStorage.getItem(LEGACY_KEY) || '{}') || {};
            for (const key in legacy) {
                key.startsWith('gyro.') && (data[key] = legacy[key]);
            }
            Object.keys(data).length && localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        } catch (e) {}
    }
    cache = data;
    return data;
}

function valid(key: StreamPref, value: any): boolean {
    const def = definitions()[key];
    if (!def) {
        return false;
    }
    if (def.options) {
        return value in def.options;
    }
    if (typeof def.default === 'number') {
        return typeof value === 'number' && value >= (def.min ?? -Infinity) && value <= (def.max ?? Infinity);
    }
    return typeof value === typeof def.default;
}

export function getStreamPref<T = any>(key: StreamPref): T {
    const data = load();
    return (key in data && valid(key, data[key]) ? data[key] : definitions()[key].default) as T;
}

const changeListeners = new Set<(key: StreamPref, value: any) => void>();

export function onPrefChange(cb: (key: StreamPref, value: any) => void) {
    changeListeners.add(cb);
}

export function setStreamPref(key: StreamPref, value: any, _origin?: string) {
    if (!valid(key, value)) {
        return;
    }
    const data = load();
    data[key] = value;
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {}
    for (const cb of changeListeners) {
        cb(key, value);
    }
}
