function yellowRail(K, pts, h) {
    h = h || 1.15;
    for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i], b = pts[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), n = Math.max(1, Math.round(L / 2));
        for (const y of [h, h * 0.55]) tube(K, [a[0], a[1] + y, a[2]], [b[0], b[1] + y, b[2]], 0.065, C.cYel);
        for (let k = 0; k <= n; k++) { const t = k / n, x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t, z = a[2] + (b[2] - a[2]) * t; tube(K, [x, y, z], [x, y + h, z], 0.065, C.cYel); }
    }
}

function lattice(K, a, b, w, d, r) {
    const A = new THREE.Vector3(...a), D = new THREE.Vector3(...b).sub(A), L = D.length(), n = Math.max(2, Math.round(L / Math.max(w, d) / 1.15)); D.normalize();
    const up = Math.abs(D.y) > 0.9, U = up ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0), V = new THREE.Vector3().crossVectors(D, U), P = (t, i, j) => A.clone().addScaledVector(D, t * L).addScaledVector(U, i * w / 2).addScaledVector(V, j * d / 2).toArray();
    for (const i of [-1, 1]) for (const j of [-1, 1]) tube(K, P(0, i, j), P(1, i, j), r || 0.13, C.steel, { edge: 'fine' });
    for (let k = 0; k < n; k++) { const t = k / n, e = (k + 1) / n, s = k % 2 ? 1 : -1; for (const j of [-1, 1]) { tube(K, P(t, -s, j), P(e, s, j), 0.07, C.steelD); tube(K, P(e, -1, j), P(e, 1, j), 0.06, C.steelD); } for (const i of [-1, 1]) tube(K, P(t, i, -s), P(e, i, s), 0.06, C.steelD); }
}

function worker(K, x, y, z, ry, col) {
    const c = Math.cos(ry), s = Math.sin(ry), P = (u, h, v) => [x + c * u + s * v, y + h, z - s * u + c * v];
    for (const e of [-1, 1]) { tube(K, P(0, 0.05, e * 0.13), P(0, 0.86, e * 0.1), 0.1, C.cBlue); tube(K, P(0, 1.42, e * 0.24), P(0.2, 0.95, e * 0.3), 0.065, col || C.cBlue); K.add(G.box, LM(C.dark), { p: P(0.06, 0.05, e * 0.13), r: [0, ry, 0], s: [0.3, 0.1, 0.13], edge: false }); }
    K.add(G.cyl12, LM(col || C.cBlue), { p: P(0, 1.15, 0), s: [0.19, 0.66, 0.22], edge: 'fine' }); K.add(G.sph, LM(0xc99a74), { p: P(0, 1.66, 0), s: [0.13, 0.16, 0.13], edge: false });
    K.add(G.dome, LM(C.sugar), { p: P(0, 1.7, 0), s: [0.18, 0.16, 0.18], edge: 'fine' }); K.add(G.cyl12, LM(C.sugar), { p: P(0.03, 1.71, 0), s: [0.21, 0.025, 0.2], edge: false });
}

