const CLEAR = new THREE.MeshStandardMaterial({ color: 0xe9efec, transparent: true, opacity: 0.2, depthWrite: false, roughness: 0.35, side: THREE.DoubleSide }), CANOPY = CLEAR.clone(), GREY_R = 0x8f9391, PALE_R = 0xd6d8d3, CREAM = 0xc9c4ae;
CANOPY.color.setHex(0xe6ebe6); CANOPY.opacity = 0.52; const SHEER = new Set([CLEAR, CANOPY]);
setKind('gloss', GREY_R, PALE_R, CREAM); setKind('concrete', 0x8d8a83);
const wideRoof = (W, rise, t = 0.22) => [[-W / 2 - 0.8, -0.05], [-W / 2 - 0.8, -0.05 - t], [0, rise - t + 0.05], [W / 2 + 0.8, -0.05 - t], [W / 2 + 0.8, -0.05], [0, rise + 0.05]];

function ridgeVent(K, x, y, z, L, w, h, roof) {
    bx(K, WHT, x, y + h / 2, z, L, h, w, { edge: undefined }); prism(K, roof, wideRoof(w, w * 0.14, 0.14), x, y + h + 0.08, z, L + 0.9);
    const n = Math.round(L / 3.2); for (const s of [-1, 1]) for (let k = 0; k < n; k++) bx(K, C.steelD, x - L / 2 + L * (k + 0.5) / n, y + h * 0.55, z + s * (w / 2 + 0.03), L / n * 0.7, h * 0.5, 0.08, { edge: false });
}

function face(K, L, f, h, o) {
    const n = Math.max(2, Math.round(L / (o.bay || 6.4))), b = L / n;
    for (let i = 0; i <= n; i++) bx(K, C.offwhite, -L / 2 + b * i, h / 2, f + 0.06, 0.34, h - 0.3, 0.14, { edge: false });
    for (const y of h > 12 ? [h * 0.36, h * 0.72] : [h * 0.62]) bx(K, C.silver, 0, y, f + 0.08, L, 0.18, 0.2, { edge: false });
    for (let i = 0; i < n; i++) {
        const x = -L / 2 + b * (i + 0.5); if (o.door && (i === o.door - 1)) { rollDoor(K, x, f + 0.1, Math.min(4.2, b * 0.75), Math.min(4.4, h * 0.45)); continue; }
        if (h > 12) { slot(K, x, h * 0.4, h * 0.68, f, 0.7, 1); if (i % 2) slot(K, x, 2.6, h * 0.32, f, 0.7, 1); } else if (o.win !== false) lowWindows(K, x - b * 0.36, x + b * 0.36, h * 0.42, f, 1, 1, o.frame || STRIP);
        louver(K, x, h - Math.min(1.7, h * 0.16), f, b * 0.5, Math.min(1.5, h * 0.14), 1);
    }
}

