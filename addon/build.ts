#!/usr/bin/env bun
// Builds dist/bx-gyro.user.js: a userscript for Tampermonkey/Violentmonkey, also usable as is in the
// "Custom script" field of the Better xCloud Android app and injected by CloudPad after Better xCloud.
import { mkdir, writeFile } from 'node:fs/promises';
import pkg from './package.json' with { type: 'json' };

const header = `// ==UserScript==
// @name         BX Gyro (add-on for Better xCloud)
// @namespace    https://github.com/gusdslara
// @version      ${pkg.version}
// @description  Gyroscope aiming (phone or controller), touch aiming and their settings, on top of the official Better xCloud script
// @author       gusdslara
// @license      MIT
// @match        https://www.xbox.com/*/play*
// @run-at       document-start
// @grant        none
// @updateURL    https://raw.githubusercontent.com/gusdslara/better-xcloud/main/addon/dist/bx-gyro.meta.js
// @downloadURL  https://github.com/gusdslara/better-xcloud/releases/latest/download/bx-gyro.user.js
// ==/UserScript==
`;

const result = await Bun.build({
    entrypoints: ['./src/index.ts'],
    target: 'browser',
    format: 'iife',
    minify: { syntax: true, whitespace: false, identifiers: false },
    define: { BX_GYRO_VERSION: JSON.stringify(pkg.version) },
});
if (!result.success) {
    for (const log of result.logs) console.error(log);
    process.exit(1);
}
const code = await result.outputs[0].text();
await mkdir('./dist', { recursive: true });
await writeFile('./dist/bx-gyro.user.js', header + '"use strict";\n' + code);
await writeFile('./dist/bx-gyro.meta.js', header);
console.log('dist/bx-gyro.user.js', (header.length + code.length) / 1024 | 0, 'KB, version', pkg.version);
