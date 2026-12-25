function coolCells(K, x, z, n, s, hh, vo) {
    const W = n * s, h = hh || 5.6, x0 = x - W / 2;
    bx(K, C.concreteD, x, 0.6, z, W + 1, 1.2, s + 1, { edge: undefined }); K.add(G.box, LM(C.water), { p: [x, 1.16, z], s: [W + 0.4, 0.12, s + 0.4], edge: false });
    K.add(G.box, vo ? LM(vo) : rib(C.offwhite, 0.5), { p: [x, h * 0.72, z], s: [W, h * 0.56, s] }); bx(K, C.steelD, x, h * 0.31, z, W - 0.4, h * 0.27, s - 0.6, { edge: false });
    for (let i = 0; i <= n * 2; i++) for (const d of [-1, 1]) bx(K, C.concrete, x0 + W * i / (n * 2), h * 0.32, z + d * (s / 2 - 0.12), 0.24, h * 0.32, 0.24);
    for (let k = 0; k < 6; k++) for (const d of [-1, 1]) { bx(K, C.silver, x, 1.35 + k * 0.22, z + d * (s / 2 - 0.02), W, 0.05, 0.3, { r: [d * 0.6, 0, 0] }); bx(K, C.silver, x + d * (W / 2 - 0.02), 1.35 + k * 0.22, z, 0.3, 0.05, s, { r: [0, 0, -d * 0.6] }); }
    bx(K, vo || C.roof, x, h + 0.08, z, W + 0.3, 0.2, s + 0.3, { edge: undefined });
    for (let i = 0; i < n; i++) {
        const cx = x0 + s * (i + 0.5), r = s * 0.38;
        K.add(new THREE.LatheGeometry([[1.16, 0], [1.05, 0.35], [1.02, 0.75], [1.08, 1.25], [1.14, 1.5]].map(q => new THREE.Vector2(q[0] * r, q[1])), 48), LM(vo || C.offwhite, { side: THREE.DoubleSide }), { p: [cx, h + 0.18, z], edge: false });
        K.line(ring(cx, h + 1.68, z, r * 1.14, 36)); K.line(ring(cx, h + 0.19, z, r * 1.16, 36)); K.fine(ring(cx, h + 0.93, z, r * 1.025, 36)); for (let k = 0; k < 16; k++) { const a = k / 16 * 6.283; K.fine([[cx + Math.cos(a) * r * 1.17, h + 0.2, z + Math.sin(a) * r * 1.17], [cx + Math.cos(a) * r * 1.15, h + 1.66, z + Math.sin(a) * r * 1.15]]); }
        K.add(G.cyl, LM(C.dark), { p: [cx, h + 0.22, z], s: [r * 1.1, 0.06, r * 1.1], edge: false }); bx(K, C.steelD, cx, h + 0.5, z, r * 2.1, 0.16, 0.3); spin(K, 'fanBig', [cx, h + 0.95, z], null, [r, 1.6, r], (i % 2 ? 4.1 : 3.6));
        tube(K, [cx + r * 1.2, h + 0.75, z], [cx + s * 0.47, h + 0.75, z], 0.09, C.silver); bx(K, C.cBlue, cx + s * 0.43, h + 0.62, z, 0.8, 0.6, 0.6);
        bx(K, C.steelD, cx - s * 0.2, h * 0.72, z + s / 2 + 0.05, 1.0, 1.9, 0.08); K.fine([[cx + s * 0.05, h * 0.5, z + s / 2 + 0.03], [cx + s * 0.4, h * 0.94, z + s / 2 + 0.03]]);
    }
    railing(K, [[x0, h + 0.18, z - s / 2], [x0 + W, h + 0.18, z - s / 2], [x0 + W, h + 0.18, z + s / 2], [x0, h + 0.18, z + s / 2], [x0, h + 0.18, z - s / 2]], 1, 4);
    tube(K, [x0 - 0.9, 0.7, z - s * 0.28], [x0 - 0.9, h * 0.86, z - s * 0.28], 0.3, C.cBlue); tube(K, [x0 - 0.9, h * 0.86, z - s * 0.28], [x0 + 0.1, h * 0.86, z - s * 0.28], 0.3, C.cBlue); K.add(G.sph, LM(C.cBlue), { p: [x0 - 0.9, h * 0.86, z - s * 0.28], s: [0.31, 0.31, 0.31], edge: false }); flange(K, [x0 - 0.9, 2.2, z - s * 0.28], [0, 1, 0], 0.44); pump(K, x0 - 2.6, z + s * 0.12, Math.PI / 2);
    ladder(K, x0 + W, z + s * 0.25, 0.4, h + 1.1, 0.15, 0);
}

function openTop(K, x, z, r, h, liquid, foam, sp) {
    K.add(new THREE.CylinderGeometry(r, r, 1.5, ROUND, 1, true), LM(C.offwhite, { side: THREE.DoubleSide }), { p: [x, h + 0.75, z], edge: false });
    K.add(new THREE.RingGeometry(r * 0.96, r * 1.05, ROUND), LM(C.steelD, { side: THREE.DoubleSide }), { p: [x, h + 1.5, z], r: [-Math.PI / 2, 0, 0], edge: false }); K.line(ring(x, h + 1.51, z, r * 1.05, 24)); K.line(ring(x, h + 1.51, z, r * 0.96, 24));
    K.add(G.cyl, LM(liquid), { p: [x, h + 0.5, z], s: [r * 0.985, 0.2, r * 0.985], edge: false });
    const R = rng(Math.round(Math.abs(x + z)) + 5); for (let i = 0; i < 90; i++) { const a = R() * 6.283, q = Math.sqrt(R()) * r * 0.9, s = 0.07 + R() * 0.17; K.add(G.dome, LM(i % 3 ? foam : C.foam), { p: [x + Math.cos(a) * q, h + 0.6, z + Math.sin(a) * q], s: [s, s * 0.35, s], edge: false, lod: s < 0.15 }); }
    for (const t of [0.35, 0.62, 0.86]) K.fine(ring(x, h + 0.615, z, r * t, 24));
    spin(K, 'rake', [x, h + 0.62, z], null, [r * 0.94, 2.2, r * 0.94], sp);
    for (const s of [-1, 1]) { bx(K, C.steelD, x, h + 1.62, z + s * 0.55, r * 2.16, 0.22, 0.12); railing(K, [[x - r * 1.05, h + 1.75, z + s * 0.6], [x + r * 1.05, h + 1.75, z + s * 0.6]], 0.95, 2); }
    for (let k = 0; k < r * 3.4; k++) K.fine([[x - r + k * 0.6, h + 1.75, z - 0.5], [x - r + k * 0.6, h + 1.75, z + 0.5]]);
    bx(K, C.steel, x, h + 1.68, z, r * 2.1, 0.06, 1.0, { edge: false }); bx(K, C.silver, x, h + 2.05, z, 1.2, 0.7, 0.9); tube(K, [x, h + 2.4, z], [x, h + 3.5, z], 0.36, C.cBlue); K.add(G.cyl12, LM(C.steelD), { p: [x, h + 3.55, z], s: [0.4, 0.1, 0.4], edge: false }); spin(K, 'fan5', [x, h + 3.66, z], null, 0.34, 8, { lod: true });
}
