// The add-on's UI, added to Better xCloud's own pages through the DOM: a section in the Controller tab of its
// settings dialog and a button in the stream menu. Both use Better xCloud's CSS classes, so they look the same.

import { BxEventBus, Toast, t } from './bx';
import { GyroManager } from './gyro-manager';
import { GyroMode, StreamPref, definitions, getStreamPref, setStreamPref } from './prefs';

const ICON = "<circle cx='16' cy='16' r='13'/><ellipse cx='16' cy='16' rx='13' ry='5.5'/><ellipse cx='16' cy='16' rx='5.5' ry='13'/><circle cx='16' cy='16' r='2' fill='#fff'/>";
const SECTION_CLASS = 'bx-gyro-section';

const ORDER: StreamPref[] = [
    StreamPref.GYRO_MODE,
    StreamPref.GYRO_SOURCE,
    StreamPref.GYRO_OUTPUT,
    StreamPref.GYRO_STICK,
    StreamPref.GYRO_BEHAVIOR,
    StreamPref.GYRO_AXES,
    StreamPref.GYRO_SENSITIVITY_X,
    StreamPref.GYRO_SENSITIVITY_Y,
    StreamPref.GYRO_DEADZONE,
    StreamPref.GYRO_INVERT_X,
    StreamPref.GYRO_INVERT_Y,
    StreamPref.GYRO_TOGGLE_BUTTON,
];

function el<K extends keyof HTMLElementTagNameMap>(tag: K, props: Record<string, any> = {}, ...children: (Node | string | false | null | undefined)[]): HTMLElementTagNameMap[K] {
    const $e = document.createElement(tag);
    for (const [k, v] of Object.entries(props)) {
        if (k === 'class') {
            $e.className = v;
        } else if (k === 'style') {
            $e.style.cssText = v;
        } else if (k.startsWith('on')) {
            $e.addEventListener(k.substring(2), v);
        } else {
            $e.setAttribute(k, v);
        }
    }
    for (const c of children) {
        c && $e.append(c);
    }
    return $e;
}

function svgIcon(): SVGSVGElement {
    const $svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    for (const [k, v] of [['viewBox', '0 0 32 32'], ['fill', 'none'], ['stroke', '#fff'], ['stroke-width', '2'], ['stroke-linecap', 'round'], ['stroke-linejoin', 'round']]) {
        $svg.setAttribute(k, v);
    }
    $svg.innerHTML = ICON;
    return $svg;
}

function control(key: StreamPref): HTMLElement {
    const def = definitions()[key];
    const value = getStreamPref(key);
    const id = 'bx_gyro_' + key.replace('.', '_');

    if (def.options) {
        const $select = el('select', { id, class: 'bx-gyro-select', tabindex: '0' });
        for (const [v, label] of Object.entries(def.options)) {
            const $opt = el('option', { value: v }, label);
            v === value && ($opt.selected = true);
            $select.append($opt);
        }
        $select.addEventListener('input', () => {
            setStreamPref(key, $select.value);
            if (key === StreamPref.GYRO_MODE && $select.value !== GyroMode.OFF) {
                GyroManager.getInstance().requestDevicePermissions();
            }
        });
        return $select;
    }

    if (typeof def.default === 'boolean') {
        const $check = el('input', { id, type: 'checkbox', class: 'bx-focusable', tabindex: '0' }) as HTMLInputElement;
        $check.checked = !!value;
        $check.addEventListener('input', () => setStreamPref(key, $check.checked));
        return $check;
    }

    // Number: - value + (the same shape as Better xCloud's stepper), plus a range for touch
    let current = value as number;
    const step = def.steps || 1;
    const $value = el('span', { class: 'bx-gyro-value' });
    const $range = el('input', { id, type: 'range', min: String(def.min), max: String(def.max), step: String(step), class: 'bx-focusable', tabindex: '0' }) as HTMLInputElement;
    const set = (v: number) => {
        current = Math.max(def.min!, Math.min(def.max!, Math.round(v / step) * step));
        $value.textContent = current + (def.suffix || '');
        $range.value = String(current);
        setStreamPref(key, current);
    };
    $range.addEventListener('input', () => set(Number($range.value)));
    const $box = el('div', { class: 'bx-gyro-stepper' },
        el('button', { class: 'bx-button bx-focusable', type: 'button', tabindex: '0', onclick: () => set(current - step) }, '-'),
        $value,
        el('button', { class: 'bx-button bx-focusable', type: 'button', tabindex: '0', onclick: () => set(current + step) }, '+'),
        $range,
    );
    $value.textContent = current + (def.suffix || '');
    $range.value = String(current);
    return $box;
}

function row(key: StreamPref): HTMLElement {
    const def = definitions()[key];
    const $control = control(key);
    const multi = !!def.options;
    const $row = el('label', { class: 'bx-settings-row', for: $control.id || '' },
        el('span', { class: 'bx-settings-label' }, def.label),
        $control,
    );
    multi && ($row.dataset.multiLines = 'true');
    return $row;
}

