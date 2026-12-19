# BX Gyro: gyro aiming add-on for Better xCloud

Aim with your phone's gyroscope, or with your controller's (DualSense, DualShock 4, Switch Pro, Joy-Con), in
xCloud games, on top of the **official, unmodified** [Better xCloud](https://github.com/redphx/better-xcloud).

It is a separate script: Better xCloud stays exactly as redphx ships it and updates on its own. The add-on only
uses what Better xCloud already exposes (`BX_EXPOSED`, `BxEventBus`), writes nothing into Better xCloud's own
settings, and stops itself if Better xCloud is not there.

## Install

Get `bx-gyro.user.js` from this fork's [latest release](https://github.com/gusdslara/better-xcloud/releases/latest).

- **Better xCloud Android app** (redphx/better-xcloud-android): Settings → Userscript → *Custom script*: paste
  the whole file, Save, then force close the app and open it again.
- **Browser** (Tampermonkey, Violentmonkey...): install Better xCloud first, then open `bx-gyro.user.js`.
  It updates itself from this fork.
- **CloudPad**: built in, nothing to install.

Better xCloud only runs on `xbox.com/play`. If your account was moved to the `play.xbox.com` preview, opt out of
it, as Better xCloud's README explains.

## What it adds

In Better xCloud's settings, Controller tab, section *Gyroscope (BX Gyro add-on)*:

| Option | Values |
| --- | --- |
| Gyroscope | Off, Always on, While holding LT (aim), While holding RT |
| Toggle button | None, L3, R3, View + L3 |
| Gyro source | Automatic, Device (phone), Controller |
| Output | Automatic, Analog stick, Touch (drag on the screen, for touch-only games) |
| Target stick | Right (aim / camera), Left (steering) |
| Motion type | Automatic, Motion (aim / camera), Tilt (steering / racing) |
| Active axes | Automatic, Both, Horizontal only, Vertical only |
| Sensitivity | Horizontal 5–250 %, vertical 0–250 % |
| Invert | Horizontal, vertical |
| Deadzone | 0–30 % |

Plus a status line (phone sensor and controller), *Recenter* and, in browsers with WebHID, *Connect controller*.
In the stream menu a gyro button turns it on and off (long press changes the source).

It also fixes a Better xCloud bug: the bitrate limit is not applied when the video is the last section of the
SDP. Settings live in `localStorage['BxGyro.Settings']`; older gyro settings from the former fork are moved there
once.

## Build

```sh
cd addon
bun install            # once, at the repository root
bun build.ts           # dist/bx-gyro.user.js and dist/bx-gyro.meta.js
bun ../node_modules/typescript/bin/tsc --noEmit -p .
```

The tests run in CloudPad (`tests/gyro.test.ts`), on the official Better xCloud with and without CloudPad.
