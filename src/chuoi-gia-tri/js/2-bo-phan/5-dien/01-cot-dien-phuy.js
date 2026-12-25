function pylon(K, x, z, h) {
    const b = 2.6, t = 0.9, seg = 5;
    const half = (y) => b + (t - b) * (y / h);
    for (let i = 0; i < 4; i++) {
        const sx = (i & 1) ? 1 : -1, sz = (i & 2) ? 1 : -1;
        tube(K, [x + sx * b, 0.3, z + sz * b], [x + sx * t, h, z + sz * t], 0.13, C.steelD);
        bx(K, C.concreteD, x + sx * b, 0.3, z + sz * b, 1.0, 0.6, 1.0, { edge: undefined });
        for (let k = 0; k < seg; k++) {
            const y0 = h * k / seg, y1 = h * (k + 1) / seg, ym = (y0 + y1) / 2, q = half(ym);
            K.rod([[x + sx * half(y0), y0, z + sz * half(y0)], [x + sx * half(y1), y1, z + sz * half(y1)]], 0.085, C.steelD);
            K.rod([[x + sx * q, ym, z + sz * q], [x, y0, z + sz * half(y0)]], 0.05, C.steelD); K.rod([[x + sx * q, ym, z + sz * q], [x + sx * half(y0), y0, z]], 0.05, C.steelD);
        }
    }
    for (let k = 0; k <= seg; k++) {
        const y = h * k / seg, q = half(y);
        K.rod([[x - q, y, z - q], [x + q, y, z - q], [x + q, y, z + q], [x - q, y, z + q], [x - q, y, z - q]], 0.085, C.steelD);
        if (k < seg) {
            const y1 = h * (k + 1) / seg, q1 = half(y1);
            for (const s of [-1, 1]) {
                K.rod([[x - q, y, z + s * q], [x + q1, y1, z + s * q1]], 0.085, C.steelD); K.rod([[x + q, y, z + s * q], [x - q1, y1, z + s * q1]], 0.085, C.steelD);
                K.rod([[x + s * q, y, z - q], [x + s * q1, y1, z + q1]], 0.085, C.steelD); K.rod([[x + s * q, y, z + q], [x + s * q1, y1, z - q1]], 0.085, C.steelD);
            }
        }
    }
    for (const [ay, aw] of [[h * 0.68, 7.2], [h * 0.88, 5.4]]) {
        K.add(G.box, LM(C.steelD), { p: [x, ay, z], s: [aw, 0.28, 0.28] });
        for (const sx of [-1, 1]) {
            const ex = x + sx * aw * 0.5, tq = half(ay);
            for (const s of [-1, 1]) tube(K, [ex, ay, z], [x + sx * tq, ay + 1.5, z + s * tq * 0.7], 0.05, C.steelD);
            for (let i = 1; i < 5; i++) { const u = i / 5, px = ex + (x + sx * tq - ex) * u; K.rod([[px, ay, z], [px + sx * 0.35, ay + 1.5 * (u - 0.1), z - tq * 0.7 * u]], 0.05, C.steelD); }
            insulator(K, x + sx * aw * 0.46, ay - 1.5, ay - 0.14, z, 0.26);
            K.rod([[x + sx * aw * 0.46, ay - 1.5, z], [x + sx * aw * 0.46, ay - 2.1, z]], 0.085, C.steelD);
        }
    }
    for (let y = 2.5; y < h * 0.9; y += 0.6) { const q = half(y); K.fine([[x + q, y, z + q], [x + q + 0.25, y, z + q]]); }
    beacon(K, x, h + 0.2, z, 0.26);
    bx(K, C.cYel, x, 3.6, z + half(3.6) + 0.05, 0.9, 0.9, 0.06);
}

function wire(K, a, b, sag) {
    const p = []; for (let i = 0; i <= 36; i++) { const t = i / 36; p.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - 4 * t * (1 - t) * (sag || 2), a[2] + (b[2] - a[2]) * t]); }
    K.rod(p, 0.055, C.dark);
    for (const t of [2, 34]) bx(K, C.steelD, p[t][0], p[t][1] - 0.16, p[t][2], 0.5, 0.12, 0.12, { edge: false, lod: true });
}

function drums(K, x, z, nx, nz, col, layers) {
    const s = 1.5;
    for (let L = 0; L < (layers || 2); L++) for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) {
        const px = x + (i - (nx - 1) / 2) * s, pz = z + (j - (nz - 1) / 2) * s, y = 0.3 + L * 2.1;
        K.add(G.cyl12, LM(col), { p: [px, y + 0.95, pz], s: [0.62, 1.9, 0.62] });
        for (const t of [0.5, 1.5]) K.line(ring(px, y + t, pz, 0.63, 12));
        for (const t of [0.04, 0.44, 0.56, 1.44, 1.56, 1.86]) K.fine(ring(px, y + t, pz, 0.645, 14));
        K.fine(ring(px, y + 1.905, pz, 0.54, 14)); K.fine(ring(px + 0.32, y + 1.92, pz, 0.1, 8));
        bx(K, C.offwhite, px, y + 1.0, pz + 0.62, 0.55, 0.42, 0.04);
    }
    const W = nx * s + 0.4, D = nz * s + 0.4;
    for (const t of [-1, 0, 1]) bx(K, 0x8a7355, x, 0.1, z + t * (D / 2 - 0.15), W, 0.2, 0.26);
    for (let i = 0; i < 7; i++) bx(K, 0x9c8361, x - W / 2 + W * (i + 0.5) / 7, 0.25, z, W / 9, 0.1, D);
}
