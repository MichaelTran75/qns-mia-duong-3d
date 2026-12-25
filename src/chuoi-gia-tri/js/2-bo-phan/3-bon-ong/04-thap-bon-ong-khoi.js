function column(K, x, z, r, h, col) {
    K.add(G.cyl, LM(col || C.white), { p: [x, h / 2, z], s: [r, h, r] });
    K.add(G.dome, LM(col || C.white), { p: [x, h, z], s: [r, r * 0.85, r] });
    K.add(G.cyl, LM(C.concreteD), { p: [x, 0.3, z], s: [r * 1.25, 0.6, r * 1.25] });
    const nb = Math.max(2, Math.round(h / 5));
    for (let i = 1; i <= nb; i++) { const y = h * i / (nb + 1); K.add(G.torus, LM(C.silver), { p: [x, y, z], r: [Math.PI / 2, 0, 0], s: [r * 1.06, r * 1.06, 1] }); }

    for (const t of [0.42, 0.76]) {
        const y = h * t;
        K.add(G.cyl, LM(C.steelD), { p: [x, y, z], s: [r * 1.55, 0.22, r * 1.55], edge: false });
        railRing(K, x, y + 0.11, z, r * 1.53, 1.0, 18);
        for (let k = 0; k < 28; k++) { const a = k / 28 * 6.283; K.fine([[x + Math.cos(a) * r, y + 0.13, z + Math.sin(a) * r], [x + Math.cos(a) * r * 1.55, y + 0.13, z + Math.sin(a) * r * 1.55]]); }
        for (let k = 0; k < 6; k++) { const a = k / 6 * 6.283; tube(K, [x + Math.cos(a) * r, y - r * 0.55, z + Math.sin(a) * r], [x + Math.cos(a) * r * 1.48, y - 0.1, z + Math.sin(a) * r * 1.48], 0.06, C.steelD); }
    }
    for (const [t, a] of [[0.3, 0.4], [0.6, 3.5], [0.86, 2.0]]) {
        const y = h * t, nx = Math.cos(a), nz = Math.sin(a);
        K.add(G.cyl12, LM(C.silver), { p: [x + nx * r * 1.2, y, z + nz * r * 1.2], r: [0, -a, Math.PI / 2], s: [0.26, r * 0.9, 0.26] });
        flange(K, [x + nx * r * 1.65, y, z + nz * r * 1.65], [nx, 0, nz], 0.42);
    }
    ladder(K, x, z, 0.6, h + r * 0.7, r * 1.03, 0.9);
    shellDetail(K, x, z, r, 0.6, h, { manway: 5.2, manwayYs: [1.5, h * 0.5, h * 0.84], plate: 4.3, earth: 3.6 });

    const a = 2.7, px = x + Math.cos(a) * (r + 0.55), pz = z + Math.sin(a) * (r + 0.55), yt = h + r * 0.85;
    tube(K, [x, yt - 0.15, z], [x, yt + 0.7, z], 0.24, C.silver); tube(K, [x, yt + 0.7, z], [px, yt + 0.7, pz], 0.24, C.silver); tube(K, [px, yt + 0.7, pz], [px, 1.2, pz], 0.24, C.silver);
    for (const q of [[x, yt + 0.7, z], [px, yt + 0.7, pz]]) K.add(G.sph, LM(C.silver), { p: q, s: [0.25, 0.25, 0.25], edge: false });
    for (let y = 2.4; y < h; y += 3.1) { flange(K, [px, y, pz], [0, 1, 0], 0.36, C.steelD); tube(K, [px, y, pz], [x + Math.cos(a) * r, y, z + Math.sin(a) * r], 0.06, C.steelD); }
    for (let k = 0; k < 12; k++) { const b = k / 12 * 6.283; bx(K, C.steelD, x + Math.cos(b) * r * 1.15, 0.7, z + Math.sin(b) * r * 1.15, 0.14, 0.22, 0.14, { edge: false, lod: true }); }
}

