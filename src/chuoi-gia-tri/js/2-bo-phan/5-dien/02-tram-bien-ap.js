function substation(K, x, z, w, d) {
    K.add(G.box, LM(C.concrete), { p: [x, 0.11, z], s: [w, 0.22, d] });
    const RD = rng(411), phase = [-d * 0.2, 0, d * 0.2];
    for (const dx of [-w * 0.26, w * 0.06]) {
        const cx = x + dx;
        bx(K, C.concrete, cx, 0.35, z, 8.4, 0.5, 8.6, { edge: undefined });
        K.add(G.box, LM(C.steel), { p: [cx, 2.8, z], s: [6.4, 4.2, 4.0] });
        K.add(G.box, LM(C.silver), { p: [cx, 5.0, z], s: [6.8, 0.36, 4.4] });
        for (let i = 0; i < 7; i++) K.fine([[cx - 2.8 + i * 0.93, 0.8, z + 2.01], [cx - 2.8 + i * 0.93, 4.8, z + 2.01]]);
        for (const s of [-1, 1]) for (const u of [-1.6, 1.6]) {
            for (let k = 0; k < 8; k++) bx(K, C.steel, cx + u - 1.05 + k * 0.3, 2.9, z + s * 2.75, 0.1, 3.2, 1.2);
            for (const yy of [1.35, 4.45]) tube(K, [cx + u - 1.2, yy, z + s * 2.75], [cx + u + 1.2, yy, z + s * 2.75], 0.13, C.steelD);
            for (const yy of [1.35, 4.45]) tube(K, [cx + u, yy, z + s * 1.9], [cx + u, yy, z + s * 2.75], 0.13, C.steelD);
        }
        K.add(G.cyl12, LM(C.silver), { p: [cx - 0.6, 6.7, z + 1.35], r: [0, 0, Math.PI / 2], s: [0.62, 4.6, 0.62] });
        for (const u of [-2, 0.8]) bx(K, C.steelD, cx + u, 5.6, z + 1.35, 0.3, 1.0, 0.7);
        for (const s of [-1, 1]) for (const u of [-1.6, 1.6]) for (const dy of [2.2, 3.7]) { K.add(G.cyl12, LM(C.dark), { p: [cx + u, dy, z + s * 3.42], r: [Math.PI / 2, 0, 0], s: [0.66, 0.14, 0.66], edge: 'fine' }); spin(K, 'fan5', [cx + u, dy, z + s * 3.56], [0, 0, s], 0.6, 7 + u * 0.4); }
        phase.forEach((_, i) => insulator(K, cx - 1.9 + i * 1.9, 5.2, 7.6, z - 0.9, 0.36, C.brick));
        for (let i = 0; i < 3; i++) insulator(K, cx + 1.4 + i * 0.6, 5.2, 6.1, z + 1.3, 0.18);
        bx(K, C.offwhite, cx + 3.35, 2.6, z - 0.8, 0.4, 2.2, 1.5); K.fine([[cx + 3.56, 3.3, z - 1.3], [cx + 3.56, 3.3, z - 0.3]]); bx(K, C.cYel, cx + 3.57, 2.7, z - 0.8, 0.04, 0.5, 0.5);
        phase.forEach((q, i) => K.line([[cx - 1.9 + i * 1.9, 7.6, z - 0.9], [cx - 1.9 + i * 1.9, 8.3, z + q]]));
        for (let i = 0; i < 60; i++) { const s = 0.12 + RD() * 0.12, e = RD() > 0.5; K.add(G.rock, LM(RD() > 0.5 ? C.steel : C.concreteD), { p: [cx + (RD() - 0.5) * 8, 0.62, z + (e ? 1 : -1) * (3.5 + RD() * 0.7)], r: [RD() * 3, 0, RD() * 3], s: [s, s * 0.7, s], edge: false, lod: true }); }
    }
    for (let i = 0; i < 4; i++) {
        const px = x - w * 0.4 + i * (w * 0.26);
        for (const dz of [-d * 0.34, d * 0.34]) {
            K.add(G.box, LM(C.steelD), { p: [px, 4.4, z + dz], s: [0.3, 8.8, 0.3] }); bx(K, C.concreteD, px, 0.35, z + dz, 1.1, 0.5, 1.1);
            tube(K, [px, 7.2, z + dz], [px, 8.7, z + dz * 0.8], 0.06, C.steelD);
        }
        K.add(G.box, LM(C.steelD), { p: [px, 8.7, z], s: [0.3, 0.3, d * 0.72] }); K.add(G.box, LM(C.steelD), { p: [px, 9.4, z], s: [0.14, 0.14, d * 0.72], edge: 'fine' });
        for (let k = 0; k < 14; k++) { const a = z - d * 0.36 + d * 0.72 * k / 14, b = a + d * 0.72 / 14; K.fine([[px, k % 2 ? 9.4 : 8.8, a], [px, k % 2 ? 8.8 : 9.4, b]]); }
        for (const q of phase) insulator(K, px, 8.3, 8.6, z + q, 0.2);
    }
    for (const q of phase) K.line([[x - w * 0.4, 8.3, z + q], [x + w * 0.38, 8.3, z + q]]);
    for (const dz of [-d * 0.34, d * 0.34]) K.line([[x - w * 0.4, 8.7, z + dz], [x + w * 0.38, 8.7, z + dz]]);
    for (const q of phase) {
        const cx = x + w * 0.27; bx(K, C.steelD, cx, 1.0, z + q, 0.9, 1.6, 0.7); insulator(K, cx, 1.8, 4.2, z + q, 0.34, C.brick); insulator(K, cx, 4.5, 6.4, z + q, 0.26, C.brick);
        K.line([[cx, 6.4, z + q], [cx, 8.3, z + q]]); bx(K, C.steel, cx, 4.35, z + q, 0.7, 0.3, 0.7);
    }
    bx(K, C.offwhite, x + w * 0.41, 1.7, z - d * 0.2, 3.2, 3.0, 4.4, { edge: undefined }); bx(K, C.roofD, x + w * 0.41, 3.3, z - d * 0.2, 3.8, 0.24, 5.0); bx(K, C.steelD, x + w * 0.41 - 1.62, 1.3, z - d * 0.2, 0.08, 2.2, 1.1);

    const fx0 = x - w / 2 + 1, fx1 = x + w / 2 - 1, fz0 = z - d / 2 + 1, fz1 = z + d / 2 - 2, fh = 3.0;
    const corners = [[fx0, 0, fz0], [fx1, 0, fz0], [fx1, 0, fz1], [fx0, 0, fz1], [fx0, 0, fz0]];
    K.line(corners.map(q => [q[0], fh, q[2]])); K.fine(corners.map(q => [q[0], 0.35, q[2]]));
    for (let i = 0; i < corners.length - 1; i++) {
        const [ax, , az] = corners[i], [bx2, , bz] = corners[i + 1], L = Math.hypot(bx2 - ax, bz - az), n = Math.max(2, Math.round(L / 3.4)), P = (t, y) => [ax + (bx2 - ax) * t, y, az + (bz - az) * t];
        for (let k = 0; k <= n; k++) { K.line([P(k / n, 0), P(k / n, fh + 0.4)]); if (k < n) bx(K, C.concrete, ...P(k / n, 0.2), 0.4, 0.3, 0.4, { edge: false }); }
        const m = Math.round(L / 0.85), u = 2.65 / L; for (let k = 0; k < m; k++) { const t = k / m; if (t + u <= 1) { K.fine([P(t, 0.35), P(t + u, fh)]); K.fine([P(t + u, 0.35), P(t, fh)]); } }
        K.fine([P(0, fh + 0.4), P(1, fh + 0.4)]);
        bx(K, C.cYel, ...P(0.5, 1.9), 0.9, 0.7, 0.9, { s: Math.abs(bz - az) < 0.1 ? [0.9, 0.7, 0.06] : [0.06, 0.7, 0.9] });
    }
}