function whiteBlock(K, b, o = {}) {
    const { x, z, w, d, h } = b, lx = o.along ? o.along === 'x' : w >= d, L = lx ? w : d, W = lx ? d : w, m = o.twin || 1, sp = W / m, rise = o.rise == null ? sp * 0.07 : o.rise, roof = rib(o.roof || PALE_R, 0.62, o.rust == null ? 0.06 : o.rust, o.soot == null ? 0.3 : o.soot), vach = clad(o.wall || WHT, o.soot > 0.5 ? 0.6 : 0.3);
    K.add(G.box, vach, { p: [x, h / 2, z], s: [w, h, d] }); bx(K, C.concrete, x, 0.45, z, w + 0.4, 0.9, d + 0.4, { edge: undefined });
    turned(K, x, z, lx ? 0 : Math.PI / 2, k => {
        for (let i = 0; i < m; i++) {
            const u = -W / 2 + sp * (i + 0.5); prism(k, vach, [[-sp / 2, 0], [sp / 2, 0], [0, rise]], 0, h - 0.02, u, L); prism(k, roof, wideRoof(sp - (m > 1 ? 1.4 : 0), rise), 0, h, u, L + 1.4);
            if (o.mon) ridgeVent(k, 0, h + rise - 0.4, u, L * o.mon, Math.max(2.2, sp * 0.16), 1.7, roof); else bx(k, C.silver, 0, h + rise + 0.1, u, L + 1.2, 0.14, 0.7, { edge: false });
            for (let q = 0; q < Math.round(L / 9); q++) for (const s of [-1, 1]) bx(k, STRIP, -L / 2 + 4.5 + q * 9, h + rise * 0.5 + 0.14, u + s * sp * 0.25, 1.0, 0.06, sp * 0.24, { r: [s * Math.atan2(rise, sp / 2), 0, 0], edge: false });
        }
        for (const s of [-1, 1]) bx(k, C.silver, 0, h - 0.12, s * (W / 2 + 0.72), L + 1.4, 0.26, 0.3, { edge: false });
    });
    [[0, w, d], [Math.PI, w, d], [Math.PI / 2, d, w], [-Math.PI / 2, d, w]].forEach(([a, l, t], i) => { if (!(o.skip || []).includes(i)) turned(K, x, z, a, k => face(k, l, t / 2, h, { ...o, door: (o.doors || [])[i] })); });
    for (let i = 0; i < (o.vents || 0); i++) roofVent(K, x - (lx ? L * 0.42 - L * 0.84 * i / (o.vents - 1) : W * 0.2), h + rise * 0.55, z - (lx ? W * 0.2 : L * 0.42 - L * 0.84 * i / (o.vents - 1)), 1.25);
    downpipes(K, x, z, w, d, h);
}

function tierHall(K, L, W, h) {
    const f = W / 2, n = 13, b = L / n, T = [0, h * 0.4, h * 0.68, h], rise = 3.4, roof = rib(ROOF_L, 0.62, 0.12);
    K.add(G.box, clad(WHT), { p: [0, h / 2, 0], s: [L, h, W] }); bx(K, C.concrete, 0, 0.5, 0, L + 0.5, 1, W + 0.5, { edge: undefined }); prism(K, clad(WHT), [[-f, 0], [f, 0], [0, rise]], 0, h - 0.02, 0, L); prism(K, roof, wideRoof(W, rise, 0.3), 0, h, 0, L + 1.8);
    ridgeVent(K, 0, h + rise - 0.5, 0, L * 0.74, 4.6, 2.2, roof);
    const side = (k, l, t, m, main) => {
        const q = l / m; for (let i = 0; i <= m; i++) bx(k, C.offwhite, -l / 2 + q * i, h / 2, t + 0.07, 0.4, h - 0.4, 0.16, { edge: false });
        for (let i = 0; i < m; i++) { const x = -l / 2 + q * (i + 0.5); louver(k, x, h - 2.6, t, q * 0.52, 2.0, 1); for (const e of [-1, 1]) bx(k, C.silver, x + e * q * 0.29, h - 2.6, t + 0.05, 0.16, 2.3, 0.14, { edge: false }); if (i < m - 1) for (const [a, c] of [[2.2, T[1] - 0.6], [T[1] + 1.6, T[2] - 0.6]]) slot(k, x + q / 2, a, c, t + 0.1, 0.95, 1); }
        for (const y of [T[1], T[2]]) { bx(k, ROOF_L, 0, y + 0.42, t + 0.98, l + 3.8, 0.2, 2.15, { r: [0.36, 0, 0], edge: undefined }); bx(k, C.offwhite, 0, y - 0.12, t + 1.98, l + 3.8, 0.34, 0.16); for (let i = 0; i <= m; i++) tube(k, [-l / 2 + q * i, y - 1.3, t], [-l / 2 + q * i, y - 0.05, t + 1.8], 0.09, C.steelD); }
        if (main) for (const i of [0, m - 1]) rollDoor(k, -l / 2 + q * (i + 0.5), t + 0.12, 4.4, 4.6);
    };
    side(K, L, f, n, false); turned(K, 0, 0, Math.PI, k => side(k, L, f, n, false)); for (const s of [-1, 1]) turned(K, 0, 0, s * Math.PI / 2, k => side(k, W, L / 2, 6, s > 0));
    downpipes(K, 0, 0, L, W, h);
}

