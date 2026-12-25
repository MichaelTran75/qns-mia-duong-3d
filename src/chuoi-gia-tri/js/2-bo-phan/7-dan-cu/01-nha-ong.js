const FLOOR = 3.4, SIDE = 0xb9b3a6, PLASTER = [0xe3d2a4, 0xd9b56f, 0xa9c7b4, 0xa8c1cf, 0xe6e2d8, 0xd9b3a0, 0xc7cfae];
setKind('plaster', SIDE, ...PLASTER);

function waterTank(K, x, y, z, s) { s = s || 1; for (const a of [-1, 1]) for (const b of [-1, 1]) K.rod([[x + a * 0.6 * s, y, z + b * 0.35 * s], [x + a * 0.6 * s, y + 0.7 * s, z + b * 0.35 * s]], 0.045, C.steelD); tube(K, [x - 0.85 * s, y + 1.2 * s, z], [x + 0.85 * s, y + 1.2 * s, z], 0.55 * s, C.silver); for (const a of [-1, 1]) K.add(G.sph, LM(C.silver), { p: [x + a * 0.85 * s, y + 1.2 * s, z], s: [0.2 * s, 0.55 * s, 0.55 * s], edge: false }); tube(K, [x, y + 0.7 * s, z], [x, y - 0.6, z], 0.04, C.cBlue); }
function solarHeater(K, x, y, z) { for (let i = 0; i < 9; i++) tube(K, [x - 0.8 + i * 0.2, y + 0.25, z + 0.8], [x - 0.8 + i * 0.2, y + 1.15, z - 0.4], 0.055, 0x25303a, { lod: true }); bx(K, 0x2b3640, x, y + 0.66, z + 0.22, 1.8, 0.04, 1.5, { r: [0.64, 0, 0] }); tube(K, [x - 0.95, y + 1.3, z - 0.5], [x + 0.95, y + 1.3, z - 0.5], 0.24, C.silver); }

function tinRoof(K, x, y, z, w, d, rise, col, alongX) {
    const f = k => { const a = (alongX ? d : w) / 2 + 0.35, L = (alongX ? w : d) + 0.5; prism(k, rib(col, 0.36, 0.3), [[-a, 0.06], [-a, -0.05], [0, rise - 0.02], [a, -0.05], [a, 0.06], [0, rise + 0.09]], 0, y, 0, L); bx(k, C.silver, 0, y + rise + 0.09, 0, L, 0.06, 0.4); };
    turned(K, x, z, alongX ? 0 : Math.PI / 2, f);
}

function awning(K, x, y, z, w, run, col, posts) { bx(K, col, x, y - 0.22, z + run / 2, w, 0.05, run, { r: [0.2, 0, 0], edge: undefined }); for (let k = 0; k < w / 0.5; k += 2) bx(K, C.offwhite, x - w / 2 + 0.25 + k * 0.5, y - 0.19, z + run / 2, 0.5, 0.05, run, { r: [0.2, 0, 0], edge: false }); if (posts) for (const s of [-1, 1]) K.rod([[x + s * (w / 2 - 0.1), 0.1, z + run - 0.1], [x + s * (w / 2 - 0.1), y - 0.42, z + run - 0.1]], 0.05, C.steelD); }
function windowVN(K, x, y, z, w, h, col) { bx(K, col, x, y, z + 0.05, w + 0.2, h + 0.2, 0.12); const n = w > 1.1 ? 2 : 1; for (let i = 0; i < n; i++) bx(K, C.glass, x - w / 2 + w * (i + 0.5) / n, y, z + 0.12, w / n - 0.12, h - 0.1, 0.05, { edge: false }); for (let k = 0; k < 5; k++) K.rod([[x - w / 2 + w * k / 4, y - h / 2, z + 0.2], [x - w / 2 + w * k / 4, y + h / 2, z + 0.2]], 0.015, C.offwhite, NEAR); bx(K, C.white, x, y + h / 2 + 0.28, z + 0.28, w + 0.6, 0.1, 0.6); }
function airCon(K, x, y, z) { bx(K, C.white, x, y, z + 0.22, 0.95, 0.65, 0.36); K.add(G.cyl12, LM(C.steelD), { p: [x - 0.14, y, z + 0.41], r: [Math.PI / 2, 0, 0], s: [0.25, 0.03, 0.25], edge: false, lod: true }); tube(K, [x + 0.4, y - 0.3, z + 0.12], [x + 0.4, y - 1.6, z + 0.06], 0.03, C.offwhite, { lod: true }); }