function hTank(K, x, z, L, r, ry, col) {
    const yc = r + 1.1, c = Math.cos(ry), s = Math.sin(ry), at = (t, a, R) => [x + c * t + s * Math.cos(a) * R, yc + Math.sin(a) * R, z - s * t + c * Math.cos(a) * R];
    K.add(G.cyl, LM(col || C.white), { p: [x, yc, z], r: [0, ry, Math.PI / 2], s: [r, L, r] });
    for (const t of [-1, 1]) K.add(G.dome, LM(col || C.white), { p: [x + c * L / 2 * t, yc, z - s * L / 2 * t], r: [0, ry, -Math.PI / 2 * t], s: [r, r * 0.42, r] });
    for (const t of [-0.62, 0.62]) {
        K.add(G.box, LM(C.concreteD), { p: [x + c * L * t / 2, 0.55, z - s * L * t / 2], s: [1.5, 1.1, r * 2.1], r: [0, ry, 0] });
        bx(K, C.steelD, x + c * L * t / 2, 1.25, z - s * L * t / 2, 0.9, 0.7, r * 1.5, { r: [0, ry, 0] });
    }
    const hoop = (t, m) => { const p = []; for (let i = 0; i <= ROUND; i++) p.push(at(t, i / ROUND * 6.283, r * 1.002)); K[m](p); };
    for (const t of [-0.3, 0.3]) hoop(L * t, 'line');
    for (const t of [-0.499, -0.4, -0.2, -0.1, 0, 0.1, 0.2, 0.4, 0.499]) hoop(L * t, 'fine');
    for (let i = 0; i < 6; i++) K.fine([at(L * (i / 6 - 0.5), 0.5 + (i % 2) * 2.1, r * 1.002), at(L * ((i + 1) / 6 - 0.5), 0.5 + (i % 2) * 2.1, r * 1.002)]);

    const top = t => at(L * t, Math.PI / 2, r), m = top(-0.18), v = top(0.2);
    tube(K, [m[0], m[1] - 0.1, m[2]], [m[0], m[1] + 0.5, m[2]], 0.55, C.steel); flange(K, [m[0], m[1] + 0.52, m[2]], [0, 1, 0], 0.72, C.steelD);
    for (const d of [0, 0.7]) { const q = [v[0] + c * d, v[1], v[2] - s * d]; tube(K, [q[0], q[1] - 0.1, q[2]], [q[0], q[1] + 0.8, q[2]], 0.13, C.cRed); K.add(G.cone8, LM(C.silver), { p: [q[0], q[1] + 0.95, q[2]], s: [0.24, 0.3, 0.24], edge: false }); }
    const g0 = at(L * 0.44, 0.9, r + 0.12), g1 = at(L * 0.44, -0.9, r + 0.12); tube(K, g0, g1, 0.07, C.cBlue);
    const f = at(0, -Math.PI / 2, r); tube(K, [f[0], f[1] + 0.1, f[2]], [f[0], 0.5, f[2]], 0.2, C.steelD); valve(K, f[0], 0.75, f[2], 0.7);
    bx(K, C.offwhite, ...at(L * 0.02, 0.12, r + 0.08), 1.5, 0.7, 0.06, { r: [0, ry, 0] });
}

function stack(K, x, z, h, r, bandCol, shell) {
    r = r || 1.5;
    const rAt = y => r + (r * 0.72 - r) * (y / h);
    K.add(new THREE.CylinderGeometry(r * 0.72, r, 1, ROUND, 1, true), LM(shell || C.offwhite, { side: THREE.DoubleSide }), { p: [x, h / 2, z], s: [1, h, 1], edge: false });
    K.add(new THREE.RingGeometry(r * 0.72 * 0.76, r * 0.72, ROUND), LM(C.concreteD, { side: THREE.DoubleSide }), { p: [x, h, z], r: [-Math.PI / 2, 0, 0], edge: false });
    K.add(new THREE.CircleGeometry(r * 0.72 * 0.9, ROUND), LM(C.dark), { p: [x, h - 0.6, z], r: [-Math.PI / 2, 0, 0], edge: false });
    if (bandCol !== null) for (let i = 0; i < 3; i++) { const y = h * (0.55 + i * 0.14); K.add(G.cyl, LM(bandCol || C.brick), { p: [x, y, z], s: [rAt(y) * 1.02, h * 0.05, rAt(y) * 1.02] }); }
    K.add(G.cyl, LM(C.concreteD), { p: [x, 0.4, z], s: [r * 1.5, 0.8, r * 1.5] });

    K.add(G.cyl12, LM(C.steelD), { p: [x - r * 2.0, 2.0, z], r: [0, 0, Math.PI / 2], s: [r * 0.55, r * 2.4, r * 0.55] });
    for (const t of [-1.1, -2.0, -2.9]) flange(K, [x + r * t, 2.0, z], [1, 0, 0], r * 0.66);
    const py = h * 0.62, pr = r + (r * 0.72 - r) * 0.62;
    K.add(G.cyl, LM(C.steelD), { p: [x, py, z], s: [pr * 1.75, 0.2, pr * 1.75], edge: false });
    railRing(K, x, py + 0.1, z, pr * 1.72, 1.0, 18);
    for (let k = 0; k < 6; k++) { const a = k / 6 * 6.283; tube(K, [x + Math.cos(a) * pr, py - 0.9, z + Math.sin(a) * pr], [x + Math.cos(a) * pr * 1.65, py - 0.1, z + Math.sin(a) * pr * 1.65], 0.05, C.steelD); }
    ladder(K, x, z, 0.8, h - 0.5, r * 1.05, 1.9);
    for (let y = 2; y < h - 0.5; y += 1.9) K.fine(ring(x, y, z, rAt(y) * 1.003, 20));
    K.line(ring(x, h - 0.15, z, r * 0.723, 20)); K.line(ring(x, h + 0.02, z, r * 0.72, 20)); K.line(ring(x, h + 0.02, z, r * 0.72 * 0.76, 20));
    for (let k = 0; k < 3; k++) { const a = k * 2.094 + 0.5, q = r * 0.7; tube(K, [x + Math.cos(a) * q, h - 0.3, z + Math.sin(a) * q], [x + Math.cos(a) * q, h + 1.5, z + Math.sin(a) * q], 0.04, C.steelD); }
    for (const t of [0.62, 0.97]) for (const a of [0.2, 3.3]) { const R = t < 0.9 ? pr * 1.72 : r * 0.78, y = h * t + (t < 0.9 ? 1.2 : 0); bx(K, C.steelD, x + Math.cos(a) * R, y, z + Math.sin(a) * R, 0.26, 0.2, 0.26, { edge: 'fine' }); beacon(K, x + Math.cos(a) * R, y + 0.24, z + Math.sin(a) * R, 0.2); }
}