function cutHall(K, x, z, L, W, h, rise, c0, c1) {
    const roof = rib(GREY_R, 0.62, 0.3, 0.8), a = -L / 2 - 0.7, e = L / 2 + 0.7;
    for (const s of [-1, 1]) {
        K.add(G.box, clad(WHT), { p: [x, h / 2, z + s * W / 2], s: [L, h, 0.36] }); prism(K, clad(WHT), [[-W / 2, 0], [W / 2, 0], [W / 2, h], [0, h + rise], [-W / 2, h]], x + s * L / 2, 0, z, 0.36);
        for (let k = 0; k < 4; k++) bx(K, C.silver, x, h * 0.42 + k * h * 0.13, z + s * (W / 2 + 0.6), L * 0.97, 0.12, 1.4, { r: [s * 0.7, 0, 0] });
        for (let i = 0; i <= Math.round(L / 7); i++) bx(K, C.offwhite, x - L / 2 + L * i / Math.round(L / 7), h / 2, z + s * (W / 2 + 0.3), 0.4, h, 0.5, { edge: false });
        bx(K, C.silver, x, h - 0.1, z + s * (W / 2 + 0.8), L + 1.2, 0.26, 0.3); bx(K, C.concrete, x, 0.5, z + s * W / 2, L + 0.3, 1.0, 0.7, { edge: undefined });
    }
    const seg = (p, q, m) => prism(K, m, wideRoof(W, rise), x + (p + q) / 2, h, z, q - p); seg(a, c0, roof); seg(c1, e, roof); seg(c0, c1, CLEAR);
    ridgeVent(K, x + (c1 + e) / 2 - 2, h + rise - 0.4, z, e - c1 - 6, 4, 1.9, roof); if (c0 - a > 8) ridgeVent(K, x + (a + c0) / 2 + 1, h + rise - 0.4, z, c0 - a - 5, 4, 1.9, roof);
    const nT = Math.round((c1 - c0) / 6.6); for (let i = 0; i <= nT; i++) {
        const px = x + c0 + (c1 - c0) * i / nT, P = (u, v) => [px, h + v, z + u * W / 2]; K.rod([P(-1, 0), P(0, rise), P(1, 0), P(-1, 0)], 0.16, C.steelD); for (const u of [-0.6, -0.2, 0.2, 0.6]) { K.rod([P(u, 0), P(u, rise * (1 - Math.abs(u)))], 0.09, C.steelD); K.rod([P(u, 0), P(u + (u > 0 ? -0.4 : 0.4), rise * (1 - Math.abs(u) * 0.33) * 0.95)], 0.08, C.steelD); }
    }
    for (const u of [-0.8, -0.4, 0.4, 0.8]) K.rod([[x + c0, h + rise * (1 - Math.abs(u)) - 0.12, z + u * W / 2], [x + c1, h + rise * (1 - Math.abs(u)) - 0.12, z + u * W / 2]], 0.08, C.steelD);
    bx(K, C.concreteD, x, 0.2, z, L - 1, 0.1, W - 1, { edge: false });
}

