function fermenter(K, x, z, r, h, col, open) {
    K.add(G.cyl, LM(col || C.molassesM), { p: [x, h / 2, z], s: [r, h, r] });
    if (!open) {
    K.add(G.cone, LM(C.roofT), { p: [x, h + r * 0.3, z], s: [r * 1.03, r * 0.6, r * 1.03] });
    K.add(G.cyl, LM(C.concreteD), { p: [x, 0.25, z], s: [r * 1.12, 0.5, r * 1.12] });
    for (let k = 0; k < 16; k++) { const a = k / 16 * 6.283; K.fine([[x + Math.cos(a) * 0.5, h + r * 0.57, z + Math.sin(a) * 0.5], [x + Math.cos(a) * r, h + 0.04, z + Math.sin(a) * r]]); }
    K.fine(ring(x, h + r * 0.3, z, r * 0.525, 20));
    K.add(G.cyl12, LM(C.steelD), { p: [x, h + r * 0.72, z], s: [0.42, r * 0.6, 0.42] });
    K.add(G.box, LM(C.silver), { p: [x, h + r * 0.98, z], s: [1.5, 0.5, 0.9] });
    flange(K, [x, h + r * 0.6, z], [0, 1, 0], 0.72); K.add(G.cyl12, LM(C.cBlue), { p: [x, h + r * 0.98 + 0.75, z], s: [0.4, 1.0, 0.4], edge: false });
    for (let k = 0; k < 10; k++) { const a = k / 10 * 6.283; K.fine([[x + Math.cos(a) * 0.41, h + r * 0.98 + 0.32, z + Math.sin(a) * 0.41], [x + Math.cos(a) * 0.41, h + r * 0.98 + 1.15, z + Math.sin(a) * 0.41]]); }
    spin(K, 'coupling', [x, h + r * 0.72, z], null, [0.72, 0.5, 0.72], 2.6); K.add(G.cyl12, LM(C.dark), { p: [x, h + r * 0.98 + 1.27, z], s: [0.42, 0.05, 0.42], edge: false }); spin(K, 'fan5', [x, h + r * 0.98 + 1.36, z], null, 0.4, 8);
    }
    if (open) openTop(K, x, z, r, h, col, 0xc9a06a, 0.7);
    for (let i = 1; i <= 3; i++) K.line(ring(x, h * i / 4, z, r * 1.002, 24));

    railRing(K, x, h + (open ? 1.5 : r * 0.08), z, r * 1.02, 1.0, 20);
    K.add(G.box, LM(C.steelD), { p: [x + r * 0.92, 1.5, z + r * 0.3], s: [1.5, 2.6, 1.3] });
    bx(K, C.silver, x + r * 0.92 + 0.77, 1.8, z + r * 0.3, 0.06, 1.3, 0.9); for (const t of [-0.25, 0, 0.25]) K.fine(ring(x + r * 0.92 + 0.1, 2.82, z + r * 0.3 + t, 0.1, 8));
    K.add(G.cyl12, LM(C.silver), { p: [x + r * 1.06, h * 0.5, z - r * 0.42], s: [0.26, h * 0.9, 0.26] });
    for (let y = 1.4; y < h * 0.95; y += 2.6) flange(K, [x + r * 1.06, y, z - r * 0.42], [0, 1, 0], 0.4);
    if (open) {
        const q = [[x + r * 1.06, h * 0.9, z - r * 0.42], [x + r * 1.06, h + 2.3, z - r * 0.42], [x + r * 0.78, h + 2.3, z - r * 0.32], [x + r * 0.78, h + 0.6, z - r * 0.32]];
        for (let k = 0; k < 3; k++) { tube(K, q[k], q[k + 1], 0.24, C.silver); if (k) K.add(G.sph, LM(C.silver), { p: q[k], s: [0.25, 0.25, 0.25], edge: false }); }
    } else {
    K.line([[x + r * 1.06, h * 0.95, z - r * 0.42], [x + r * 0.3, h + r * 0.36, z - r * 0.12]]);
    tube(K, [x + r * 1.06, h * 0.95, z - r * 0.42], [x + r * 0.3, h + r * 0.4, z - r * 0.12], 0.24, C.silver); K.add(G.sph, LM(C.silver), { p: [x + r * 1.06, h * 0.95, z - r * 0.42], s: [0.26, 0.26, 0.26], edge: false });
    }
    ladder(K, x, z, 0.5, h + 0.6, r * 1.02, 0.9);
    shellDetail(K, x, z, r, 0.5, h, { manway: 2.5, plate: 1.6, earth: 3.3 });
    for (let k = 0; k < 3; k++) { const p = [], y0 = h * (0.3 + k * 0.17); for (let i = 0; i <= 40; i++) { const a = 3.0 + i / 40 * 2.6; p.push([x + Math.cos(a) * r * 1.012, y0, z + Math.sin(a) * r * 1.012]); } K.fine(p); K.fine(p.map(q => [q[0], q[1] + 0.3, q[2]])); }
}
