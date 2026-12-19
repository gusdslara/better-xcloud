// ==UserScript==
// @name         BX Gyro (add-on for Better xCloud)
// @namespace    https://github.com/gusdslara
// @version      1.0.0
// @description  Gyroscope aiming (phone or controller), touch aiming and their settings, on top of the official Better xCloud script
// @author       gusdslara
// @license      MIT
// @match        https://www.xbox.com/*/play*
// @run-at       document-start
// @grant        none
// @updateURL    https://raw.githubusercontent.com/gusdslara/better-xcloud/main/addon/dist/bx-gyro.meta.js
// @downloadURL  https://github.com/gusdslara/better-xcloud/releases/latest/download/bx-gyro.user.js
// ==/UserScript==
"use strict";
(() => {
  var { defineProperty: __defProp, getOwnPropertyNames: __getOwnPropNames, getOwnPropertyDescriptor: __getOwnPropDesc } = Object, __hasOwnProp = Object.prototype.hasOwnProperty;
  function __accessProp(key) {
    return this[key];
  }
  var __toCommonJS = (from) => {
    var entry = (__moduleCache ??= /* @__PURE__ */ new WeakMap).get(from), desc;
    if (entry)
      return entry;
    if (entry = __defProp({}, "__esModule", { value: !0 }), from && typeof from === "object" || typeof from === "function") {
      for (var key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(entry, key))
          __defProp(entry, key, {
            get: __accessProp.bind(from, key),
            enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
          });
    }
    return __moduleCache.set(from, entry), entry;
  }, __moduleCache;

  // src/index.ts
  var exports_src = {};

  // src/strings.ts
  var STRINGS = {
    "always-on": { en: "Always on", es: "Siempre encendido", pt: "Sempre ligado" },
    auto: { en: "Auto", es: "Automático", pt: "Automático" },
    "browser-unsupported-feature": { en: "Your browser doesn't support this feature", es: "Su navegador no soporta esta característica", pt: "Seu navegador não suporta este recurso" },
    connected: { en: "Connected", es: "Conectado", pt: "Conectado" },
    controller: { en: "Controller", es: "Joystick", pt: "Controle" },
    device: { en: "Device", es: "Dispositivo", pt: "Dispositivo" },
    disabled: { en: "Disabled", es: "Desactivado", pt: "Desativado" },
    enabled: { en: "Enabled", es: "Activado", pt: "Ativado" },
    "gyro-axes": { en: "Active axes", es: "Ejes activos", pt: "Eixos ativos" },
    "gyro-axes-both": { en: "Both (X & Y)", es: "Ambos (X e Y)", pt: "Ambos (Horizontal e Vertical)" },
    "gyro-axes-horizontal": { en: "Horizontal only (X)", es: "Solo horizontal (X)", pt: "Apenas horizontal (Eixo X)" },
    "gyro-axes-vertical": { en: "Vertical only (Y)", es: "Solo vertical (Y)", pt: "Apenas vertical (Eixo Y)" },
    "gyro-behavior": { en: "Motion type", es: "Tipo de movimiento", pt: "Modo de movimento" },
    "gyro-behavior-motion": { en: "Motion (Aim / Camera)", es: "Movimiento (Apuntar / Cámara)", pt: "Movimento (Mira / Câmera)" },
    "gyro-behavior-tilt": { en: "Tilt (Steering / Racing)", es: "Inclinación (Volante / Carreras)", pt: "Inclinação (Volante / Corrida)" },
    "gyro-connect-controller": { en: "Connect controller gyro (WebHID)", es: "Conectar giroscopio del mando (WebHID)", pt: "Conectar giroscópio do controle (WebHID)" },
    "gyro-deadzone": { en: "Gyro deadzone", es: "Zona muerta del giroscopio", pt: "Zona morta do giroscópio" },
    "gyro-invert-x": { en: "Invert horizontal axis", es: "Invertir eje horizontal", pt: "Inverter eixo horizontal" },
    "gyro-invert-y": { en: "Invert vertical axis", es: "Invertir eje vertical", pt: "Inverter eixo vertical" },
    "gyro-left-stick-racing": { en: "Left stick (Racing / Steering)", es: "Stick izquierdo (Carreras / Dirección)", pt: "Analógico esquerdo (Corrida / Direção)" },
    "gyro-mode-lt": { en: "When holding LT (Aim)", es: "Al mantener LT (Apuntar)", pt: "Ao segurar LT (Mirar)" },
    "gyro-mode-rt": { en: "When holding RT", es: "Al mantener RT", pt: "Ao segurar RT" },
    "gyro-no-host": { en: "Controller gyro needs CloudPad or Chrome with WebHID", es: "El giroscopio del mando requiere CloudPad o Chrome con WebHID", pt: "O giroscópio do controle precisa do CloudPad ou do Chrome com WebHID" },
    "gyro-no-sensor": { en: "no gyroscope available", es: "sin giroscopio disponible", pt: "sem giroscópio disponível" },
    "gyro-output": { en: "Output", es: "Salida", pt: "Saída" },
    "gyro-output-stick": { en: "Analog stick", es: "Stick analógico", pt: "Analógico" },
    "gyro-output-touch": { en: "Touch (drag on screen)", es: "Táctil (arrastrar en pantalla)", pt: "Toque (arrastar na tela)" },
    "gyro-recenter": { en: "Recenter / Calibrate", es: "Recentrar / Calibrar", pt: "Recalibrar centro" },
    "gyro-recentered": { en: "Center calibrated", es: "Centro calibrado", pt: "Centro recalibrado" },
    "gyro-right-stick-aim": { en: "Right stick (Aim / Camera)", es: "Stick derecho (Apuntar / Cámara)", pt: "Analógico direito (Mira / Câmera)" },
    "gyro-section": { en: "Gyroscope (BX Gyro add-on)", es: "Giroscopio (complemento BX Gyro)", pt: "Giroscópio (complemento BX Gyro)" },
    "gyro-source": { en: "Sensor source", es: "Fuente del sensor", pt: "Fonte do giroscópio" },
    "gyro-stick": { en: "Target stick", es: "Stick objetivo", pt: "Analógico alvo" },
    "gyro-toggle-button": { en: "Toggle gyro button", es: "Botón para activar el giroscopio", pt: "Botão para ligar o giroscópio" },
    gyroscope: { en: "Gyroscope", es: "Giroscopio", pt: "Giroscópio" },
    "horizontal-sensitivity": { en: "Horizontal sensitivity", es: "Sensibilidad horizontal", pt: "Sensibilidade horizontal" },
    "left-stick": { en: "Left stick", es: "Joystick izquierdo", pt: "Direcional analógico esquerdo" },
    none: { en: "None", es: "Ninguno", pt: "Nenhum" },
    off: { en: "Off", es: "Apagado", pt: "Desligado" },
    "gyro-state-active": { en: "receiving", es: "recibiendo", pt: "recebendo" },
    "gyro-state-ready": { en: "waiting", es: "esperando", pt: "aguardando" },
    "gyro-state-none": { en: "unavailable", es: "no disponible", pt: "indisponível" },
    on: { en: "On", es: "Activado", pt: "Ativado" },
    "right-stick": { en: "Right stick", es: "Joystick derecho", pt: "Direcional analógico direito" },
    "vertical-sensitivity": { en: "Vertical sensitivity", es: "Sensibilidad Vertical", pt: "Sensibilidade vertical" }
  };

  // src/bx.ts
  var w = window;
  function bxReady() {
    return !!(w.BX_EXPOSED && w.BxEventBus && w.BxEventBus.Stream && w.BxEventBus.Script);
  }
  var state = {
    isPlaying: !1
  }, STATES = {
    get isPlaying() {
      return state.isPlaying;
    },
    currentStream: {
      get titleInfo() {
        try {
          return w.BX_EXPOSED?.getTitleInfo?.();
        } catch (e) {
          return;
        }
      }
    },
    userAgent: {
      capabilities: {
        get touch() {
          return "ontouchstart" in window || navigator.maxTouchPoints > 0;
        }
      }
    }
  };

  class Bus {
    group;
    listeners = /* @__PURE__ */ new Map;
    constructor(group) {
      this.group = group;
    }
    on(event, cb) {
      if (event.startsWith("gyro.")) {
        (this.listeners.get(event) || this.listeners.set(event, /* @__PURE__ */ new Set).get(event)).add(cb);
        return;
      }
      w.BxEventBus?.[this.group]?.on(event, cb);
    }
    off(event, cb) {
      if (event.startsWith("gyro.")) {
        this.listeners.get(event)?.delete(cb);
        return;
      }
      w.BxEventBus?.[this.group]?.off(event, cb);
    }
    emit(event, payload) {
      for (let cb of this.listeners.get(event) || [])
        try {
          cb(payload);
        } catch (e) {
          BxLogger.error("BxGyro", e);
        }
    }
  }
  var BxEventBus = {
    Stream: new Bus("Stream"),
    Script: new Bus("Script")
  };
  function followStreamState() {
    state.isPlaying = !!document.querySelector("#game-stream video"), BxEventBus.Stream.on("state.playing", () => state.isPlaying = !0), BxEventBus.Stream.on("state.stopped", () => state.isPlaying = !1);
  }
  var BxLogger = {
    info: (tag, ...args) => w.BxLogger?.info?.(tag, ...args),
    warning: (tag, ...args) => w.BxLogger?.warning?.(tag, ...args),
    error: (tag, ...args) => w.BxLogger?.error ? w.BxLogger.error(tag, ...args) : console.error("[BxGyro]", tag, ...args)
  }, AppInterface = w.AppInterface, UserAgent = {
    isSafari: () => /^((?!chrome|android).)*safari/i.test(navigator.userAgent),
    isMobile: () => /android|iphone|ipad/i.test(navigator.userAgent)
  };
  function locale() {
    let code = (localStorage.getItem("BetterXcloud.Locale") || navigator.language || "en").toLowerCase();
    return code.startsWith("pt") ? "pt" : code.startsWith("es") ? "es" : "en";
  }
  function t(key) {
    let entry = STRINGS[key];
    if (!entry)
      return key;
    return entry[locale()] || entry.en;
  }
  var Toast = {
    $wrapper: null,
    timer: 0,
    show(msg, status, _opts) {
      let $w = this.$wrapper;
      if (!$w)
        $w = document.createElement("div"), $w.className = "bx-toast bx-offscreen bx-gyro-toast", $w.innerHTML = '<span class="bx-toast-msg"></span><span class="bx-toast-status"></span>', this.$wrapper = $w;
      $w.isConnected || document.documentElement.appendChild($w), $w.querySelector(".bx-toast-msg").textContent = msg;
      let $status = $w.querySelector(".bx-toast-status");
      $status.textContent = status || "", $status.classList.toggle("bx-gone", !status), $w.classList.remove("bx-offscreen", "bx-hide"), window.clearTimeout(this.timer), this.timer = window.setTimeout(() => $w.classList.add("bx-hide"), 2000);
    }
  };
  function generateVirtualControllerMapping(index, override = {}) {
    return Object.assign({
      GamepadIndex: index,
      A: 0,
      B: 0,
      X: 0,
      Y: 0,
      LeftShoulder: 0,
      RightShoulder: 0,
      LeftTrigger: 0,
      RightTrigger: 0,
      View: 0,
      Menu: 0,
      LeftThumb: 0,
      RightThumb: 0,
      DPadUp: 0,
      DPadDown: 0,
      DPadLeft: 0,
      DPadRight: 0,
      Nexus: 0,
      LeftThumbXAxis: 0,
      LeftThumbYAxis: 0,
      RightThumbXAxis: 0,
      RightThumbYAxis: 0,
      PhysicalPhysicality: 0,
      VirtualPhysicality: 0,
      Dirty: !1,
      Virtual: !1
    }, override);
  }
  var GYRO_CAPABLE_REGEX = /054c|057e|28de|2dc8|dualsense|dualshock|wireless controller|pro controller|joy-con|steam controller|8bitdo|flydigi|gulikit/i, MOTION_SENSOR_GAMEPAD_REGEX = /motion sensors|accelerometer|gyroscope/i;
  function isMotionSensorSubGamepad(gamepad) {
    if (!gamepad)
      return !1;
    return MOTION_SENSOR_GAMEPAD_REGEX.test(gamepad.id) || gamepad.buttons.length === 0 && gamepad.axes.length >= 6;
  }
  function isGyroCapableGamepad(gamepad) {
    if (!gamepad)
      return !1;
    if (isMotionSensorSubGamepad(gamepad))
      return !0;
    if (gamepad.pose && (gamepad.pose.angularVelocity || gamepad.pose.orientation))
      return !0;
    return GYRO_CAPABLE_REGEX.test(gamepad.id);
  }

  // src/prefs.ts
  function definitions() {
    return {
      ["gyro.mode" /* GYRO_MODE */]: {
        label: t("gyroscope"),
        default: "off" /* OFF */,
        options: {
          ["off" /* OFF */]: t("off"),
          ["on" /* ON */]: t("always-on"),
          ["lt" /* LT */]: t("gyro-mode-lt"),
          ["rt" /* RT */]: t("gyro-mode-rt")
        }
      },
      ["gyro.source" /* GYRO_SOURCE */]: {
        label: t("gyro-source"),
        default: "auto" /* AUTO */,
        options: {
          ["auto" /* AUTO */]: t("auto"),
          ["device" /* DEVICE */]: t("device"),
          ["controller" /* CONTROLLER */]: t("controller")
        }
      },
      ["gyro.output" /* GYRO_OUTPUT */]: {
        label: t("gyro-output"),
        default: "auto" /* AUTO */,
        options: {
          ["auto" /* AUTO */]: t("auto"),
          ["stick" /* STICK */]: t("gyro-output-stick"),
          ["touch" /* TOUCH */]: t("gyro-output-touch")
        }
      },
      ["gyro.stick" /* GYRO_STICK */]: {
        label: t("gyro-stick"),
        default: "rs" /* RS */,
        options: {
          ["rs" /* RS */]: t("gyro-right-stick-aim"),
          ["ls" /* LS */]: t("gyro-left-stick-racing")
        }
      },
      ["gyro.behavior" /* GYRO_BEHAVIOR */]: {
        label: t("gyro-behavior"),
        default: "auto" /* AUTO */,
        options: {
          ["auto" /* AUTO */]: t("auto"),
          ["motion" /* MOTION */]: t("gyro-behavior-motion"),
          ["tilt" /* TILT */]: t("gyro-behavior-tilt")
        }
      },
      ["gyro.axes" /* GYRO_AXES */]: {
        label: t("gyro-axes"),
        default: "auto" /* AUTO */,
        options: {
          ["auto" /* AUTO */]: t("auto"),
          ["both" /* BOTH */]: t("gyro-axes-both"),
          ["x" /* HORIZONTAL */]: t("gyro-axes-horizontal"),
          ["y" /* VERTICAL */]: t("gyro-axes-vertical")
        }
      },
      ["gyro.sensitivityX" /* GYRO_SENSITIVITY_X */]: { label: t("horizontal-sensitivity"), default: 100, min: 5, max: 250, steps: 5, suffix: "%" },
      ["gyro.sensitivityY" /* GYRO_SENSITIVITY_Y */]: { label: t("vertical-sensitivity"), default: 100, min: 0, max: 250, steps: 5, suffix: "%" },
      ["gyro.deadzone" /* GYRO_DEADZONE */]: { label: t("gyro-deadzone"), default: 2, min: 0, max: 30, steps: 1, suffix: "%" },
      ["gyro.invertX" /* GYRO_INVERT_X */]: { label: t("gyro-invert-x"), default: !1 },
      ["gyro.invertY" /* GYRO_INVERT_Y */]: { label: t("gyro-invert-y"), default: !1 },
      ["gyro.toggleButton" /* GYRO_TOGGLE_BUTTON */]: {
        label: t("gyro-toggle-button"),
        default: "none" /* NONE */,
        options: {
          ["none" /* NONE */]: t("none"),
          ["l3" /* L3 */]: "L3",
          ["r3" /* R3 */]: "R3",
          ["view+l3" /* VIEW_L3 */]: "View + L3"
        }
      }
    };
  }
  var STORAGE_KEY = "BxGyro.Settings", LEGACY_KEY = "BetterXcloud.Stream", cache = null;
  function load() {
    if (cache)
      return cache;
    let data = {};
    try {
      data = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null") || {};
    } catch (e) {}
    if (!localStorage.getItem(STORAGE_KEY))
      try {
        let legacy = JSON.parse(localStorage.getItem(LEGACY_KEY) || "{}") || {};
        for (let key in legacy)
          key.startsWith("gyro.") && (data[key] = legacy[key]);
        Object.keys(data).length && localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      } catch (e) {}
    return cache = data, data;
  }
  function valid(key, value) {
    let def = definitions()[key];
    if (!def)
      return !1;
    if (def.options)
      return value in def.options;
    if (typeof def.default === "number")
      return typeof value === "number" && value >= (def.min ?? -1 / 0) && value <= (def.max ?? 1 / 0);
    return typeof value === typeof def.default;
  }
  function getStreamPref(key) {
    let data = load();
    return key in data && valid(key, data[key]) ? data[key] : definitions()[key].default;
  }
  var changeListeners = /* @__PURE__ */ new Set;
  function onPrefChange(cb) {
    changeListeners.add(cb);
  }
  function setStreamPref(key, value, _origin) {
    if (!valid(key, value))
      return;
    let data = load();
    data[key] = value;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {}
    for (let cb of changeListeners)
      cb(key, value);
  }

  // src/gyro-touch.ts
  var SOURCE = "bxGyro", POINTER_ID = 4242, ANCHOR = [0.55, 0.45], MIN = [0.15, 0.08], MAX = [0.95, 0.85], PER_DEG = 0.004, ASPECT = 1.7777777777777777, IDLE_MS = 120, CARRIER_MIN_X = 0.45, NOISE_DPS = 1.2, clamp = (val, min, max) => val < min ? min : val > max ? max : val;

  class GyroTouch {
    isRiding;
    fingers = /* @__PURE__ */ new Map;
    down = !1;
    px = 0;
    py = 0;
    rx = 0;
    ry = 0;
    movedAt = 0;
    tickAt = 0;
    lastTouchAt = 0;
    constructor(isRiding) {
      this.isRiding = isRiding;
    }
    get hasCarrier() {
      for (let finger of this.fingers.values())
        if (finger.carrier)
          return !0;
      return !1;
    }
    hook() {
      let channel = window.BX_EXPOSED?.inputChannel;
      if (!channel || typeof channel.queuePointerInput !== "function")
        return null;
      if (!channel._bxGyroQueuePointer) {
        let orig = channel.queuePointerInput.bind(channel);
        channel._bxGyroQueuePointer = orig, channel.queuePointerInput = (timestamp, events) => {
          if (Array.isArray(events))
            try {
              events = events.map(this.onRealPointer);
            } catch (e) {
              BxLogger.warning("GyroTouch", e);
            }
          return orig(timestamp, events);
        };
      }
      return channel._bxGyroQueuePointer;
    }
    shifted(finger, type) {
      return {
        pointerId: finger.id,
        type,
        x: clamp(finger.x + finger.ox * finger.cw, 0, finger.cw),
        y: clamp(finger.y + finger.oy * finger.ch, 0, finger.ch),
        width: finger.width,
        height: finger.height,
        pressure: finger.pressure,
        twist: finger.twist,
        clientWidth: finger.cw,
        clientHeight: finger.ch
      };
    }
    onRealPointer = (ev) => {
      if (!ev || ev.pointerId === POINTER_ID)
        return ev;
      this.lastTouchAt = performance.now();
      let $video = document.querySelector("#game-stream video"), cw = ev.clientWidth || $video?.scrollWidth || window.innerWidth, ch = ev.clientHeight || $video?.scrollHeight || window.innerHeight, finger = this.fingers.get(ev.pointerId);
      if (ev.type === "pointerdown" || !finger)
        finger = { id: ev.pointerId, carrier: ev.x / cw > CARRIER_MIN_X, ox: 0, oy: 0 }, this.fingers.set(ev.pointerId, finger), finger.carrier && this.lift();
      if (Object.assign(finger, {
        x: ev.x,
        y: ev.y,
        cw,
        ch,
        width: ev.width,
        height: ev.height,
        pressure: ev.pressure,
        twist: ev.twist
      }), ev.type === "pointerup" || ev.type === "pointercancel")
        this.fingers.delete(ev.pointerId);
      let moved = finger.ox !== 0 || finger.oy !== 0;
      return finger.carrier && (moved || this.isRiding()) ? this.shifted(finger, ev.type) : ev;
    };
    pointer(type) {
      let session = window.BX_EXPOSED?.streamSession;
      if (!session || typeof session.onVirtualPointerInput !== "function")
        return;
      try {
        session.onVirtualPointerInput(SOURCE, performance.now(), {
          pointerId: POINTER_ID,
          type,
          x: this.px,
          y: this.py,
          width: 0.02,
          height: 0.02,
          pressure: type === "pointerup" ? 0 : 0.5,
          twist: 0,
          clientWidth: 1,
          clientHeight: 1
        });
      } catch (e) {
        BxLogger.warning("GyroTouch", e);
      }
    }
    lift() {
      if (this.down)
        this.down = !1, this.pointer("pointerup");
    }
    release() {
      this.lift(), this.rx = this.ry = 0, this.tickAt = 0;
    }
    reset() {
      this.release(), this.fingers.clear(), this.lastTouchAt = 0;
    }
    tick(rightRate, upRate) {
      let now = performance.now(), dt = this.tickAt ? clamp((now - this.tickAt) / 1000, 0, 0.05) : 0;
      this.tickAt = now;
      let queue = this.hook();
      if (this.rx += (rightRate - this.rx) * 0.6, this.ry += (upRate - this.ry) * 0.6, Math.hypot(this.rx, this.ry) < NOISE_DPS)
        return this.down && now - this.movedAt > IDLE_MS && this.lift(), !1;
      this.movedAt = now;
      let dx = this.rx * PER_DEG * dt, dy = -this.ry * PER_DEG * ASPECT * dt, carried = !1;
      if (queue)
        for (let finger of this.fingers.values()) {
          if (!finger.carrier)
            continue;
          carried = !0, finger.ox = clamp(finger.ox + dx, 0.02 - finger.x / finger.cw, 0.98 - finger.x / finger.cw), finger.oy = clamp(finger.oy + dy, 0.02 - finger.y / finger.ch, 0.98 - finger.y / finger.ch), queue(now, [this.shifted(finger, "pointermove")]);
        }
      if (carried)
        return this.lift(), !0;
      if (!this.down)
        return this.px = ANCHOR[0], this.py = ANCHOR[1], this.down = !0, this.pointer("pointerdown"), !0;
      this.px += dx, this.py += dy;
      let out = this.px < MIN[0] || this.px > MAX[0] || this.py < MIN[1] || this.py > MAX[1];
      return this.px = clamp(this.px, MIN[0], MAX[0]), this.py = clamp(this.py, MIN[1], MAX[1]), this.pointer("pointermove"), out && this.lift(), !0;
    }
  }

  // src/gyro-manager.ts
  var CONTROLLER_GAIN = 0.75, CONTROLLER_SLOW_GAIN = 0.55, CONTROLLER_FAST_DPS = 60, PLAYER_SPACE_YAW_RELAX = 2, DEADZONE_PUSH = 0.08, DEADZONE_PUSH_FADE = 0.15, STILL_JITTER_DPS = 1.5, STILL_MS = 350, LARGE_BIAS_DPS = 3.5, LARGE_BIAS_MAX_DPS = 60, LARGE_BIAS_STILL_MS = 1500, AUTO_EVIDENCE_FRAMES = 20, HID_OPEN_RETRY_MS = 3000, HID_OPEN_RETRIES = 10, HID_FILTERS = [
    { vendorId: 1356, productId: 3302 },
    { vendorId: 1356, productId: 3570 },
    { vendorId: 1356, productId: 1476 },
    { vendorId: 1356, productId: 2508 },
    { vendorId: 1356, productId: 2976 },
    { vendorId: 1406, productId: 8201 },
    { vendorId: 1406, productId: 8198 },
    { vendorId: 1406, productId: 8199 },
    { vendorId: 1406, productId: 8206 }
  ], PHYSICALITY_LEFT_STICK = 786432, PHYSICALITY_RIGHT_STICK = 3145728;
  function createEmptySampleState() {
    return {
      aimRightRate: 0,
      aimUpRate: 0,
      rollRightRate: 0,
      gx: 0,
      gy: 1,
      gz: 0,
      hasGravity: !1,
      fallbackRollDeg: 0,
      fallbackPitchDeg: 0,
      hasFallbackAngles: !1,
      biasRight: 0,
      biasUp: 0,
      biasRoll: 0,
      refRight: 0,
      refUp: 0,
      refRoll: 0,
      stillSince: 0,
      lastTimestamp: 0
    };
  }
  function clamp2(val, min, max) {
    return val < min ? min : val > max ? max : val;
  }
  function unwrapAngleDelta(curr, prev) {
    let delta = curr - prev;
    while (delta > 180)
      delta -= 360;
    while (delta < -180)
      delta += 360;
    return delta;
  }
  function hasInput(gp) {
    return Math.hypot(gp.LeftThumbXAxis || 0, gp.LeftThumbYAxis || 0) > 0.25 || Math.hypot(gp.RightThumbXAxis || 0, gp.RightThumbYAxis || 0) > 0.25 || !!(gp.A || gp.B || gp.X || gp.Y || gp.LeftShoulder || gp.RightShoulder || gp.LeftTrigger || gp.RightTrigger || gp.DPadUp || gp.DPadDown || gp.DPadLeft || gp.DPadRight || gp.LeftThumb || gp.RightThumb || gp.View || gp.Menu);
  }

  class GyroManager {
    static instance;
    static getInstance = () => GyroManager.instance ?? (GyroManager.instance = new GyroManager);
    LOG_TAG = "GyroManager";
    deviceState = createEmptySampleState();
    controllerState = createEmptySampleState();
    neutralRollDeg = 0;
    neutralPitchDeg = 0;
    needsRecenter = !0;
    prevOrientAlpha = null;
    prevOrientBeta = null;
    prevOrientGamma = null;
    prevOrientTime = 0;
    hasNativeRotationRate = !1;
    deviceListening = !1;
    devicePermissionGranted = !1;
    isDialogOpen = !1;
    rafId = null;
    smoothX = 0;
    smoothY = 0;
    lastSentGx = 0;
    lastSentGy = 0;
    wasApplyingGyro = !1;
    outputFromController = !1;
    lastBaseGamepad = generateVirtualControllerMapping(0);
    hasSeenGamepadPacket = !1;
    virtualConnectedOnce = !1;
    lastExternalPacketTime = 0;
    openedHidDevices = /* @__PURE__ */ new Set;
    switchPacketNumber = 0;
    hidOpenFailures = /* @__PURE__ */ new WeakMap;
    hidReportCount = 0;
    hidLastReportId = -1;
    hidLastSampleAt = 0;
    hidZeroImuStreak = 0;
    hidImuEnableAt = 0;
    hidImuEnableCount = 0;
    injectedPacketCount = 0;
    outputIsMotion = !0;
    pauseReason = "";
    activeControllerMethod = null;
    activeControllerName = null;
    hostControllers = [];
    autoPrefersController = !0;
    autoEvidence = 0;
    touch = new GyroTouch(() => this.isTouchAiming);
    isTouchAiming = !1;
    lastPhysicalInputAt = 0;
    mode = "off" /* OFF */;
    lastActiveNonOffMode = "on" /* ON */;
    source = "auto" /* AUTO */;
    output = "auto" /* AUTO */;
    stick = "rs" /* RS */;
    behavior = "auto" /* AUTO */;
    axes = "auto" /* AUTO */;
    sensitivityX = 100;
    sensitivityY = 100;
    deadzone = 2;
    invertX = !1;
    invertY = !1;
    constructor() {
      BxLogger.info(this.LOG_TAG, "constructor()"), GyroManager.instance = this, this.probeDeviceSensorOnce(), this.refreshSettings(), this.setupEvents(), this.initWebHidAutoConnect();
    }
    probeDeviceSensorOnce() {
      if (!this.hasDeviceSensorSupport())
        return;
      let cleanup = () => {
        window.removeEventListener("devicemotion", onMotionProbe), window.removeEventListener("deviceorientation", onOrientProbe);
      }, onMotionProbe = (e) => {
        let { rotationRate: rot, accelerationIncludingGravity: acc } = e;
        if (rot && (rot.alpha !== null || rot.beta !== null || rot.gamma !== null) || acc && (acc.x !== null || acc.y !== null || acc.z !== null))
          this.deviceState.lastTimestamp = performance.now(), cleanup(), BxEventBus.Stream.emit("gyro.sensor.status", {});
      }, onOrientProbe = (e) => {
        if (e.alpha !== null || e.beta !== null || e.gamma !== null)
          this.deviceState.lastTimestamp = performance.now(), cleanup(), BxEventBus.Stream.emit("gyro.sensor.status", {});
      };
      window.addEventListener("devicemotion", onMotionProbe, { passive: !0 }), window.addEventListener("deviceorientation", onOrientProbe, { passive: !0 }), window.setTimeout(cleanup, 3000);
    }
    static isMotionSensorSubGamepad(gamepad) {
      return isMotionSensorSubGamepad(gamepad);
    }
    static isGyroCapableGamepad(gamepad) {
      return isGyroCapableGamepad(gamepad);
    }
    getNavHid() {
      let key = "hid";
      return typeof window.navigator < "u" ? window.navigator[key] : void 0;
    }
    hasWebHidSupport() {
      return !!this.getNavHid();
    }
    hasDeviceSensorSupport() {
      return "DeviceMotionEvent" in window || "DeviceOrientationEvent" in window;
    }
    getSensorStatus() {
      let controllerGamepadDetected = !1, detectedGamepadName = null, motionSubGamepadFound = !1, gamepads = window.navigator.getGamepads ? window.navigator.getGamepads() : [];
      for (let gp of gamepads) {
        if (!gp || !gp.connected)
          continue;
        if (GyroManager.isMotionSensorSubGamepad(gp))
          motionSubGamepadFound = !0, controllerGamepadDetected = !0, detectedGamepadName = detectedGamepadName || gp.id;
        else if (GyroManager.isGyroCapableGamepad(gp))
          controllerGamepadDetected = !0, detectedGamepadName = gp.id;
      }
      let now = performance.now(), controllerRecent = this.controllerState.lastTimestamp > 0 && now - this.controllerState.lastTimestamp < 3000, deviceReceiving = this.deviceState.lastTimestamp > 0, method = this.activeControllerMethod;
      if (this.openedHidDevices.size > 0)
        method = "webhid";
      else if (motionSubGamepadFound)
        method = "gamepad";
      else if (!controllerRecent && method !== "bridge")
        method = null;
      return {
        deviceApiSupported: this.hasDeviceSensorSupport(),
        deviceReceiving,
        controllerGamepadDetected: controllerGamepadDetected || this.openedHidDevices.size > 0 || this.hostControllers.some((c) => c.gyro),
        controllerGyroActive: this.openedHidDevices.size > 0 || motionSubGamepadFound || controllerRecent,
        controllerMethod: method,
        controllerName: this.activeControllerName || this.hostControllers.find((c) => c.gyro)?.name || detectedGamepadName,
        webHidSupported: this.hasWebHidSupport()
      };
    }
    getDebugLine() {
      let c = this.controllerState, channel = window.BX_EXPOSED?.inputChannel, age = c.lastTimestamp > 0 ? Math.round(performance.now() - c.lastTimestamp) + "ms" : "never";
      return [
        "hid " + this.openedHidDevices.size + " dev, " + this.hidReportCount + " reports, id 0x" + (this.hidLastReportId < 0 ? "--" : this.hidLastReportId.toString(16)),
        "imu " + (this.hidZeroImuStreak > 30 ? "OFF" : "ok") + " (re-enabled " + this.hidImuEnableCount + "x), sample " + age,
        "rate " + c.aimRightRate.toFixed(0) + "/" + c.aimUpRate.toFixed(0) + " dps",
        "mode " + this.mode + ", source " + this.source + (this.source === "auto" /* AUTO */ ? " (" + (this.selectActiveSample() === this.controllerState ? "controller" : "device") + ")" : "") + ", output " + (this.isTouchAiming ? "touch" : "stick") + ", hook " + (channel ? channel._bxGyroHooked ? "yes" : "no" : "no channel"),
        "sent " + this.injectedPacketCount + ", stick " + this.lastSentGx.toFixed(2) + "/" + this.lastSentGy.toFixed(2) + (this.pauseReason ? ", paused: " + this.pauseReason : "")
      ].join(" | ");
    }
    setHostControllers(controllers) {
      this.hostControllers = controllers, BxEventBus.Stream.emit("gyro.sensor.status", {});
    }
    getHostControllers() {
      return this.hostControllers;
    }
    shouldUseTouch() {
      if (this.output !== "auto" /* AUTO */)
        return this.output === "touch" /* TOUCH */;
      if (!STATES.currentStream.titleInfo?.details?.hasNativeTouchSupport)
        return !1;
      if (this.touch.lastTouchAt === 0 && this.lastPhysicalInputAt === 0) {
        let gamepads = window.navigator.getGamepads ? Array.from(window.navigator.getGamepads()) : [];
        return STATES.userAgent.capabilities.touch && !gamepads.some((gp) => gp && gp.connected && !isMotionSensorSubGamepad(gp));
      }
      return this.touch.lastTouchAt > this.lastPhysicalInputAt;
    }
    getSource() {
      return this.source;
    }
    isEnabled() {
      return this.mode !== "off" /* OFF */;
    }
    isActivelyPolling() {
      return STATES.isPlaying && this.mode !== "off" /* OFF */;
    }
    refreshSettings = () => {
      if (this.mode = getStreamPref("gyro.mode" /* GYRO_MODE */), this.mode !== "off" /* OFF */)
        this.lastActiveNonOffMode = this.mode;
      this.source = getStreamPref("gyro.source" /* GYRO_SOURCE */), this.output = getStreamPref("gyro.output" /* GYRO_OUTPUT */), this.stick = getStreamPref("gyro.stick" /* GYRO_STICK */), this.behavior = getStreamPref("gyro.behavior" /* GYRO_BEHAVIOR */), this.axes = getStreamPref("gyro.axes" /* GYRO_AXES */), this.sensitivityX = getStreamPref("gyro.sensitivityX" /* GYRO_SENSITIVITY_X */), this.sensitivityY = getStreamPref("gyro.sensitivityY" /* GYRO_SENSITIVITY_Y */), this.deadzone = getStreamPref("gyro.deadzone" /* GYRO_DEADZONE */), this.invertX = getStreamPref("gyro.invertX" /* GYRO_INVERT_X */), this.invertY = getStreamPref("gyro.invertY" /* GYRO_INVERT_Y */), this.updateRuntimeState(), BxEventBus.Stream.emit("gyro.state.changed", { enabled: this.isEnabled() }), BxEventBus.Stream.emit("gyro.updated", {});
    };
    async requestDevicePermissions() {
      if (this.devicePermissionGranted)
        return !0;
      let granted = !0;
      try {
        let MotionEvt = window.DeviceMotionEvent;
        if (MotionEvt && typeof MotionEvt.requestPermission === "function") {
          let res = await MotionEvt.requestPermission();
          granted = granted && res === "granted";
        }
        let OrientEvt = window.DeviceOrientationEvent;
        if (OrientEvt && typeof OrientEvt.requestPermission === "function") {
          let res = await OrientEvt.requestPermission();
          granted = granted && res === "granted";
        }
      } catch (e) {
        BxLogger.warning(this.LOG_TAG, "requestDevicePermissions", e);
      }
      return this.devicePermissionGranted = granted, granted;
    }
    async requestControllerHidAccess() {
      let navHid = this.getNavHid();
      if (!navHid)
        return Toast.show(t("gyroscope"), t("browser-unsupported-feature")), !1;
      try {
        let devices = await navHid.requestDevice({ filters: HID_FILTERS });
        if (!devices || devices.length === 0)
          return !1;
        for (let device of devices)
          await this.openHidDevice(device);
        return BxEventBus.Stream.emit("gyro.sensor.status", {}), Toast.show(t("gyroscope"), `${t("controller")}: ${t("connected")}`, { instant: !0 }), !0;
      } catch (e) {
        return BxLogger.error(this.LOG_TAG, "requestControllerHidAccess", e), !1;
      }
    }
    async toggle(force) {
      let targetEnable = typeof force === "boolean" ? force : !this.isEnabled();
      if (targetEnable) {
        if (await this.requestDevicePermissions(), this.source === "controller" /* CONTROLLER */ && this.hasWebHidSupport() && this.openedHidDevices.size === 0) {
          if (!this.getSensorStatus().controllerGyroActive)
            await this.requestControllerHidAccess();
        }
      }
      let newMode = targetEnable ? this.lastActiveNonOffMode || "on" /* ON */ : "off" /* OFF */;
      if (setStreamPref("gyro.mode" /* GYRO_MODE */, newMode, "direct"), this.refreshSettings(), targetEnable)
        this.recalibrate(!1);
      else
        this.resetStickToNeutral();
      let stickLabel = this.stick === "ls" /* LS */ ? t("left-stick") : t("right-stick"), statusMsg = targetEnable ? `${t("enabled")} (${stickLabel}, ${this.sourceLabel(this.source)})` : t("disabled");
      return Toast.show(t("gyroscope"), statusMsg, { instant: !0 }), targetEnable;
    }
    sourceLabel(source) {
      return source === "device" /* DEVICE */ ? t("device") : source === "controller" /* CONTROLLER */ ? t("controller") : t("auto");
    }
    cycleSource() {
      let order = ["auto" /* AUTO */, "controller" /* CONTROLLER */, "device" /* DEVICE */], next = order[(order.indexOf(this.source) + 1) % order.length];
      if (setStreamPref("gyro.source" /* GYRO_SOURCE */, next, "direct"), this.refreshSettings(), next !== "controller" /* CONTROLLER */)
        this.requestDevicePermissions();
      return this.recalibrate(!1), Toast.show(t("gyro-source"), this.sourceLabel(next), { instant: !0 }), next;
    }
    switchTargetStick() {
      let nextStick = this.stick === "rs" /* RS */ ? "ls" /* LS */ : "rs" /* RS */;
      this.resetStickToNeutral(), setStreamPref("gyro.stick" /* GYRO_STICK */, nextStick, "direct"), this.refreshSettings(), this.recalibrate(!1);
      let stickLabel = nextStick === "ls" /* LS */ ? t("gyro-left-stick-racing") : t("gyro-right-stick-aim");
      return Toast.show(t("gyroscope"), stickLabel, { instant: !0 }), nextStick;
    }
    recalibrate(showToast = !0) {
      let sample = this.selectActiveSample();
      if (sample) {
        let { rollDeg, pitchDeg } = this.computeTiltAngles(sample);
        this.neutralRollDeg = rollDeg, this.neutralPitchDeg = pitchDeg, this.needsRecenter = !1;
      } else
        this.needsRecenter = !0;
      if (this.smoothX = 0, this.smoothY = 0, showToast)
        Toast.show(t("gyroscope"), t("gyro-recentered"), { instant: !0 });
    }
    feedExternalSample = (data) => {
      let isController = data.source !== "device";
      if (isController && this.openedHidDevices.size > 0 && performance.now() - this.hidLastSampleAt < 500)
        return;
      let target = isController ? this.controllerState : this.deviceState;
      if (isController)
        this.activeControllerMethod = "bridge", data.name && (this.activeControllerName = data.name);
      let rightRate = -(data.wy ?? 0), upRate = data.wx ?? 0, rollRate = -(data.wz ?? 0);
      if (this.updateBiasAndRates(target, rightRate, upRate, rollRate), typeof data.gx === "number" && typeof data.gy === "number" && typeof data.gz === "number") {
        let norm = Math.sqrt(data.gx * data.gx + data.gy * data.gy + data.gz * data.gz);
        if (norm > 0.2) {
          let smooth = target.hasGravity ? 0.55 : 1;
          target.gx += (data.gx / norm - target.gx) * smooth, target.gy += (data.gy / norm - target.gy) * smooth, target.gz += (data.gz / norm - target.gz) * smooth, target.hasGravity = !0;
        }
      }
      if (target.lastTimestamp = performance.now(), this.needsRecenter)
        this.recalibrate(!1);
    };
    updateBiasAndRates(state, rightRate, upRate, rollRate) {
      let now = performance.now();
      if (!(Math.abs(rightRate - state.refRight) < STILL_JITTER_DPS && Math.abs(upRate - state.refUp) < STILL_JITTER_DPS && Math.abs(rollRate - state.refRoll) < STILL_JITTER_DPS) || state.stillSince === 0)
        state.refRight = rightRate, state.refUp = upRate, state.refRoll = rollRate, state.stillSince = now;
      else {
        let mag = Math.abs(rightRate) + Math.abs(upRate) + Math.abs(rollRate), large = mag >= LARGE_BIAS_DPS;
        if (now - state.stillSince > (large ? LARGE_BIAS_STILL_MS : STILL_MS) && mag < LARGE_BIAS_MAX_DPS) {
          let alpha = large ? 0.15 : 0.03;
          state.biasRight += (rightRate - state.biasRight) * alpha, state.biasUp += (upRate - state.biasUp) * alpha, state.biasRoll += (rollRate - state.biasRoll) * alpha;
        }
      }
      state.aimRightRate = rightRate - state.biasRight, state.aimUpRate = upRate - state.biasUp, state.rollRightRate = rollRate - state.biasRoll;
    }
    getScreenAngleRad() {
      let angle = 0;
      if (window.screen && window.screen.orientation && typeof window.screen.orientation.angle === "number")
        angle = window.screen.orientation.angle;
      else if (typeof window.orientation === "number")
        angle = window.orientation;
      return angle * Math.PI / 180;
    }
    onDeviceMotion = (e) => {
      let now = performance.now(), rad = this.getScreenAngleRad(), cosA = Math.cos(rad), sinA = Math.sin(rad), rot = e.rotationRate;
      if (rot && (rot.alpha !== null || rot.beta !== null || rot.gamma !== null)) {
        this.hasNativeRotationRate = !0;
        let wx = rot.alpha || 0, wy = rot.beta || 0, wz = rot.gamma || 0, scrWx = cosA * wx - sinA * wy, scrWy = sinA * wx + cosA * wy, scrWz = wz;
        this.updateBiasAndRates(this.deviceState, -scrWy, scrWx, -scrWz), this.deviceState.lastTimestamp = now;
      }
      let acc = e.accelerationIncludingGravity;
      if (acc && (acc.x !== null || acc.y !== null || acc.z !== null)) {
        let iosSign = UserAgent.isSafari() ? -1 : 1, ax = (acc.x || 0) * iosSign, ay = (acc.y || 0) * iosSign, az = (acc.z || 0) * iosSign, scrGx = cosA * ax - sinA * ay, scrGy = sinA * ax + cosA * ay, scrGz = az, norm = Math.sqrt(scrGx * scrGx + scrGy * scrGy + scrGz * scrGz);
        if (norm > 1) {
          let smooth = this.deviceState.hasGravity ? 0.55 : 1;
          if (this.deviceState.gx += (scrGx / norm - this.deviceState.gx) * smooth, this.deviceState.gy += (scrGy / norm - this.deviceState.gy) * smooth, this.deviceState.gz += (scrGz / norm - this.deviceState.gz) * smooth, this.deviceState.hasGravity = !0, this.deviceState.lastTimestamp = now, this.needsRecenter)
            this.recalibrate(!1);
        }
      }
    };
    onDeviceOrientation = (e) => {
      if (e.alpha === null && e.beta === null && e.gamma === null)
        return;
      let now = performance.now(), alpha = e.alpha || 0, beta = e.beta || 0, gamma = e.gamma || 0, rad = this.getScreenAngleRad(), cosA = Math.cos(rad), sinA = Math.sin(rad), scrPitch = cosA * beta - sinA * gamma, scrRoll = cosA * gamma + sinA * beta;
      if (this.deviceState.fallbackRollDeg = scrRoll, this.deviceState.fallbackPitchDeg = -scrPitch, this.deviceState.hasFallbackAngles = !0, !this.hasNativeRotationRate && this.prevOrientTime > 0) {
        let dt = (now - this.prevOrientTime) / 1000;
        if (dt > 0.002 && dt < 0.25 && this.prevOrientAlpha !== null && this.prevOrientBeta !== null && this.prevOrientGamma !== null) {
          let dAlpha = unwrapAngleDelta(alpha, this.prevOrientAlpha) / dt, dBeta = unwrapAngleDelta(beta, this.prevOrientBeta) / dt, dGamma = unwrapAngleDelta(gamma, this.prevOrientGamma) / dt, scrWx = cosA * dBeta - sinA * dGamma, scrWy = sinA * dBeta + cosA * dGamma;
          this.updateBiasAndRates(this.deviceState, -scrWy, scrWx, -dAlpha);
        }
      }
      if (this.prevOrientAlpha = alpha, this.prevOrientBeta = beta, this.prevOrientGamma = gamma, this.prevOrientTime = now, this.deviceState.lastTimestamp = now, this.needsRecenter && !this.deviceState.hasGravity)
        this.recalibrate(!1);
    };
    startDeviceListeners() {
      if (this.deviceListening || !this.hasDeviceSensorSupport())
        return;
      this.deviceListening = !0, window.addEventListener("devicemotion", this.onDeviceMotion, { passive: !0 }), window.addEventListener("deviceorientation", this.onDeviceOrientation, { passive: !0 });
    }
    stopDeviceListeners() {
      if (!this.deviceListening)
        return;
      this.deviceListening = !1, window.removeEventListener("devicemotion", this.onDeviceMotion), window.removeEventListener("deviceorientation", this.onDeviceOrientation), this.prevOrientTime = 0;
    }
    async initWebHidAutoConnect() {
      let navHid = this.getNavHid();
      if (!navHid)
        return;
      try {
        let devices = await navHid.getDevices();
        for (let device of devices)
          if (this.isSupportedHidDevice(device))
            await this.openHidDevice(device);
        navHid.addEventListener("connect", async (e) => {
          if (e.device && this.isSupportedHidDevice(e.device))
            await this.openHidDevice(e.device), BxEventBus.Stream.emit("gyro.sensor.status", {});
        }), navHid.addEventListener("disconnect", (e) => {
          if (e.device && this.openedHidDevices.has(e.device)) {
            if (this.openedHidDevices.delete(e.device), this.openedHidDevices.size === 0) {
              if (this.activeControllerName = null, this.activeControllerMethod === "webhid")
                this.activeControllerMethod = null;
            }
            BxEventBus.Stream.emit("gyro.sensor.status", {});
          }
        });
      } catch (e) {
        BxLogger.warning(this.LOG_TAG, "initWebHidAutoConnect", e);
      }
    }
    isSupportedHidDevice(device) {
      return HID_FILTERS.some((f) => f.vendorId === device.vendorId && f.productId === device.productId);
    }
    async sendSwitchSubcommand(device, subcommand, arg) {
      let buf = new Uint8Array(11);
      buf[0] = this.switchPacketNumber++ & 15, buf[1] = 0, buf[2] = 1, buf[3] = 64, buf[4] = 64, buf[5] = 0, buf[6] = 1, buf[7] = 64, buf[8] = 64, buf[9] = subcommand, buf[10] = arg, await device.sendReport(1, buf);
    }
    async openHidDevice(device) {
      if (!device || this.openedHidDevices.has(device))
        return;
      try {
        if (!device.opened)
          await device.open();
        if (device.vendorId === 1356)
          if (device.productId === 3302 || device.productId === 3570)
            await device.receiveFeatureReport(5).catch(() => {});
          else
            await device.receiveFeatureReport(2).catch(() => {});
        else if (device.vendorId === 1406)
          await this.sendSwitchSubcommand(device, 64, 1).catch(() => {}), await this.sendSwitchSubcommand(device, 3, 48).catch(() => {});
        device.addEventListener("inputreport", this.onHidInputReport), this.openedHidDevices.add(device), this.activeControllerMethod = "webhid", this.activeControllerName = device.productName || "HID Controller", BxLogger.info(this.LOG_TAG, "Opened WebHID gyro controller:", this.activeControllerName);
      } catch (e) {
        BxLogger.warning(this.LOG_TAG, "Failed to open WebHID controller", e);
        let failures = (this.hidOpenFailures.get(device) || 0) + 1;
        if (this.hidOpenFailures.set(device, failures), failures <= HID_OPEN_RETRIES)
          window.setTimeout(async () => {
            (await this.getNavHid()?.getDevices().catch(() => []) ?? []).includes(device) && this.openHidDevice(device);
          }, HID_OPEN_RETRY_MS);
      }
    }
    onHidInputReport = (e) => {
      let { data, reportId, device } = e;
      if (!data || !device)
        return;
      this.hidReportCount++, this.hidLastReportId = reportId;
      let gxRaw = 0, gyRaw = 0, gzRaw = 0, axRaw = 0, ayRaw = 0, azRaw = 0, gyroScale = 16.384, accelScale = 8192, valid = !1;
      if (device.vendorId === 1356) {
        if (device.productId === 3302 || device.productId === 3570) {
          if (reportId === 1 && data.byteLength >= 27)
            gxRaw = data.getInt16(15, !0), gyRaw = data.getInt16(17, !0), gzRaw = data.getInt16(19, !0), axRaw = data.getInt16(21, !0), ayRaw = data.getInt16(23, !0), azRaw = data.getInt16(25, !0), valid = !0;
          else if (reportId === 49 && data.byteLength >= 28)
            gxRaw = data.getInt16(16, !0), gyRaw = data.getInt16(18, !0), gzRaw = data.getInt16(20, !0), axRaw = data.getInt16(22, !0), ayRaw = data.getInt16(24, !0), azRaw = data.getInt16(26, !0), valid = !0;
        } else if (reportId === 1 && data.byteLength >= 24)
          gxRaw = data.getInt16(12, !0), gyRaw = data.getInt16(14, !0), gzRaw = data.getInt16(16, !0), axRaw = data.getInt16(18, !0), ayRaw = data.getInt16(20, !0), azRaw = data.getInt16(22, !0), valid = !0;
        else if (reportId === 17 && data.byteLength >= 26)
          gxRaw = data.getInt16(14, !0), gyRaw = data.getInt16(16, !0), gzRaw = data.getInt16(18, !0), axRaw = data.getInt16(20, !0), ayRaw = data.getInt16(22, !0), azRaw = data.getInt16(24, !0), valid = !0;
      } else if (device.vendorId === 1406 && reportId === 48 && data.byteLength >= 24) {
        let swAx = data.getInt16(12, !0), swAy = data.getInt16(14, !0), swAz = data.getInt16(16, !0), swGx = data.getInt16(18, !0), swGy = data.getInt16(20, !0), swGz = data.getInt16(22, !0);
        if (!swAx && !swAy && !swAz && !swGx && !swGy && !swGz) {
          let now = performance.now();
          if (++this.hidZeroImuStreak > 30 && now - this.hidImuEnableAt > 1000)
            this.hidImuEnableAt = now, this.hidImuEnableCount++, this.sendSwitchSubcommand(device, 64, 1).catch(() => {});
          return;
        }
        this.hidZeroImuStreak = 0, gxRaw = -swGy, gyRaw = swGz, gzRaw = -swGx, axRaw = -swAy, ayRaw = swAz, azRaw = -swAx, gyroScale = 14.285, accelScale = 4096, valid = !0;
      }
      if (!valid)
        return;
      let wx = gxRaw / gyroScale, wy = gyRaw / gyroScale, wz = gzRaw / gyroScale;
      this.updateBiasAndRates(this.controllerState, -wy, wx, -wz);
      let ax = axRaw / accelScale, ay = ayRaw / accelScale, az = azRaw / accelScale, norm = Math.sqrt(ax * ax + ay * ay + az * az);
      if (norm > 0.2) {
        let smooth = this.controllerState.hasGravity ? 0.55 : 1;
        if (this.controllerState.gx += (ax / norm - this.controllerState.gx) * smooth, this.controllerState.gy += (ay / norm - this.controllerState.gy) * smooth, this.controllerState.gz += (az / norm - this.controllerState.gz) * smooth, this.controllerState.hasGravity = !0, this.needsRecenter)
          this.recalibrate(!1);
      }
      this.controllerState.lastTimestamp = this.hidLastSampleAt = performance.now();
    };
    pollGamepadMotionSensors() {
      if (this.openedHidDevices.size > 0)
        return;
      let gamepads = window.navigator.getGamepads ? window.navigator.getGamepads() : [];
      for (let gp of gamepads) {
        if (!gp || !gp.connected)
          continue;
        if (GyroManager.isMotionSensorSubGamepad(gp) && gp.axes.length >= 6) {
          let ax = gp.axes[0] || 0, ay = gp.axes[1] || 0, az = gp.axes[2] || 0, wx = (gp.axes[3] || 0) * 2000, wy = (gp.axes[4] || 0) * 2000, wz = (gp.axes[5] || 0) * 2000;
          this.updateBiasAndRates(this.controllerState, -wy, wx, -wz);
          let norm = Math.sqrt(ax * ax + ay * ay + az * az);
          if (norm > 0.05) {
            let smooth = this.controllerState.hasGravity ? 0.25 : 1;
            this.controllerState.gx += (ax / norm - this.controllerState.gx) * smooth, this.controllerState.gy += (ay / norm - this.controllerState.gy) * smooth, this.controllerState.gz += (az / norm - this.controllerState.gz) * smooth, this.controllerState.hasGravity = !0;
          }
          if (this.activeControllerMethod = "gamepad", this.activeControllerName = gp.id, this.controllerState.lastTimestamp = performance.now(), this.needsRecenter)
            this.recalibrate(!1);
          return;
        }
        let pose = gp.pose;
        if (pose && pose.angularVelocity) {
          let radToDeg = 180 / Math.PI, wx = (pose.angularVelocity[0] || 0) * radToDeg, wy = (pose.angularVelocity[1] || 0) * radToDeg, wz = (pose.angularVelocity[2] || 0) * radToDeg;
          this.updateBiasAndRates(this.controllerState, -wy, wx, -wz), this.activeControllerMethod = "gamepad", this.activeControllerName = gp.id, this.controllerState.lastTimestamp = performance.now();
          return;
        }
      }
    }
    selectActiveSample() {
      let now = performance.now(), controllerFresh = this.controllerState.lastTimestamp > 0 && now - this.controllerState.lastTimestamp < 1500, deviceFresh = this.deviceState.lastTimestamp > 0 && now - this.deviceState.lastTimestamp < 1500;
      if (this.source === "controller" /* CONTROLLER */)
        return controllerFresh ? this.controllerState : null;
      if (this.source === "device" /* DEVICE */)
        return deviceFresh ? this.deviceState : null;
      if (controllerFresh && deviceFresh)
        return this.autoPrefersController ? this.controllerState : this.deviceState;
      if (controllerFresh)
        return this.controllerState;
      if (deviceFresh)
        return this.deviceState;
      return null;
    }
    updateAutoSource() {
      let now = performance.now();
      if (this.source !== "auto" /* AUTO */ || now - this.controllerState.lastTimestamp > 500 || now - this.deviceState.lastTimestamp > 500)
        return;
      let speed = (s) => Math.hypot(s.aimRightRate, s.aimUpRate, s.rollRightRate), controller = speed(this.controllerState), device = speed(this.deviceState);
      if (device > 15)
        this.autoEvidence = Math.max(-AUTO_EVIDENCE_FRAMES, this.autoEvidence - 1);
      else if (controller > 15 && device < 5)
        this.autoEvidence = Math.min(AUTO_EVIDENCE_FRAMES, this.autoEvidence + 1);
      let prefersController = this.autoEvidence === AUTO_EVIDENCE_FRAMES ? !0 : this.autoEvidence === -AUTO_EVIDENCE_FRAMES ? !1 : this.autoPrefersController;
      if (prefersController !== this.autoPrefersController)
        this.autoPrefersController = prefersController, this.needsRecenter = !0;
    }
    computeTiltAngles(sample) {
      if (sample.hasGravity) {
        let radToDeg = 180 / Math.PI, yzMag = Math.sqrt(sample.gy * sample.gy + sample.gz * sample.gz), rollDeg = Math.atan2(-sample.gx, Math.max(0.001, yzMag)) * radToDeg, pitchDeg = Math.atan2(-sample.gz, sample.gy) * radToDeg;
        return { rollDeg, pitchDeg };
      }
      if (sample.hasFallbackAngles)
        return {
          rollDeg: sample.fallbackRollDeg,
          pitchDeg: sample.fallbackPitchDeg
        };
      return { rollDeg: 0, pitchDeg: 0 };
    }
    shouldApplyGyro(baseGamepad) {
      if (this.pauseReason = "", !STATES.isPlaying || this.mode === "off" /* OFF */)
        return this.pauseReason = this.mode === "off" /* OFF */ ? "mode off" : "not playing", !1;
      if (window.BX_STREAM_SETTINGS?.xCloudPollingMode && window.BX_STREAM_SETTINGS.xCloudPollingMode !== "none")
        return this.pauseReason = "menu (" + window.BX_STREAM_SETTINGS.xCloudPollingMode + ")", !1;
      if (this.isDialogOpen || window.BX_EXPOSED?.disableGamepadPolling)
        return this.pauseReason = this.isDialogOpen ? "dialog" : "polling disabled", !1;
      if (this.mode === "on" /* ON */)
        return !0;
      if (this.isTouchAiming)
        return this.touch.hasCarrier;
      let lt = baseGamepad.LeftTrigger || 0, rt = baseGamepad.RightTrigger || 0, gamepads = window.navigator.getGamepads ? window.navigator.getGamepads() : [];
      for (let gp of gamepads)
        if (gp && gp.connected && !GyroManager.isMotionSensorSubGamepad(gp) && gp.buttons.length >= 8) {
          lt = Math.max(lt, gp.buttons[6]?.value || 0), rt = Math.max(rt, gp.buttons[7]?.value || 0);
          break;
        }
      if (this.mode === "lt" /* LT */)
        return lt >= 0.2;
      if (this.mode === "rt" /* RT */)
        return rt >= 0.2;
      return !1;
    }
    computeAimRates(sample) {
      let horizDegPerSec;
      if (sample === this.controllerState && sample.hasGravity) {
        let worldYaw = sample.aimRightRate * sample.gy + sample.rollRightRate * sample.gz, planar = Math.sqrt(sample.aimRightRate * sample.aimRightRate + sample.rollRightRate * sample.rollRightRate);
        horizDegPerSec = Math.sign(worldYaw) * Math.min(Math.abs(worldYaw) * PLAYER_SPACE_YAW_RELAX, planar);
      } else if (sample.hasGravity)
        horizDegPerSec = sample.aimRightRate * sample.gy + sample.rollRightRate * sample.gz - sample.aimUpRate * sample.gx;
      else
        horizDegPerSec = sample.aimRightRate;
      return [horizDegPerSec, sample.aimUpRate];
    }
    tickTouch(active) {
      this.pollGamepadMotionSensors();
      let sample = active ? this.selectActiveSample() : null;
      if (!sample) {
        this.touch.release();
        return;
      }
      let [right, up] = this.computeAimRates(sample);
      right *= this.axes === "y" /* VERTICAL */ ? 0 : this.sensitivityX / 100 * (this.invertX ? -1 : 1), up *= this.axes === "x" /* HORIZONTAL */ ? 0 : this.sensitivityY / 100 * (this.invertY ? -1 : 1), this.touch.tick(right, up) && this.injectedPacketCount++;
    }
    computeStickOutput() {
      this.pollGamepadMotionSensors();
      let sample = this.selectActiveSample();
      if (!sample)
        return [0, 0];
      this.outputFromController = sample === this.controllerState;
      let effectiveBehavior = this.behavior === "auto" /* AUTO */ ? this.stick === "ls" /* LS */ ? "tilt" /* TILT */ : "motion" /* MOTION */ : this.behavior, effectiveAxes = this.axes === "auto" /* AUTO */ ? this.stick === "ls" /* LS */ && effectiveBehavior === "tilt" /* TILT */ ? "x" /* HORIZONTAL */ : "both" /* BOTH */ : this.axes, sensX = this.sensitivityX / 100, sensY = this.sensitivityY / 100, dzNorm = this.deadzone / 100, rawX = 0, rawY = 0;
      if (effectiveBehavior === "tilt" /* TILT */) {
        let { rollDeg, pitchDeg } = this.computeTiltAngles(sample), deltaRoll = unwrapAngleDelta(rollDeg, this.neutralRollDeg), deltaPitch = unwrapAngleDelta(pitchDeg, this.neutralPitchDeg), fullLockDeg = 45;
        rawX = deltaRoll / 45 * sensX, rawY = deltaPitch / 45 * sensY;
        let applyTiltDeadzone = (v) => {
          let abs = Math.abs(v);
          if (abs <= dzNorm)
            return 0;
          return (v < 0 ? -1 : 1) * clamp2((abs - dzNorm) / Math.max(0.01, 1 - dzNorm), 0, 1);
        };
        rawX = applyTiltDeadzone(rawX), rawY = applyTiltDeadzone(rawY);
      } else {
        let [horizDegPerSec, vertDegPerSec] = this.computeAimRates(sample), fullScaleDps = 85, gain = 0.011764705882352941;
        if (sample === this.controllerState) {
          let speed = Math.sqrt(horizDegPerSec * horizDegPerSec + vertDegPerSec * vertDegPerSec);
          gain *= CONTROLLER_GAIN * (CONTROLLER_SLOW_GAIN + (1 - CONTROLLER_SLOW_GAIN) * clamp2(speed / CONTROLLER_FAST_DPS, 0, 1));
        }
        rawX = horizDegPerSec * gain * sensX, rawY = vertDegPerSec * gain * sensY;
        let mag = Math.sqrt(rawX * rawX + rawY * rawY), motionNoiseGate = Math.max(0.008, dzNorm * 0.5);
        if (mag < motionNoiseGate)
          rawX = 0, rawY = 0;
        else {
          let scale = Math.min(1, (mag - motionNoiseGate) / Math.max(0.01, 1 - motionNoiseGate)) / mag;
          rawX *= scale, rawY *= scale;
        }
      }
      if (this.outputIsMotion = effectiveBehavior !== "tilt" /* TILT */, effectiveAxes === "x" /* HORIZONTAL */)
        rawY = 0;
      else if (effectiveAxes === "y" /* VERTICAL */)
        rawX = 0;
      if (this.invertX)
        rawX = -rawX;
      if (this.invertY)
        rawY = -rawY;
      let smoothFactor = effectiveBehavior === "tilt" /* TILT */ ? 0.65 : 0.7;
      return this.smoothX = Math.abs(rawX) < 0.001 && Math.abs(this.smoothX) < 0.005 ? 0 : this.smoothX + (rawX - this.smoothX) * smoothFactor, this.smoothY = Math.abs(rawY) < 0.001 && Math.abs(this.smoothY) < 0.005 ? 0 : this.smoothY + (rawY - this.smoothY) * smoothFactor, [clamp2(this.smoothX, -1, 1), clamp2(this.smoothY, -1, 1)];
    }
    ensureInputChannelHooked() {
      let channel = window.BX_EXPOSED?.inputChannel;
      if (channel && typeof channel.sendGamepadInput === "function" && !channel._bxGyroHooked) {
        let origSend = channel.sendGamepadInput.bind(channel);
        channel._bxOrigSendGamepadInput = origSend, channel._bxGyroHooked = !0, channel.sendGamepadInput = (timestamp, gamepads) => this.interceptSendGamepadInput(origSend, timestamp, gamepads), BxLogger.info(this.LOG_TAG, "Hooked inputChannel.sendGamepadInput");
      }
      return channel;
    }
    ensureVirtualControllerRegistered() {
      if (this.hasSeenGamepadPacket || this.virtualConnectedOnce)
        return;
      let streamSession = window.BX_EXPOSED?.streamSession;
      if (streamSession && typeof streamSession.onVirtualGamepadInput === "function") {
        this.virtualConnectedOnce = !0;
        let connectFrame = generateVirtualControllerMapping(0, { VirtualPhysicality: 1 }), idleFrame = generateVirtualControllerMapping(0, { VirtualPhysicality: 0 });
        streamSession.onVirtualGamepadInput("bxGyro", performance.now(), [connectFrame]), streamSession.onVirtualGamepadInput("bxGyro", performance.now(), [idleFrame]);
      }
    }
    interceptSendGamepadInput(origSend, timestamp, gamepads) {
      if (!gamepads || gamepads.length === 0)
        return origSend(timestamp, gamepads);
      let targetIdx = 0;
      for (let i = 0;i < gamepads.length; i++)
        if (gamepads[i].GamepadIndex === 0) {
          targetIdx = i;
          break;
        }
      let baseGp = gamepads[targetIdx];
      if (this.lastBaseGamepad = Object.assign({}, baseGp), this.hasSeenGamepadPacket = !0, this.lastExternalPacketTime = performance.now(), !baseGp.Virtual && hasInput(baseGp))
        this.lastPhysicalInputAt = this.lastExternalPacketTime;
      if (this.mode !== "off" /* OFF */ && this.shouldUseTouch())
        return origSend(timestamp, gamepads);
      let active = this.shouldApplyGyro(this.lastBaseGamepad);
      if (active && !this.wasApplyingGyro) {
        if (this.mode === "lt" /* LT */ || this.mode === "rt" /* RT */)
          this.recalibrate(!1);
      }
      if (this.wasApplyingGyro = active, !active)
        return this.lastSentGx = 0, this.lastSentGy = 0, origSend(timestamp, gamepads);
      let [gx, gy] = this.computeStickOutput();
      if (this.lastSentGx = gx, this.lastSentGy = gy, gx === 0 && gy === 0)
        return origSend(timestamp, gamepads);
      let modifiedGp = this.buildGyroPacket(baseGp, gx, gy);
      this.injectedPacketCount++;
      let outGamepads = gamepads.slice();
      return outGamepads[targetIdx] = modifiedGp, origSend(timestamp, outGamepads);
    }
    buildGyroPacket(base, gx, gy) {
      let packet = Object.assign({}, base);
      packet.Dirty = !0;
      let left = this.stick === "ls" /* LS */, baseX = (left ? base.LeftThumbXAxis : base.RightThumbXAxis) || 0, baseY = (left ? base.LeftThumbYAxis : base.RightThumbYAxis) || 0, mag = Math.sqrt(gx * gx + gy * gy);
      if (this.outputIsMotion && mag > 0) {
        let baseMag = Math.sqrt(baseX * baseX + baseY * baseY), push = DEADZONE_PUSH * clamp2(1 - baseMag / DEADZONE_PUSH_FADE, 0, 1), scale = Math.min(1, push + mag * (1 - push)) / mag;
        gx *= scale, gy *= scale;
      }
      let stickBits = left ? PHYSICALITY_LEFT_STICK : PHYSICALITY_RIGHT_STICK;
      if (left)
        packet.LeftThumbXAxis = clamp2(baseX + gx, -1, 1), packet.LeftThumbYAxis = clamp2(baseY + gy, -1, 1);
      else
        packet.RightThumbXAxis = clamp2(baseX + gx, -1, 1), packet.RightThumbYAxis = clamp2(baseY + gy, -1, 1);
      if (gx !== 0 || gy !== 0)
        if (this.outputFromController)
          packet.PhysicalPhysicality = (base.PhysicalPhysicality || 0) | stickBits;
        else
          packet.VirtualPhysicality = (base.VirtualPhysicality || 0) | stickBits;
      return packet;
    }
    resetStickToNeutral() {
      this.touch.release(), this.smoothX = 0, this.smoothY = 0;
      let origSend = this.ensureInputChannelHooked()?._bxOrigSendGamepadInput;
      if (origSend && (this.lastSentGx !== 0 || this.lastSentGy !== 0)) {
        this.lastSentGx = 0, this.lastSentGy = 0;
        let neutralPacket = Object.assign({}, this.lastBaseGamepad, { Dirty: !0 });
        origSend(performance.now(), [neutralPacket]);
      }
    }
    onAnimationFrame = () => {
      if (!STATES.isPlaying || this.mode === "off" /* OFF */) {
        this.rafId = null;
        return;
      }
      this.rafId = window.requestAnimationFrame(this.onAnimationFrame);
      let channel = this.ensureInputChannelHooked();
      this.touch.hook(), this.updateAutoSource();
      let touchAiming = this.shouldUseTouch();
      if (touchAiming !== this.isTouchAiming)
        this.isTouchAiming = touchAiming, this.wasApplyingGyro = !1, this.resetStickToNeutral();
      if (touchAiming) {
        this.tickTouch(this.shouldApplyGyro(this.lastBaseGamepad));
        return;
      }
      let origSend = channel?._bxOrigSendGamepadInput;
      if (!origSend)
        return;
      let now = performance.now();
      if (now - this.lastExternalPacketTime < 10)
        return;
      let active = this.shouldApplyGyro(this.lastBaseGamepad);
      if (active && !this.wasApplyingGyro) {
        if (this.mode === "lt" /* LT */ || this.mode === "rt" /* RT */)
          this.recalibrate(!1);
      }
      if (!active) {
        if (this.wasApplyingGyro)
          this.wasApplyingGyro = !1, this.resetStickToNeutral();
        return;
      }
      this.wasApplyingGyro = !0;
      let [gx, gy] = this.computeStickOutput();
      if (!(Math.abs(gx - this.lastSentGx) > 0.002 || Math.abs(gy - this.lastSentGy) > 0.002) && !(gx !== 0 || gy !== 0))
        return;
      this.ensureVirtualControllerRegistered();
      let packet = this.buildGyroPacket(this.lastBaseGamepad, gx, gy);
      this.lastSentGx = gx, this.lastSentGy = gy, this.injectedPacketCount++, origSend(now, [packet]);
    };
    updateRuntimeState() {
      if (AppInterface && typeof AppInterface.setGyroEnabled === "function")
        try {
          AppInterface.setGyroEnabled(this.isEnabled());
        } catch (e) {}
      if (STATES.isPlaying && this.mode !== "off" /* OFF */) {
        if (this.source !== "controller" /* CONTROLLER */)
          this.startDeviceListeners();
        else
          this.stopDeviceListeners();
        if (this.ensureInputChannelHooked(), this.rafId === null)
          this.rafId = window.requestAnimationFrame(this.onAnimationFrame);
      } else if (this.stopDeviceListeners(), this.touch.release(), this.isTouchAiming = !1, this.rafId !== null)
        window.cancelAnimationFrame(this.rafId), this.rafId = null;
    }
    reset() {
      if (this.stopDeviceListeners(), this.rafId !== null)
        window.cancelAnimationFrame(this.rafId), this.rafId = null;
      this.smoothX = 0, this.smoothY = 0, this.lastSentGx = 0, this.lastSentGy = 0, this.wasApplyingGyro = !1, this.hasSeenGamepadPacket = !1, this.virtualConnectedOnce = !1, this.lastBaseGamepad = generateVirtualControllerMapping(0), this.needsRecenter = !0, this.lastPhysicalInputAt = 0, this.isTouchAiming = !1, this.touch.reset();
    }
    setupEvents() {
      BxEventBus.Stream.on("state.playing", () => {
        this.hasSeenGamepadPacket = !1, this.virtualConnectedOnce = !1, this.lastBaseGamepad = generateVirtualControllerMapping(0), this.needsRecenter = !0, this.ensureInputChannelHooked(), this.refreshSettings();
      }), BxEventBus.Stream.on("state.stopped", () => {
        this.reset();
      }), BxEventBus.Script.on("dialog.shown", () => {
        this.isDialogOpen = !0;
      }), BxEventBus.Script.on("dialog.dismissed", () => {
        this.isDialogOpen = !1;
      }), window.addEventListener("gamepadconnected", () => {
        BxEventBus.Stream.emit("gyro.sensor.status", {});
      }), window.addEventListener("gamepaddisconnected", () => {
        BxEventBus.Stream.emit("gyro.sensor.status", {});
      });
    }
  }

  // src/sdp-fix.ts
  function maxVideoKbps() {
    try {
      let value = JSON.parse(localStorage.getItem("BetterXcloud") || "{}")["stream.video.maxBitrate"];
      return typeof value === "number" && value > 0 && value < 15360000 ? Math.round(value / 1000) : 0;
    } catch (e) {
      return 0;
    }
  }
  function addMissingVideoBandwidth(sdp, kbps) {
    let lines = sdp.split(`\r
`), start = lines.findIndex((l) => l.startsWith("m=video"));
    if (start < 0)
      return sdp;
    let i = start + 1;
    while (i < lines.length && (lines[i].startsWith("i=") || lines[i].startsWith("c=")))
      i++;
    if (lines[i]?.startsWith("b="))
      return sdp;
    return lines.splice(i, 0, `b=AS:${kbps}`), lines.join(`\r
`);
  }
  function patchConnection(pc) {
    let next = pc.setLocalDescription;
    pc.setLocalDescription = function(description) {
      let kbps = maxVideoKbps();
      if (kbps && description?.sdp)
        try {
          arguments[0] = { type: description.type, sdp: addMissingVideoBandwidth(description.sdp, kbps) };
        } catch (e) {}
      return next.apply(this, arguments);
    };
  }
  function setupSdpFix() {
    let Base = window.RTCPeerConnection;
    if (!Base || Base.__bxGyroSdpFix)
      return;
    let Wrapped = function(...args) {
      let pc = new Base(...args);
      try {
        patchConnection(pc);
      } catch (e) {}
      return pc;
    };
    Wrapped.prototype = Base.prototype, Object.setPrototypeOf(Wrapped, Base), Wrapped.__bxGyroSdpFix = !0, window.RTCPeerConnection = Wrapped;
  }

  // src/ui.ts
  var ICON = "<circle cx='16' cy='16' r='13'/><ellipse cx='16' cy='16' rx='13' ry='5.5'/><ellipse cx='16' cy='16' rx='5.5' ry='13'/><circle cx='16' cy='16' r='2' fill='#fff'/>", SECTION_CLASS = "bx-gyro-section", ORDER = [
    "gyro.mode" /* GYRO_MODE */,
    "gyro.source" /* GYRO_SOURCE */,
    "gyro.output" /* GYRO_OUTPUT */,
    "gyro.stick" /* GYRO_STICK */,
    "gyro.behavior" /* GYRO_BEHAVIOR */,
    "gyro.axes" /* GYRO_AXES */,
    "gyro.sensitivityX" /* GYRO_SENSITIVITY_X */,
    "gyro.sensitivityY" /* GYRO_SENSITIVITY_Y */,
    "gyro.deadzone" /* GYRO_DEADZONE */,
    "gyro.invertX" /* GYRO_INVERT_X */,
    "gyro.invertY" /* GYRO_INVERT_Y */,
    "gyro.toggleButton" /* GYRO_TOGGLE_BUTTON */
  ];
  function el(tag, props = {}, ...children) {
    let $e = document.createElement(tag);
    for (let [k, v] of Object.entries(props))
      if (k === "class")
        $e.className = v;
      else if (k === "style")
        $e.style.cssText = v;
      else if (k.startsWith("on"))
        $e.addEventListener(k.substring(2), v);
      else
        $e.setAttribute(k, v);
    for (let c of children)
      c && $e.append(c);
    return $e;
  }
  function svgIcon() {
    let $svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    for (let [k, v] of [["viewBox", "0 0 32 32"], ["fill", "none"], ["stroke", "#fff"], ["stroke-width", "2"], ["stroke-linecap", "round"], ["stroke-linejoin", "round"]])
      $svg.setAttribute(k, v);
    return $svg.innerHTML = ICON, $svg;
  }
  function control(key) {
    let def = definitions()[key], value = getStreamPref(key), id = "bx_gyro_" + key.replace(".", "_");
    if (def.options) {
      let $select = el("select", { id, class: "bx-gyro-select", tabindex: "0" });
      for (let [v, label] of Object.entries(def.options)) {
        let $opt = el("option", { value: v }, label);
        v === value && ($opt.selected = !0), $select.append($opt);
      }
      return $select.addEventListener("input", () => {
        if (setStreamPref(key, $select.value), key === "gyro.mode" /* GYRO_MODE */ && $select.value !== "off" /* OFF */)
          GyroManager.getInstance().requestDevicePermissions();
      }), $select;
    }
    if (typeof def.default === "boolean") {
      let $check = el("input", { id, type: "checkbox", class: "bx-focusable", tabindex: "0" });
      return $check.checked = !!value, $check.addEventListener("input", () => setStreamPref(key, $check.checked)), $check;
    }
    let current = value, step = def.steps || 1, $value = el("span", { class: "bx-gyro-value" }), $range = el("input", { id, type: "range", min: String(def.min), max: String(def.max), step: String(step), class: "bx-focusable", tabindex: "0" }), set = (v) => {
      current = Math.max(def.min, Math.min(def.max, Math.round(v / step) * step)), $value.textContent = current + (def.suffix || ""), $range.value = String(current), setStreamPref(key, current);
    };
    $range.addEventListener("input", () => set(Number($range.value)));
    let $box = el("div", { class: "bx-gyro-stepper" }, el("button", { class: "bx-button bx-focusable", type: "button", tabindex: "0", onclick: () => set(current - step) }, "-"), $value, el("button", { class: "bx-button bx-focusable", type: "button", tabindex: "0", onclick: () => set(current + step) }, "+"), $range);
    return $value.textContent = current + (def.suffix || ""), $range.value = String(current), $box;
  }
  function row(key) {
    let def = definitions()[key], $control = control(key), multi = !!def.options, $row = el("label", { class: "bx-settings-row", for: $control.id || "" }, el("span", { class: "bx-settings-label" }, def.label), $control);
    return multi && ($row.dataset.multiLines = "true"), $row;
  }
  function statusBox() {
    let gyro = GyroManager.getInstance(), $status = el("div", { style: "font-size:0.85rem;opacity:0.85;line-height:1.4" }), $debug = el("div", { style: "font-size:0.7rem;opacity:0.7;line-height:1.4;font-family:monospace;user-select:text" }), update = () => {
      let status = gyro.getSensorStatus(), state = (active, available) => t(active ? "gyro-state-active" : available ? "gyro-state-ready" : "gyro-state-none"), dev = state(status.deviceReceiving, status.deviceApiSupported), ctrl = state(status.controllerGyroActive, status.controllerGamepadDetected), detail = status.controllerName ? ` (${status.controllerName.replace(/\s*\(.*?\)\s*/g, "").trim()})` : "", host = gyro.getHostControllers();
      if (!status.controllerGyroActive && host.length && !host.some((c) => c.gyro))
        detail = ` (${host[0].name}: ${t("gyro-no-sensor")})`;
      $status.textContent = `${t("device")}: ${dev}   |   ${t("controller")}: ${ctrl}${detail}`, $debug.textContent = gyro.getDebugLine();
    };
    update(), BxEventBus.Stream.on("gyro.sensor.status", update);
    let timer = window.setInterval(() => {
      if (!$status.isConnected) {
        window.clearInterval(timer);
        return;
      }
      $status.offsetParent && update();
    }, 500), buttons = [
      el("button", { class: "bx-button bx-focusable bx-full-width", type: "button", tabindex: "0", onclick: (e) => {
        e.preventDefault(), gyro.recalibrate(!0);
      } }, el("span", {}, t("gyro-recenter")))
    ];
    if (gyro.hasWebHidSupport() && !window.CLOUDPAD)
      buttons.push(el("button", { class: "bx-button bx-primary bx-focusable bx-full-width", type: "button", tabindex: "0", onclick: async (e) => {
        e.preventDefault(), await gyro.requestControllerHidAccess(), update();
      } }, el("span", {}, t("gyro-connect-controller"))));
    return el("div", { class: "bx-settings-row", style: "display:flex;flex-direction:column;gap:6px" }, $status, $debug, ...buttons);
  }
  function section() {
    let $section = el("div", { class: SECTION_CLASS });
    return $section.append(el("h2", {}, el("span", {}, t("gyro-section"))), statusBox(), ...ORDER.map(row)), $section;
  }
  var STYLE = `
.bx-gyro-section select.bx-gyro-select { width: 100%; padding: 8px; border-radius: 4px; font: inherit; }
.bx-gyro-stepper { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; justify-content: flex-end; }
.bx-gyro-stepper .bx-button { min-width: 44px; min-height: 36px; }
.bx-gyro-stepper .bx-gyro-value { min-width: 56px; text-align: center; font-family: var(--bx-monospaced-font, monospace); }
.bx-gyro-stepper input[type=range] { flex-basis: 100%; }
.bx-gyro-section .bx-full-width { width: 100%; min-height: 44px; }
`;
  function watchSettingsDialog() {
    let timer = 0, inject = () => {
      let $tab = document.querySelector('.bx-settings-dialog div[data-tab-group="controller"]');
      if ($tab && !$tab.querySelector("." + SECTION_CLASS))
        $tab.append(section());
    };
    BxEventBus.Script.on("dialog.shown", () => {
      window.clearInterval(timer), timer = window.setInterval(inject, 150), window.setTimeout(inject, 0);
    }), BxEventBus.Script.on("dialog.dismissed", () => {
      window.clearInterval(timer), timer = 0;
    });
  }
  function watchStreamMenu() {
    let $btn = null, waited = 0, sync = () => $btn?.classList.toggle("bx-stream-menu-button-on", GyroManager.getInstance().isEnabled());
    BxEventBus.Stream.on("gyro.state.changed", sync);
    let closeMenu = () => {
      let $grip = document.querySelector("#StreamHud button[class^=GripHandle]");
      if ($grip && $grip.ariaExpanded === "true")
        for (let i = 0;i < 2; i++)
          $grip.dispatchEvent(new PointerEvent("pointerdown")), $grip.click();
    };
    window.setInterval(() => {
      let $hud = document.querySelector("#StreamHud"), $org = $hud?.querySelector("div[class^=HUDButton]");
      if (!$hud || !$org) {
        waited = 0;
        return;
      }
      if ($btn && $hud.contains($btn))
        return;
      let $parent = $org.parentElement, $bx = $parent.querySelector('button[title="Better xCloud"]');
      if (!$bx && ++waited < 4)
        return;
      if (!$btn) {
        let $new = ($bx && $bx.closest("div[class^=HUDButton]") || $org).cloneNode(!0), $button = $new.querySelector("button"), $svg = $new.querySelector("svg");
        if (!$button || !$svg)
          return;
        $new.style.pointerEvents = "", $new.classList.remove("bx-stream-menu-button-on"), $button.title = t("gyroscope"), $svg.replaceWith(svgIcon()), $new.addEventListener("click", (e) => {
          e.preventDefault(), closeMenu(), GyroManager.getInstance().toggle();
        }), $new.addEventListener("contextmenu", (e) => {
          e.preventDefault();
          let source = GyroManager.getInstance().cycleSource();
          Toast.show(t("gyro-source"), definitions()["gyro.source" /* GYRO_SOURCE */].options[source]);
        }), $btn = $new;
      }
      $parent.appendChild($btn), sync();
    }, 1000);
  }
  function setupUi() {
    let $style = document.createElement("style");
    $style.textContent = STYLE, (document.head || document.documentElement).append($style), watchSettingsDialog(), watchStreamMenu();
  }

  // src/index.ts
  var BTN_VIEW = 8, BTN_L3 = 10, BTN_R3 = 11;
  function watchToggleButton() {
    let wasDown = !1;
    window.setInterval(() => {
      let choice = getStreamPref("gyro.toggleButton" /* GYRO_TOGGLE_BUTTON */);
      if (choice === "none" /* NONE */ || !STATES.isPlaying) {
        wasDown = !1;
        return;
      }
      let down = !1;
      for (let gp of navigator.getGamepads ? navigator.getGamepads() : []) {
        if (!gp || !gp.connected)
          continue;
        let b = (i) => !!gp.buttons[i]?.pressed;
        down ||= choice === "l3" /* L3 */ ? b(BTN_L3) : choice === "r3" /* R3 */ ? b(BTN_R3) : b(BTN_VIEW) && b(BTN_L3);
      }
      down && !wasDown && GyroManager.getInstance().toggle(), wasDown = down;
    }, 50);
  }
  function start() {
    followStreamState();
    let gyro = GyroManager.getInstance();
    onPrefChange(() => gyro.refreshSettings()), setupSdpFix(), setupUi(), watchToggleButton();
    let api = {
      version: "1.0.0",
      feed: (sample) => gyro.feedExternalSample(sample),
      setControllers: (controllers) => gyro.setHostControllers(controllers),
      isActive: () => gyro.isActivelyPolling(),
      source: () => gyro.getSource(),
      debug: () => gyro.getDebugLine(),
      status: () => gyro.getSensorStatus(),
      toggle: (force) => gyro.toggle(force)
    };
    window.BX_GYRO = api, window.dispatchEvent(new Event("bxgyro:ready")), BxLogger.info("BxGyro", "ready", "1.0.0");
  }
  (() => {
    if (window.BX_GYRO || window.__bxGyroLoading)
      return;
    if (window.__bxGyroLoading = !0, bxReady()) {
      start();
      return;
    }
    let started = Date.now(), timer = window.setInterval(() => {
      if (bxReady())
        window.clearInterval(timer), start();
      else if (Date.now() - started > 30000)
        window.clearInterval(timer), console.warn("[BxGyro] Better xCloud not found: the add-on needs the official Better xCloud script");
    }, 50);
  })();
})();
