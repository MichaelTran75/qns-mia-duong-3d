const RAIL = 0xc9a23a, NEAR = { lod: true };
function railing(K, pts, h, posts) {
    K.rod(pts.map(q => [q[0], q[1] + h, q[2]]), 0.045, RAIL, NEAR);
    K.rod(pts.map(q => [q[0], q[1] + h * 0.5, q[2]]), 0.03, RAIL, NEAR); K.fine(pts.map(q => [q[0], q[1] + 0.16, q[2]]));
    const step = Math.max(1, Math.round(pts.length / (posts || 8)));
    for (let i = 0; i < pts.length; i += step) K.rod([[pts[i][0], pts[i][1], pts[i][2]], [pts[i][0], pts[i][1] + h, pts[i][2]]], 0.045, RAIL, NEAR);
    for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i], b = pts[i + 1], L = Math.hypot(b[0] - a[0], b[2] - a[2]), n = Math.floor(L / 1.6);
        for (let k = 1; k < n; k++) { const t = k / n, x = a[0] + (b[0] - a[0]) * t, z = a[2] + (b[2] - a[2]) * t; K.rod([[x, a[1], z], [x, a[1] + h, z]], 0.035, RAIL, NEAR); }
    }
}
function railRing(K, x, y, z, r, h, n) { railing(K, ring(x, y, z, r, n || 24), h, 10); }
function wallRibs(K, x, z, w, d, h, n) {
    n = n || Math.max(3, Math.round(w / 7));
    for (let i = 1; i < n; i++) {
        const px = x - w / 2 + w * i / n;
        K.line([[px, 0.25, z + d / 2 + 0.02], [px, h - 0.25, z + d / 2 + 0.02]]);
        K.line([[px, 0.25, z - d / 2 - 0.02], [px, h - 0.25, z - d / 2 - 0.02]]);
        for (const side of [-1, 1]) K.add(G.box, LM(C.silver), { p: [px, h / 2, z + side * (d / 2 + 0.09)], s: [0.22, h - 0.3, 0.18] });
    }
    const m = Math.max(2, Math.round(d / 7));
    for (let i = 1; i < m; i++) {
        const pz = z - d / 2 + d * i / m;
        K.line([[x - w / 2 - 0.02, 0.25, pz], [x - w / 2 - 0.02, h - 0.25, pz]]);
        K.line([[x + w / 2 + 0.02, 0.25, pz], [x + w / 2 + 0.02, h - 0.25, pz]]);
    }
    for (const side of [-1, 1]) {
        K.add(G.box, LM(C.steel), { p: [x, h * 0.15, z + side * (d / 2 + 0.035)], s: [w, Math.min(1.3, h * 0.12), 0.05], edge: false });
        K.add(G.box, LM(C.silver), { p: [x + side * (w / 2 + 0.06), h / 2, z], s: [0.16, 0.22, d + 0.12] });
        for (const end of [-1, 1]) K.add(G.box, LM(C.concreteD), { p: [x + side * w / 2, h / 2, z + end * d / 2], s: [0.42, h, 0.42] });
    }

    const y0 = h * 0.15 + 0.7, y1 = h - 0.2, e = 0.025;
    for (const side of [-1, 1]) {
        const zz = z + side * (d / 2 + e), xx = x + side * (w / 2 + e);
        for (let y = y0 + 2.8; y < y1 - 1; y += 2.8) { K.fine([[x - w / 2, y, zz], [x + w / 2, y, zz]]); K.fine([[xx, y, z - d / 2], [xx, y, z + d / 2]]); for (let px = x - w / 2 + 1; px < x + w / 2; px += 1.4) bx(K, C.steelD, px, y - 0.2, zz, 0.09, 0.09, 0.06, { edge: false, lod: true }); for (let pz = z - d / 2 + 1; pz < z + d / 2; pz += 1.4) bx(K, C.steelD, xx, y - 0.2, pz, 0.06, 0.09, 0.09, { edge: false, lod: true }); }
    }
    wallKit(K, x, z, w, d, h);

    for (const side of [-1, 1]) {
        const xx = x + side * (w / 2 + 0.06), dz = z - side * d * 0.3;
        bx(K, C.steelD, xx, 1.25, dz, 0.16, 2.5, 1.35); bx(K, C.steel, xx + side * 0.07, 1.22, dz, 0.08, 2.3, 1.1);
        K.fine([[xx + side * 0.13, 1.2, dz + 0.36], [xx + side * 0.13, 1.2, dz + 0.16]]);
        bx(K, C.concrete, xx + side * 0.55, 0.14, dz, 1.1, 0.28, 1.7);
        bx(K, C.roofT, xx + side * 0.4, 2.72, dz, 0.85, 0.1, 1.7);
        for (const t of [-0.05, 0.3]) { bx(K, C.steelD, xx + side * 0.16, h * 0.66, z + d * t, 0.3, 0.18, 0.5); bx(K, C.sugar, xx + side * 0.24, h * 0.66 - 0.11, z + d * t, 0.24, 0.05, 0.4, { edge: false }); }
    }
}
function downpipes(K, x, z, w, d, h) {
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
        const px = x + sx * (w / 2 + 0.15), pz = z + sz * (d / 2 + 0.36);
        K.line([[px, 0, pz], [px, h, pz]]);
        tube(K, [px, 0.35, pz], [px, h, pz], 0.12, C.roofT); tube(K, [px, 0.35, pz], [px, 0.12, pz + sz * 0.4], 0.12, C.roofT);
        for (let y = 1.6; y < h; y += 2.6) bx(K, C.steelD, px, y, pz, 0.32, 0.09, 0.32, { edge: false });
    }
}
function rollDoor(K, px, z, w, h, face) {
    const sg = face == null ? 1 : face;
    K.add(G.box, LM(C.steelD), { p: [px, h / 2, z], s: [w + 0.48, h + 0.35, 0.24] });
    K.add(G.box, LM(C.concreteD), { p: [px, h / 2, z + sg * 0.13], s: [w - 0.08, h - 0.12, 0.1] });
    for (let slat = 1; slat < 10; slat++) K.line([[px - w / 2 + 0.09, h * slat / 10, z + sg * 0.19], [px + w / 2 - 0.09, h * slat / 10, z + sg * 0.19]]);
    for (let slat = 0; slat < 10; slat++) K.fine([[px - w / 2 + 0.09, h * (slat + 0.5) / 10, z + sg * 0.19], [px + w / 2 - 0.09, h * (slat + 0.5) / 10, z + sg * 0.19]]);
    K.add(G.box, LM(C.steelD), { p: [px, 0.9, z + sg * 0.24], s: [Math.min(w * 0.23, 1.1), 0.12, 0.12] });
    bx(K, C.silver, px, h - 0.12, z + sg * 0.3, w + 0.3, 0.42, 0.42);
    K.add(G.box, LM(C.roofD), { p: [px, h + 0.48, z + sg * 0.68], s: [w + 1.0, 0.18, 1.6] });
    K.add(G.box, LM(C.concrete), { p: [px, 0.1, z + sg * 1.0], s: [w + 1.4, 0.2, 2.0], edge: false });
    for (let i = 0; i < 6; i++) { const a = px - w / 2 + w * i / 6; K.fine([[a, 0.215, z + sg * 1.95], [a + w / 9, 0.215, z + sg * 1.3]]); }
    bx(K, C.dark, px + w / 2 + 0.55, 1.5, z + sg * 0.1, 0.34, 0.5, 0.16);
    for (const side of [-1, 1]) {
        K.add(G.cyl8, LM(C.cYel), { p: [px + side * (w / 2 + 0.65), 0.92, z + sg * 0.9], s: [0.16, 1.84, 0.16] });
        K.add(G.cyl8, LM(C.steelD), { p: [px + side * (w / 2 + 0.65), 1.16, z + sg * 0.9], s: [0.165, 0.3, 0.165], edge: false });
        tube(K, [px + side * w * 0.4, h + 0.55, z + sg * 1.3], [px + side * w * 0.4, h + 1.35, z + sg * 0.08], 0.04, C.steelD);
    }
}
