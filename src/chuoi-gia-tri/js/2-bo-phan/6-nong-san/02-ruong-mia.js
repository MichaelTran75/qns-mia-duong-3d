function caneField(K, x0, x1, z0, z1, rowGap, step, seed, segs, lanes, xb, cau) {
    const R = rng(seed || 7), RD = rng(271);
    K.add(G.box, LM(C.soil), { p: [(x0 + x1) / 2, 0.09, (z0 + z1) / 2], s: [x1 - x0 + 6, 0.18, z1 - z0 + 6] });
    for (let z = z0; z <= z1 + 0.01; z += rowGap) for (const [xs, xe] of segs(z)) {
        K.add(G.box, LM(C.soilD), { p: [(xs + xe) / 2, 0.31, z], s: [xe - xs + 3, 0.44, 3.4], edge: false });
        const xo = xs === x0 ? x0 - 5 : xs - 1; K.line([[xs - 2, 0.19, z - rowGap / 2], [xe + 2, 0.19, z - rowGap / 2]]);
        K.line([[xo, 0.24, z - 1.8], [xe + 2, 0.24, z - 1.8]]);
        tube(K, [xo, 0.58, z - 0.9], [xe + 1, 0.58, z - 0.9], 0.055, C.dark);
        for (const o of [-0.24, 0.24]) K.fine([[xs - 1.5, 0.535, z + rowGap * o], [xe + 1.5, 0.535, z + rowGap * o]]);
        for (let x = xs; x <= xe + 0.01; x += step) {
            const ln = lanes.find(l => Math.abs(x - l) < step * 0.75);
            for (let k = 0; k < 3; k++) if (ln === undefined || k && Math.abs(x + k * step / 3 - ln) > 3) caneClump(K, x + (k + (R() - 0.5) * 0.5) * step / 3, z + (R() - 0.5) * 1.3, 0.9 + R() * 0.32, R() * 6.283);
            for (let i = 0; i < 2; i++) { const s = 0.12 + RD() * 0.22; K.add(G.rock, LM(RD() > 0.5 ? C.soil : C.soilD), { p: [x + RD() * step, (RD() > 0.5 ? 0.56 : 0.22) + s * 0.2, z + (RD() - 0.5) * rowGap * 0.9], r: [RD() * 3, RD() * 3, 0], s: [s * 1.3, s * 0.7, s], edge: false, lod: true }); }
            for (let i = 0; i < 5; i++) K.add(LEAF_TUFT, LM(RD() > 0.4 ? C.bagasse : C.stubble, { side: THREE.DoubleSide }), { p: [x + RD() * step, 0.56, z + (RD() - 0.5) * rowGap * 0.6], r: [0, RD() * 6.28, 0], s: [1.1 + RD(), 0.6, 0.5], edge: false, lod: true });
        }
        for (const l of lanes) if (l > xs && l < xe) for (const o of [-1.6, -1.1, 1.1, 1.6]) K.fine([[l + o, 0.55, z - rowGap / 2], [l + o, 0.55, z + rowGap / 2]]);
    }

    const zm = (z0 + z1) / 2, L = z1 - z0 + 8;
    K.add(G.cyl12, LM(C.steelD), { p: [x0 - 5, 0.5, zm], r: [Math.PI / 2, 0, 0], s: [0.3, L, 0.3] });
    for (let z = z0; z <= z1; z += rowGap * 2) { flange(K, [x0 - 5, 0.5, z], [0, 0, 1], 0.42); bx(K, C.cBlue, x0 - 5, 0.98, z - 0.9, 0.3, 0.4, 0.3); }
    K.add(G.box, LM(C.concreteD), { p: [x0 - 2, 0.2, z0 - 10], s: [10, 0.4, 7] });
    K.add(G.cyl12, LM(C.cBlue), { p: [x0 - 3, 1.2, z0 - 10], r: [0, 0, Math.PI / 2], s: [0.7, 2.8, 0.7] });
    for (let i = 0; i < 9; i++) { const p = []; for (let k = 0; k <= 10; k++) { const a = k / 10 * 6.283; p.push([x0 - 4.2 + i * 0.3, 1.2 + Math.sin(a) * 0.72, z0 - 10 + Math.cos(a) * 0.72]); } K.fine(p); }
    K.add(G.box, LM(C.steelD), { p: [x0, 0.9, z0 - 10], s: [2.2, 1.1, 1.6] });
    K.add(G.cyl12, LM(C.steel), { p: [x0 + 0.4, 1.3, z0 - 10], r: [Math.PI / 2, 0, 0], s: [0.95, 0.8, 0.95] }); valve(K, x0 - 5, 1.1, z0 - 7, 1);
    bx(K, C.silver, x0 + 2, 1.3, z0 - 12.2, 1.2, 1.8, 0.6); K.fine([[x0 + 1.6, 1.7, z0 - 11.88], [x0 + 2.4, 1.7, z0 - 11.88]]);
    K.line([[x0 - 5, 0.5, z0 - 4], [x0 - 5, 1.1, z0 - 10], [x0 - 4, 1.1, z0 - 10]]);
    tube(K, [x0 - 5, 0.5, z0 - 4], [x0 - 5, 1.1, z0 - 10], 0.26, C.steelD); tube(K, [x0 - 5, 1.1, z0 - 10], [x0 - 4, 1.1, z0 - 10], 0.26, C.steelD);

    const zc = z1 + 7, xm = (x0 + xb) / 2;
    K.add(G.box, LM(C.soilD), { p: [xm, 0.06, zc], s: [xb - x0 + 6, 0.12, 4.6], edge: false });
    K.add(G.box, LM(C.waterD), { p: [xm, 0.13, zc], s: [xb - x0 + 6, 0.06, 2.6], edge: false });
    for (const bank of [-1.8, 1.8]) {
        K.line([[x0 - 3, 0.22, zc + bank], [xb + 3, 0.22, zc + bank]]);
        bx(K, C.concrete, xm, 0.2, zc + bank * 0.85, xb - x0 + 6, 0.28, 0.45);
        for (let x = x0 - 3; x < xb + 3; x += 2.5) K.fine([[x, 0.35, zc + bank * 0.72], [x, 0.35, zc + bank * 0.98]]);
        for (let i = 0; i < 260; i++) { const s = 0.3 + RD() * 0.4, px = x0 - 3 + RD() * (xb - x0 + 6); for (let k = 0; k < 3; k++) K.add(LEAF_TUFT, LM(RD() > 0.5 ? C.leaf : C.leafD, { side: THREE.DoubleSide }), { p: [px, 0.14, zc + bank * (1.12 + RD() * 0.12)], r: [0, k * 2.1 + RD(), 0.9], s: [s, s, s], edge: false, lod: true }); }
    }
    for (let i = 0; i < 230; i++) { const px = x0 - 3 + RD() * (xb - x0 + 4), pz = zc + (RD() - 0.5) * 2.1, l = 0.6 + RD() * 1.8; K.fine([[px, 0.175, pz], [px + l * 0.3, 0.175, pz + 0.07], [px + l * 0.7, 0.175, pz - 0.06], [px + l, 0.175, pz]]); }
    for (const t of [0.02, 0.33, 0.645, 0.98]) {
        const gx = x0 + (xb - x0) * t;
        for (const s of [-1, 1]) bx(K, C.concreteD, gx, 0.75, zc + s * 1.45, 0.7, 1.5, 0.4, { edge: undefined });
        bx(K, C.steelD, gx, 0.65, zc, 0.14, 1.0, 2.5); bx(K, C.steelD, gx, 1.55, zc, 0.3, 0.16, 3.3);
        tube(K, [gx, 1.0, zc], [gx, 2.2, zc], 0.05, C.silver); K.add(G.torus, LM(C.cRed), { p: [gx, 2.2, zc], r: [Math.PI / 2, 0, 0], s: [0.42, 0.42, 0.9], edge: false });
    }

    bx(K, C.concrete, cau, 0.25, zc, 8.4, 0.18, 7.6, { edge: undefined }); for (const o of [-4, 4]) bx(K, C.concreteD, cau + o, 0.46, zc, 0.4, 0.5, 7.6); for (const o of [-1.9, 0, 1.9]) K.fine([[cau - 3.8, 0.35, zc + o], [cau + 3.8, 0.35, zc + o]]);
    K.add(G.box, LM(C.soilD), { p: [cau, 0.1, zc + 6.1], s: [9.4, 0.2, 5] });
}