function statusBox(): HTMLElement {
    const gyro = GyroManager.getInstance();
    const $status = el('div', { style: 'font-size:0.85rem;opacity:0.85;line-height:1.4' });
    const $debug = el('div', { style: 'font-size:0.7rem;opacity:0.7;line-height:1.4;font-family:monospace;user-select:text' });

    const update = () => {
        const status = gyro.getSensorStatus();
        const state = (active: boolean, available: boolean) => t(active ? 'gyro-state-active' : available ? 'gyro-state-ready' : 'gyro-state-none');
        const dev = state(status.deviceReceiving, status.deviceApiSupported);
        const ctrl = state(status.controllerGyroActive, status.controllerGamepadDetected);
        let detail = status.controllerName ? ` (${status.controllerName.replace(/\s*\(.*?\)\s*/g, '').trim()})` : '';
        const host = gyro.getHostControllers();
        if (!status.controllerGyroActive && host.length && !host.some(c => c.gyro)) {
            detail = ` (${host[0].name}: ${t('gyro-no-sensor')})`;
        }
        $status.textContent = `${t('device')}: ${dev}   |   ${t('controller')}: ${ctrl}${detail}`;
        $debug.textContent = gyro.getDebugLine();
    };
    update();
    BxEventBus.Stream.on('gyro.sensor.status', update);
    const timer = window.setInterval(() => {
        if (!$status.isConnected) {
            window.clearInterval(timer);
            return;
        }
        $status.offsetParent && update();
    }, 500);

    const buttons: HTMLElement[] = [
        el('button', { class: 'bx-button bx-focusable bx-full-width', type: 'button', tabindex: '0', onclick: (e: Event) => {
            e.preventDefault();
            gyro.recalibrate(true);
        } }, el('span', {}, t('gyro-recenter'))),
    ];
    // Hosts with a native bridge (CloudPad) find the controllers by themselves
    if (gyro.hasWebHidSupport() && !(window as any).CLOUDPAD) {
        buttons.push(el('button', { class: 'bx-button bx-primary bx-focusable bx-full-width', type: 'button', tabindex: '0', onclick: async (e: Event) => {
            e.preventDefault();
            await gyro.requestControllerHidAccess();
            update();
        } }, el('span', {}, t('gyro-connect-controller'))));
    }

    return el('div', { class: 'bx-settings-row', style: 'display:flex;flex-direction:column;gap:6px' }, $status, $debug, ...buttons);
}

function section(): HTMLElement {
    const $section = el('div', { class: SECTION_CLASS });
    $section.append(el('h2', {}, el('span', {}, t('gyro-section'))), statusBox(), ...ORDER.map(row));
    return $section;
}

const STYLE = `
.bx-gyro-section select.bx-gyro-select { width: 100%; padding: 8px; border-radius: 4px; font: inherit; }
.bx-gyro-stepper { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; justify-content: flex-end; }
.bx-gyro-stepper .bx-button { min-width: 44px; min-height: 36px; }
.bx-gyro-stepper .bx-gyro-value { min-width: 56px; text-align: center; font-family: var(--bx-monospaced-font, monospace); }
.bx-gyro-stepper input[type=range] { flex-basis: 100%; }
.bx-gyro-section .bx-full-width { width: 100%; min-height: 44px; }
`;

/** Adds the section whenever Better xCloud shows its Controller tab */
function watchSettingsDialog() {
    let timer = 0;

    const inject = () => {
        const $tab = document.querySelector<HTMLElement>('.bx-settings-dialog div[data-tab-group="controller"]');
        if ($tab && !$tab.querySelector('.' + SECTION_CLASS)) {
            $tab.append(section());
        }
    };

    // "dialog.shown" comes before the dialog is in the page, and the tab may be rendered later: check while open
    BxEventBus.Script.on('dialog.shown', () => {
        window.clearInterval(timer);
        timer = window.setInterval(inject, 150);
        window.setTimeout(inject, 0);
    });
    BxEventBus.Script.on('dialog.dismissed', () => {
        window.clearInterval(timer);
        timer = 0;
    });
}

/** A button in the stream menu (top left), next to Better xCloud's: tap toggles, long press cycles the source */
function watchStreamMenu() {
    let $btn: HTMLElement | null = null;
    let waited = 0;

    const sync = () => $btn?.classList.toggle('bx-stream-menu-button-on', GyroManager.getInstance().isEnabled());
    BxEventBus.Stream.on('gyro.state.changed', sync);

    const closeMenu = () => {
        const $grip = document.querySelector<HTMLButtonElement>('#StreamHud button[class^=GripHandle]');
        if ($grip && $grip.ariaExpanded === 'true') {
            for (let i = 0; i < 2; i++) {
                $grip.dispatchEvent(new PointerEvent('pointerdown'));
                $grip.click();
            }
        }
    };

    window.setInterval(() => {
        const $hud = document.querySelector('#StreamHud');
        const $org = $hud?.querySelector('div[class^=HUDButton]');
        if (!$hud || !$org) {
            waited = 0;
            return;
        }
        if ($btn && $hud.contains($btn)) {
            return;
        }
        // Better xCloud reorders this row when it adds its buttons: let it finish first
        const $parent = $org.parentElement!;
        const $bx = $parent.querySelector('button[title="Better xCloud"]');
        if (!$bx && ++waited < 4) {
            return;
        }
        if (!$btn) {
            const $new = (($bx && $bx.closest('div[class^=HUDButton]')) || $org).cloneNode(true) as HTMLElement;
            const $button = $new.querySelector('button');
            const $svg = $new.querySelector('svg');
            if (!$button || !$svg) {
                return;
            }
            $new.style.pointerEvents = '';
            $new.classList.remove('bx-stream-menu-button-on');
            $button.title = t('gyroscope');
            $svg.replaceWith(svgIcon());
            $new.addEventListener('click', e => {
                e.preventDefault();
                closeMenu();
                GyroManager.getInstance().toggle();
            });
            $new.addEventListener('contextmenu', e => {
                e.preventDefault();
                const source = GyroManager.getInstance().cycleSource();
                Toast.show(t('gyro-source'), definitions()[StreamPref.GYRO_SOURCE].options![source]);
            });
            $btn = $new;
        }
        $parent.appendChild($btn);
        sync();
    }, 1000);
}

export function setupUi() {
    const $style = document.createElement('style');
    $style.textContent = STYLE;
    (document.head || document.documentElement).append($style);
    watchSettingsDialog();
    watchStreamMenu();
}
