function roofKit(K, x, z, w, d, y, nSky) {
    const zd = z + d * 0.44, xa = x - w * 0.34, xb = x + w * 0.36, zu = z + d * 0.27;
    bx(K, C.silver, (xa + xb) / 2, y + 0.75, zd, xb - xa, 0.8, 0.95, { edge: undefined }); for (let t = xa + 1.6; t < xb; t += 2.1) { bx(K, C.steel, t, y + 0.75, zd, 0.1, 0.94, 1.09); bx(K, C.steelD, t + 0.9, y + 0.18, zd, 0.14, 0.36, 1.2); K.fine([[t, y + 1.16, zd - 0.47], [t + 2.1, y + 1.16, zd + 0.47]]); }
    bx(K, C.silver, xb + 0.45, y + 0.75, (zd + zu) / 2 + 0.2, 0.9, 0.8, zd - zu + 0.55, { edge: undefined }); K.add(G.box, LM(C.steelD), { p: [xa - 0.25, y + 0.95, zd], r: [0, 0, 0.5], s: [0.6, 1.0, 1.15], edge: 'fine' });
    const zc = nSky % 2 ? z + d / 6 : z + 1.25, za = z - d * 0.44;
    bx(K, C.steel, x - w * 0.03, y + 0.2, zc, w * 0.86, 0.07, 0.95); for (let t = x - w * 0.45; t < x + w * 0.4; t += 0.5) K.fine([[t, y + 0.245, zc - 0.46], [t, y + 0.245, zc + 0.46]]);
    bx(K, C.steelD, x, y + 0.5, za, w * 0.84, 0.08, 0.6); for (const s of [-1, 1]) bx(K, C.steel, x, y + 0.6, za + s * 0.31, w * 0.84, 0.18, 0.05); for (const o of [-0.16, 0, 0.16]) tube(K, [x - w * 0.42, y + 0.6, za + o], [x + w * 0.42, y + 0.6, za + o], 0.05, [C.dark, C.cBlue, C.cRed][Math.round(o * 6) + 1], { lod: true }); for (let t = x - w * 0.4; t < x + w * 0.42; t += 3) bx(K, C.concreteD, t, y + 0.22, za, 0.4, 0.44, 0.7);
    bx(K, C.concreteD, x - w * 0.42, y + 0.3, z + (nSky % 2 ? -d / 6 : -1.4), 1.6, 0.6, 1.6, { edge: undefined }); bx(K, C.steel, x - w * 0.42, y + 0.65, z + (nSky % 2 ? -d / 6 : -1.4), 1.7, 0.12, 1.7);
}

function wallKit(K, x, z, w, d, h) {
    for (const s of [-1, 1]) {
        const X = x + s * w / 2, o = s * 0.3;
        for (const u of [0.13, -0.17]) wallFan(K, X + s * 0.05, h * 0.81, z + d * u, [s, 0], Math.min(1.1, h * 0.062));
        const zl = z + d * 0.33; bx(K, C.steelD, X + s * 0.1, h * 0.42, zl, 0.2, 2.0, 2.6); for (let k = 0; k < 8; k++) bx(K, C.silver, X + s * 0.24, h * 0.42 - 0.85 + k * 0.24, zl, 0.2, 0.05, 2.4, { r: [0, 0, s * -0.7] });
        const zp = z + d * 0.02; for (let k = 0; k < 3; k++) { tube(K, [X + o, 0.3, zp + k * 0.42], [X + o, h * 0.93, zp + k * 0.42], [0.13, 0.1, 0.16][k], [C.silver, C.cRed, C.offwhite][k]); } for (let q = 1.6; q < h * 0.9; q += 2.1) bx(K, C.steelD, X + s * 0.22, q, zp + 0.42, 0.34, 0.09, 1.3);
        bx(K, C.cRed, X + s * 0.18, 1.5, z - d * 0.12, 0.3, 1.2, 0.9); bx(K, C.offwhite, X + s * 0.34, 1.6, z - d * 0.12, 0.03, 0.4, 0.4, { edge: false }); bx(K, C.steel, X + s * 0.25, 1.4, z - d * 0.2, 0.45, 2.0, 1.2); K.fine([[X + s * 0.49, 0.5, z - d * 0.2], [X + s * 0.49, 2.3, z - d * 0.2]]);
    }
}