function stepHall(K, b, hs, inset) {
    hs.forEach((h, i) => {
        const y0 = i ? hs[i - 1] : 0, d = b.d - inset * 2 * i, L = b.w - (i ? 6 * i : 0), t = h - y0; K.add(G.box, clad(WHT), { p: [b.x, y0 + t / 2, b.z], s: [L, t, d] });
        for (const s of [-1, 1]) { bx(K, ROOF_L, b.x, h - 0.05, b.z + s * (d / 2 + 0.9), L + 2.6, 0.18, 2.4, { r: [s * 0.16, 0, 0], edge: undefined }); const n = Math.round(L / 6); for (let k = 0; k < n; k++) { const x = b.x - L / 2 + L * (k + 0.5) / n; if (i) louver(K, x, y0 + t * 0.5, b.z + s * d / 2, L / n * 0.74, t * 0.4, s); else if (k % 4 !== 2) lowWindows(K, x - 2, x + 2, h * 0.55, b.z + s * d / 2, 1, s, STRIP); else rollDoor(K, x, b.z + s * (d / 2 + 0.1), 4, 4.4, s); } }
        for (const s of [-1, 1]) for (let k = 0; k < 4; k++) louverX(K, b.x + s * L / 2, y0 + t * 0.55, b.z - d * 0.36 + d * 0.24 * k, d * 0.13, t * 0.34, s);
    });
    const top = hs[hs.length - 1], d = b.d - inset * 2 * (hs.length - 1), L = b.w - 6 * (hs.length - 1); prism(K, clad(WHT), [[-d / 2, 0], [d / 2, 0], [0, d * 0.1]], b.x, top, b.z, L); prism(K, rib(PALE_R, 0.62, 0.06), wideRoof(d, d * 0.1), b.x, top, b.z, L + 1.6);
    for (let i = 0; i < 7; i++) roofVent(K, b.x - L * 0.42 + L * 0.84 * i / 6, top + d * 0.07, b.z + d * 0.14, 1.2);
}

function twoStorey(K, L, W, h, roof, chu) {
    const f = W / 2, n = Math.max(4, Math.round(L / 3.4)), b = L / n; K.add(G.box, LM(C.white), { p: [0, h / 2, 0], s: [L, h, W] }); bx(K, C.concrete, 0, 0.35, 0, L + 1, 0.7, W + 1, { edge: undefined }); hipRoof(K, 0, h + 0.15, 0, L, W, Math.min(L, W) * 0.12, roof, 1.0);
    for (const s of [-1, 1]) for (let j = 0; j < 2; j++) for (let i = 0; i < n; i++) { const x = -L / 2 + b * (i + 0.5), y = h * (0.27 + j * 0.47), door = s > 0 && !j && i === (n >> 1); bx(K, C.offwhite, x, door ? 1.5 : y, s * (f + 0.05), b * 0.6, door ? 2.7 : 1.7, 0.14); bx(K, C.glass, x, door ? 1.5 : y, s * (f + 0.13), b * 0.5, door ? 2.4 : 1.42, 0.05, { edge: false }); }
    for (const s of [-1, 1]) for (let j = 0; j < 2; j++) for (const v of [-0.25, 0.25]) { bx(K, C.glass, s * (L / 2 + 0.06), h * (0.27 + j * 0.47), W * v, 0.1, 1.4, W * 0.16, { edge: false }); }
    for (const y of [h * 0.5, h - 0.25]) bx(K, C.offwhite, 0, y, 0, L + 0.6, 0.24, W + 0.6); bx(K, C.white, 0, h * 0.5, f + 0.9, L, 0.2, 1.8); railing(K, [[-L / 2, h * 0.5 + 0.1, f + 1.75], [L / 2, h * 0.5 + 0.1, f + 1.75]], 0.95, 4); for (let i = 0; i <= n; i += 2) bx(K, C.white, -L / 2 + b * i, h / 2, f + 1.7, 0.3, h, 0.3);
    if (chu) K.print(FACE, sign(chu[0], g => { g.back('#f4f2ec'); g.text(chu[1], 0, '#1f4f8f', 44); }), { p: [0, h * 0.5 + 0.35, f + 1.88], s: [Math.min(9, L * 0.4), Math.min(9, L * 0.4) / 4, 1] });
}