function controlHut(K, x, z) {
    const fy = 3.5, W = 3.4, D = 3.0, TEAL = 0x3f7470;
    for (const a of [-1, 1]) for (const b of [-1, 1]) { tube(K, [x + a * 1.5, 0.16, z + b * 1.3], [x + a * 1.5, fy, z + b * 1.3], 0.13, TEAL); bx(K, C.concreteD, x + a * 1.5, 0.28, z + b * 1.3, 0.7, 0.26, 0.7); }
    for (const b of [-1, 1]) { tube(K, [x - 1.5, 0.5, z + b * 1.3], [x + 1.5, fy - 0.3, z + b * 1.3], 0.06, TEAL); tube(K, [x + 1.5, 0.5, z + b * 1.3], [x - 1.5, fy - 0.3, z + b * 1.3], 0.06, TEAL); }
    bx(K, C.steelD, x, fy, z, W + 2.2, 0.18, D + 2.0, { edge: undefined });
    K.add(G.box, LM(TEAL), { p: [x, fy + 0.7, z], s: [W, 1.2, D] }); K.add(G.box, LM(C.glass), { p: [x, fy + 1.8, z], s: [W - 0.1, 1.05, D - 0.1] }); K.add(G.box, LM(TEAL), { p: [x, fy + 2.45, z], s: [W, 0.28, D] });
    for (const a of [-1, 0, 1]) for (const b of [-1, 1]) bx(K, TEAL, x + a * (W / 2 - 0.06), fy + 1.8, z + b * (D / 2 - 0.03), 0.12, 1.1, 0.1); for (const a of [-1, 1]) bx(K, TEAL, x + a * (W / 2 - 0.03), fy + 1.8, z, 0.1, 1.1, 0.12);
    K.add(G.box, LM(C.roofD), { p: [x, fy + 2.7, z], s: [W + 1.3, 0.2, D + 1.3] }); bx(K, C.silver, x - 0.7, fy + 3.05, z, 1.0, 0.5, 0.8);
    const e = W / 2 + 1.05, f = D / 2 + 0.95; yellowRail(K, [[x - e, fy + 0.09, z + f], [x + e, fy + 0.09, z + f], [x + e, fy + 0.09, z - f], [x - e, fy + 0.09, z - f]], 1.05);
    const n = 11; for (let i = 0; i < n; i++) { const t = (i + 0.5) / n; bx(K, C.steel, x - e - 3.9 * (1 - t), 0.16 + (fy - 0.1) * (i + 1) / n, z, 0.36, 0.06, 1.1); } for (const b of [-0.6, 0.6]) { tube(K, [x - e - 4, 0.2, z + b], [x - e, fy, z + b], 0.08, C.steelD); yellowRail(K, [[x - e - 4, 0.2, z + b], [x - e, fy, z + b]], 1.0); }
}
Object.assign(TPL_FN, {

    leveller: k => { k.add(G.cyl12, LM(C.steelD), { s: [0.42, 1, 0.42], edge: false }); for (let j = 0; j < 11; j++) for (let i = 0; i < 4; i++) { const a = i / 4 * 6.28319 + j * 0.5; k.add(G.box, LM(j % 2 ? C.cYel : C.steel), { p: [Math.cos(a) * 0.7, (j + 0.5) / 11 - 0.5, -Math.sin(a) * 0.7], r: [0, a, 0], s: [0.62, 0.035, 0.13], edge: false }); } }
});

function chainBelt(K, x, A, B, w, seed, cane) {
    const dz = B[1] - A[1], dy = B[0] - A[0], L = Math.hypot(dz, dy), p = Math.atan2(dy, dz), R = rng(seed), at = (t, s, h) => [x + s, A[0] + dy * t + h, A[1] + dz * t], items = [], n = Math.round(L / 1.1);
    K.add(G.box, LM(C.dark), { p: at(0.5, 0, -0.12), r: [-p, 0, 0], s: [w, 0.14, L], edge: false });
    for (const s of [-1, 1]) { K.add(G.box, LM(C.steelD), { p: at(0.5, s * (w / 2 + 0.06), 0.22), r: [-p, 0, 0], s: [0.14, 0.75, L] }); tube(K, at(0, s * w * 0.3, 0.02), at(1, s * w * 0.3, 0.02), 0.06, C.silver); }
    for (let i = 0; i < n; i++) items.push({ name: 'slat', u: i / n, side: 0, up: 0.06, r: [-p, 0, 0], s: [w * 0.96, 0.12, 0.13] });
    for (let i = 0; i < cane; i++) items.push({ name: i % 3 ? 'stick' : 'stickD', u: R(), side: (R() - 0.5) * (w - 4.2), up: 0.2 + R() * 0.32, r: [0, (R() - 0.5) * 0.8, Math.PI / 2], s: [0.13, 3 + R() * 1.1, 0.13] });
    drift(K, [x, A[0], A[1]], [x, B[0], B[1]], [1, 0], DUMP.belt, items, { inn: 0.6, out: 0.9 });
}