function tubeHouse(K, o) {
    const R = seeded(o.seed), { w, d, n, col } = o, H = n * FLOOR + 0.25, frame = [C.white, WOOD, 0x3f6f62, C.steelD][Math.floor(R() * 4)], flat = o.roof === 'flat';
    K.add(G.box, LM(SIDE), { p: [0, H / 2, -d / 2], s: [w, H, d] }); bx(K, col, 0, H / 2 + 0.05, 0.02, w, H, 0.14, { edge: undefined }); bx(K, C.concrete, 0, 0.1, 0.5, w, 0.2, 1.1);
    for (const s of [-1, 1]) bx(K, col, s * (w / 2 + 0.01), H / 2, -1.1, 0.06, H, 2.2);
    for (let f = o.sau ? 1 : 0; f < n; f++) turned(K, 0, -d, Math.PI, k => { windowVN(k, -w * 0.22, f * FLOOR + 1.9, 0, 0.9, 1.0, frame); bx(k, C.dark, w * 0.24, f * FLOOR + 2.3, 0.04, 0.6, 0.4, 0.08); });

    const dw = w * 0.82, dh = 2.75; bx(K, C.dark, 0, dh / 2 + 0.15, 0.08, dw, dh, 0.1);
    if (o.bien) {
        bx(K, C.silver, 0, dh - 0.05, 0.22, dw + 0.1, 0.45, 0.3); for (let k = 0; k < 3; k++) bx(K, C.offwhite, 0, 0.75 + k * 0.62, 0.16, dw * 0.86, 0.06, 0.2);
        for (let i = 0; i < 24; i++) { const c = [C.cRed, C.cYel, C.cBlue, C.cGrn, C.offwhite, C.brick][Math.floor(R() * 6)], q = i % 8, lv = Math.floor(i / 8); bx(K, c, -dw * 0.4 + dw * 0.8 * (q + 0.5) / 8, 0.98 + lv * 0.62, 0.2, dw * 0.075, 0.26 + R() * 0.16, 0.18, { edge: false, lod: true }); }
        const [key, t, bg, ink] = o.bien; K.print(FACE, sign(key, g => { g.back(bg); g.text(t, 2, ink, 70); }), { p: [0, 3.35, 0.36], s: [Math.min(w * 0.96, 5.2), 1.05, 1] }); bx(K, C.steelD, 0, 3.35, 0.22, Math.min(w * 0.98, 5.3), 1.12, 0.2);
    } else { const fc = [0x5f7f8c, 0x6f8f78, C.silver, 0x8a7a62][Math.floor(R() * 4)]; bx(K, fc, 0, dh / 2 + 0.12, 0.13, dw, dh, 0.06); for (let k = 0; k <= 16; k++) bx(K, C.steelD, -dw / 2 + dw * k / 16, dh / 2 + 0.12, 0.18, 0.05, dh, 0.06, { edge: false, lod: true }); bx(K, C.white, 0, dh + 0.35, 0.14, dw + 0.3, 0.3, 0.2); }
    if (o.hien) awning(K, 0, 2.95 - (o.bien ? 0.05 : 0), 0.3, w * 0.98, 2.3, o.hien, R() < 0.5);

    for (let f = 1; f < n; f++) {
        const y = f * FLOOR + 0.25, bal = f === 1 || R() < 0.75; bx(K, C.white, 0, y, 0.14, w + 0.06, 0.24, 0.34);
        bx(K, frame, -w * 0.19, y + 1.32, 0.12, 1.5, 2.45, 0.12); for (const s of [-1, 1]) bx(K, C.glass, -w * 0.19 + s * 0.35, y + 1.4, 0.19, 0.55, 2.0, 0.05, { edge: false }); windowVN(K, w * 0.24, y + 1.6, 0.06, 1.2, 1.4, frame);
        if (bal) {
            bx(K, C.concrete, 0, y - 0.02, 0.72, w * 0.95, 0.16, 1.35, { edge: undefined }); const z1 = 1.32, a = w * 0.46, solid = R() < 0.3;
            if (solid) { bx(K, col, 0, y + 0.45, z1, a * 2, 0.8, 0.1); } else for (let k = 0; k <= 12; k++) K.rod([[-a + a * k / 6, y + 0.06, z1], [-a + a * k / 6, y + 0.95, z1]], 0.022, k % 3 ? C.steelD : C.silver);
            K.rod([[-a, y + 0.98, 0.1], [-a, y + 0.98, z1], [a, y + 0.98, z1], [a, y + 0.98, 0.1]], 0.045, C.silver); for (let k = 0; k < 3; k++) if (R() < 0.6) potted(K, -a * 0.8 + k * a * 0.75, y + 0.06, z1 - 0.28, 0.8 + R() * 0.3);
            if (R() < 0.5) { K.rod([[-a * 0.7, y + 2.1, 0.8], [a * 0.8, y + 2.1, 0.8]], 0.02, C.silver); for (let k = 0; k < 6; k++) bx(K, [C.white, C.cBlue, 0xc77f8a, C.cYel, 0x5f7f8c][Math.floor(R() * 5)], -a * 0.55 + k * a * 0.22, y + 1.72, 0.8, 0.34, 0.68, 0.04, { edge: false }); }
        } else if (R() < 0.7) airCon(K, w * 0.24, y + 0.35, 0.1);
        if (R() < 0.45) airCon(K, w * 0.36, y + 2.75, 0.1);
    }

    if (flat) {
        const t = 0.95; bx(K, C.concrete, 0, H + 0.05, -d / 2, w, 0.1, d); for (const s of [-1, 1]) bx(K, SIDE, s * (w / 2 - 0.07), H + t / 2, -d / 2, 0.14, t, d); bx(K, SIDE, 0, H + t / 2, -d + 0.07, w, t, 0.14); bx(K, col, 0, H + t / 2 + 0.05, 0.02, w, t + 0.1, 0.2, { edge: undefined }); bx(K, C.white, 0, H + t + 0.12, 0.08, w + 0.1, 0.14, 0.42);
        if (R() < 0.6) { bx(K, col, 0, H + t + 0.5, 0.02, w * 0.5, 0.7, 0.18); bx(K, C.white, 0, H + t + 0.88, 0.05, w * 0.56, 0.1, 0.32); }
        const tz = -d * 0.72, tw = w * 0.62; K.add(G.box, LM(col), { p: [-w * 0.14, H + 1.3, tz], s: [tw, 2.5, 3.2] }); bx(K, o.rc, -w * 0.14, H + 2.7, tz + 0.2, tw + 0.7, 0.07, 4.2, { r: [0.12, 0, 0], edge: undefined }); bx(K, frame, -w * 0.14, H + 1.05, tz + 1.63, 0.9, 2.0, 0.08);
        waterTank(K, w * 0.2, H + 0.1, -d * 0.9, 1); if (R() < 0.6) solarHeater(K, w * 0.12, H + 0.1, -d * 0.36);
        if (R() < 0.5) { const q = -d * 0.24; for (const s of [-1, 1]) K.rod([[s * w * 0.4, H, q], [s * w * 0.4, H + 2.3, q], [s * w * 0.4, H + 2.1, q - 3.4], [s * w * 0.4, H, q - 3.4]], 0.04, C.steelD); K.add(G.box, rib(o.rc, 0.36, 0.25), { p: [0, H + 2.27, q - 1.7], r: [-0.06, 0, 0], s: [w * 0.9, 0.05, 3.9] }); }
        for (let k = 0; k < 4; k++) if (R() < 0.7) potted(K, -w * 0.36 + k * w * 0.23, H + 0.1, -0.6, 0.9 + R() * 0.4);
    } else {
        const rise = w * (o.roof === 'tile' ? 0.3 : 0.17), rc = o.rc; if (o.roof === 'tile') hipRoof(K, 0, H + 0.12, -d / 2, w, d, rise, rc, 0.45); else { tinRoof(K, 0, H + 0.06, -d / 2 - 0.1, w, d, rise, rc); bx(K, SIDE, 0, H + rise * 0.3, -d + 0.05, w * 0.7, rise * 0.6, 0.1); }
        if (o.roof === 'tin') { bx(K, col, 0, H + 0.6, 0.08, w, 1.2, 0.16, { edge: undefined }); bx(K, C.white, 0, H + 1.24, 0.1, w + 0.14, 0.12, 0.34); if (R() < 0.5) bx(K, col, 0, H + 1.55, 0.08, w * 0.42, 0.55, 0.14); if (R() < 0.5) waterTank(K, w * 0.1, H + rise * 0.9, -d * 0.78, 0.85); }
    }

    if (o.sau) { const L = o.sau; K.add(G.box, LM(SIDE), { p: [0, 1.3, -d - L / 2], s: [w * 0.9, 2.6, L] }); K.add(G.box, rib([C.silver, 0x9cc0ad, 0xa8604c][Math.floor(R() * 3)], 0.36, 0.35), { p: [0, 2.85, -d - L / 2 - 0.1], r: [-0.1, 0, 0], s: [w * 0.96, 0.06, L + 0.5] }); }
    if (R() < 0.6) { const x = w * 0.3, y = H + (flat ? 1 : 0.6); K.rod([[x, y, -d * 0.5], [x, y + 2.4, -d * 0.5]], 0.025, C.steelD); for (let k = 0; k < 4; k++) K.rod([[x - 0.5 + k * 0.07, y + 2.3, -d * 0.5 - 0.5 + k * 0.3], [x + 0.5 - k * 0.07, y + 2.3, -d * 0.5 - 0.5 + k * 0.3]], 0.015, C.silver, NEAR); }
    bx(K, C.steel, -w * 0.46, 2.6, 0.18, 0.3, 0.45, 0.16);
}
