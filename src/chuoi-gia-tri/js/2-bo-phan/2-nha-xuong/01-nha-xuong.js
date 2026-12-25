function hall(K, x, z, w, d, h, o) {
    o = o || {};
    K.add(G.box, rib(o.wall || C.offwhite, 0.7), { p: [x, h / 2, z], s: [w, h, d] });
    K.add(G.box, LM(C.roof), { p: [x, h + 0.3, z], s: [w + 0.9, 0.6, d + 0.9] });
    for (const side of [-1, 1]) {
        K.add(G.box, LM(C.concreteD), { p: [x, h + 0.86, z + side * (d / 2 + 0.32)], s: [w + 0.9, 0.52, 0.3] });
        K.add(G.box, LM(C.concreteD), { p: [x + side * (w / 2 + 0.32), h + 0.86, z], s: [0.3, 0.52, d + 0.9] });
    }
    for (let px = x - w / 2 + 2; px < x + w / 2 - 1; px += 2) K.fine([[px, h + 0.62, z - d / 2], [px, h + 0.62, z + d / 2]]);
    const n = o.sky == null ? 3 : o.sky;
    for (let i = 0; i < n; i++) {
        const pz = z - d / 2 + d * (i + 0.5) / n;
        K.add(G.box, LM(C.steelD), { p: [x, h + 0.86, pz], s: [w * 0.73, 0.52, d * 0.14] });
        K.add(G.box, LM(C.glass), { p: [x, h + 1.16, pz], s: [w * 0.7, 0.16, d * 0.12] });
        for (let mullion = 0; mullion <= 6; mullion++) K.add(G.box, LM(C.silver), { p: [x - w * 0.35 + w * 0.7 * mullion / 6, h + 1.27, pz], s: [0.12, 0.08, d * 0.13], edge: false });
        for (let m = 0; m <= 18; m++) { const px = x - w * 0.35 + w * 0.7 * m / 18; K.fine([[px, h + 1.25, pz - d * 0.06], [px, h + 1.25, pz + d * 0.06]]); }
        K.fine([[x - w * 0.35, h + 1.25, pz], [x + w * 0.35, h + 1.25, pz]]);
    }
    for (const sx of [-0.3, 0.05]) for (const sz of [-1, 1]) {
        K.fine(ring(x + w * (sx + 0.12), h + 0.63, z + sz * d * 0.45, 0.4, 12));
        if (n < 3) { tube(K, [x + w * sx, h + 0.6, z], [x + w * sx, h + 1.3, z], 0.4, C.steel); K.add(G.sph, LM(C.silver), { p: [x + w * sx, h + 1.7, z], s: [0.68, 0.52, 0.68], edge: false }); for (let k = 0; k < 10; k++) { const a = k / 10 * 6.283; K.fine([[x + w * sx + Math.cos(a) * 0.2, h + 2.2, z + Math.sin(a) * 0.2], [x + w * sx + Math.cos(a) * 0.69, h + 1.7, z + Math.sin(a) * 0.69], [x + w * sx + Math.cos(a) * 0.4, h + 1.3, z + Math.sin(a) * 0.4]]); } }
    }
    if (o.win !== false) for (let i = 0; i < 6; i++) {
        const px = x - w / 2 + w * (i + 0.5) / 6, zf = z + d / 2;
        K.add(G.box, LM(C.steelD), { p: [px, h * 0.65, zf + 0.07], s: [w * 0.11, h * 0.26, 0.18] });
        K.add(G.box, LM(C.glass), { p: [px, h * 0.65, zf + 0.18], s: [w * 0.1, h * 0.24, 0.08] });
        K.line([[px, h * 0.53, zf + 0.23], [px, h * 0.77, zf + 0.23]]);
        for (const t of [0.59, 0.65, 0.71]) K.fine([[px - w * 0.05, h * t, zf + 0.23], [px + w * 0.05, h * t, zf + 0.23]]);
        K.fine([[px - w * 0.04, h * 0.6, zf + 0.235], [px - w * 0.012, h * 0.7, zf + 0.235]]);
        K.add(G.box, LM(C.concreteD), { p: [px, h * 0.51, zf + 0.23], s: [w * 0.12, 0.2, 0.5] });
        bx(K, C.roofD, px, h * 0.795, zf + 0.42, w * 0.125, 0.12, 0.8);
    }
    railing(K, [[x - w / 2 - 0.4, h + 0.6, z - d / 2 - 0.4], [x + w / 2 + 0.4, h + 0.6, z - d / 2 - 0.4],
    [x + w / 2 + 0.4, h + 0.6, z + d / 2 + 0.4], [x - w / 2 - 0.4, h + 0.6, z + d / 2 + 0.4], [x - w / 2 - 0.4, h + 0.6, z - d / 2 - 0.4]], 1.0, 4);
    roofKit(K, x, z, w, d, h + 0.6, n); if (o.stair !== false) zigStair(K, x + w * (o.stair || 0.26), z - d / 2, h + 0.4);
    roofPlant(K, x, z, w, d, h + 0.6, Math.round(Math.abs(x) + Math.abs(z)) + 3);
    wallRibs(K, x, z, w, d, h);
    K.add(G.box, LM(C.concreteD), { p: [x, 0.55, z], s: [w + 0.5, 1.1, d + 0.5] });
    if (o.door !== false) rollDoor(K, x - w * 0.26, z + d / 2 + 0.28, Math.min(w * 0.24, 8), Math.min(h * 0.42, 5.5));
    downpipes(K, x, z, w, d, h);
    const lx = x - w / 2 - 0.45;
    for (const railZ of [-0.52, 0.52]) rod(K, [lx, 0.4, z + railZ], [lx, h + 1.4, z + railZ], 0.07, C.steelD);
    for (let rungHeight = 0.7; rungHeight <= h + 0.5; rungHeight += 0.75) K.line([[lx, rungHeight, z - 0.52], [lx, rungHeight, z + 0.52]]);
    for (let y = 3; y < h + 1.4; y += 1.3) { const p = []; for (let i = 0; i <= 8; i++) { const u = i / 8 * Math.PI; p.push([lx - Math.sin(u) * 0.95, y, z + Math.cos(u) * 0.6]); } K.fine(p); }
    for (const u of [0.25, 0.5, 0.75]) K.fine([[lx - Math.sin(u * Math.PI) * 0.95, 3, z + Math.cos(u * Math.PI) * 0.6], [lx - Math.sin(u * Math.PI) * 0.95, h + 1.4, z + Math.cos(u * Math.PI) * 0.6]]);
}