function canePile(K, x, z, w, d, h) {
    const R = rng(Math.round(Math.abs(x * 3 + z * 5)) + 53), a = w / 2, b = d / 2, top = (u, v) => h * 1.15 * Math.sqrt(Math.max(0, 1 - u * u - v * v));
    K.add(G.dome, LM(C.caneStalkD), { p: [x, 0.16, z], s: [a * 0.9, h * 0.96, b * 0.88], edge: false });
    const n = Math.round(w * d * 0.95);
    for (let i = 0; i < n; i++) {
        const q = Math.sqrt(R()) * 0.94, t = R() * 6.283, u = Math.cos(t) * q, v = Math.sin(t) * q, L = Math.min(d * 0.46, 5.4 + R() * 3) * (1 - 0.25 * q);
        const slope = (top(u, Math.min(0.97, v + 0.12)) - top(u, Math.max(-0.97, v - 0.12))) / (0.24 * b), tilt = Math.max(-0.55, Math.min(0.55, slope));
        const yaw = (R() - 0.5) * 0.34, r = 0.17 + R() * 0.06, y = 0.3 + top(u, v) * (0.88 + R() * 0.14), px = x + u * a, pz = z + v * b * 0.86;
        const dir = [Math.sin(yaw) * Math.cos(tilt), Math.sin(tilt), Math.cos(yaw) * Math.cos(tilt)], e = s => [px + dir[0] * L * s, Math.max(0.3, y + dir[1] * L * s), pz + dir[2] * L * s];
        tube(K, e(-0.5), e(0.5), r, [C.caneStalk, C.caneStalkD, C.stubble, C.caneStalk, 0x9c9a5e][i % 5]);
        for (let k = 1; k < 6; k++) { const c = e(k / 6 - 0.5), p = []; for (let j = 0; j <= 4; j++) { const g = j / 4 * Math.PI; p.push([c[0] + Math.cos(g) * r * 1.03, c[1] + Math.sin(g) * r * 1.03, c[2]]); } K.fine(p); }
    }
    for (let i = 0; i < 40; i++) {
        const t = R() * 6.283, L = 1 + R() * 2.4; K.add(G.cyl5, LM(C.caneStalkD), { p: [x + Math.cos(t) * a * (0.98 + R() * 0.12), 0.3, z + Math.sin(t) * b * (0.95 + R() * 0.12)], r: [Math.PI / 2, 0, R() * 3], s: [0.14, L, 0.14], edge: false, lod: true });
    }
}
