function carrier(K, A, B, z, w, load, sp, seed) {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), pitch = Math.atan2(B[1] - A[1], B[0] - A[0]), mid = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
    for (const s of [-1, 1]) K.add(G.box, LM(C.silver), { p: [mid[0], mid[1] + 0.3, z + s * w / 2], r: [0, 0, pitch], s: [L, 0.95, 0.1] });
    K.add(G.box, LM(C.dark), { p: [mid[0], mid[1], z], r: [0, 0, pitch], s: [L, 0.12, w * 0.98], edge: false });
    const items = beltItems(load, L, w * 1.5, 0, pitch, seed); for (let i = 0; i < Math.round(L / 0.8); i++) items.push({ name: 'slat', u: i / Math.round(L / 0.8), side: 0, up: 0.16, r: [0, 0, pitch], s: [0.1, 0.24, w * 0.94] });
    drift(K, [A[0], A[1], z], [B[0], B[1], z], [0, 1], sp, items, { inn: 0.5, out: 0.4 });
    for (const q of [A, B]) spin(K, 'drum', [q[0], q[1], z], [0, 0, 1], [0.32, w + 0.3, 0.32], -sp / 0.32);
}

function millTandem(K, x0, z, n, gap, xEnd) {
    const JUICE = 0x9a9a52, x1 = x0 + (n - 1) * gap;
    bx(K, C.concreteD, (x0 + x1) / 2, 0.42, z + 0.6, x1 - x0 + 6, 0.5, 9.6, { edge: undefined });
    bx(K, C.steel, (x0 + x1) / 2, 0.86, z, x1 - x0 + 4.4, 0.4, 4.0, { edge: undefined }); K.add(G.box, LM(JUICE), { p: [(x0 + x1) / 2, 1.05, z], s: [x1 - x0 + 4, 0.08, 3.6], edge: false });
    for (let i = 0; i < n; i++) {
        const x = x0 + i * gap;
        for (const s of [-1, 1]) {
            const sh = new THREE.Shape(); [[-2.0, 0], [2.0, 0], [1.9, 2.4], [0.95, 3.2], [0.8, 4.9], [-0.8, 4.9], [-0.95, 3.2], [-1.9, 2.4]].forEach((q, k) => sh[k ? 'lineTo' : 'moveTo'](q[0], q[1])); sh.closePath();
            K.add(new THREE.ExtrudeGeometry(sh, { depth: 0.5, bevelEnabled: false }).translate(0, 0, -0.25), LM(C.cGrn), { p: [x, 0.66, z + s * 2.25] });
            K.add(G.cyl12, LM(C.steelD), { p: [x, 5.95, z + s * 2.25], s: [0.46, 0.8, 0.46], edge: 'fine' }); K.add(G.dome, LM(C.cYel), { p: [x, 6.35, z + s * 2.25], s: [0.42, 0.24, 0.42], edge: false }); tube(K, [x, 6.2, z + s * 2.25], [x + 1.6, 6.6, z + s * 2.25], 0.05, C.cRed);
            for (const [u, v] of [[0, 4.05], [-1.08, 2.15], [1.08, 2.15]]) { tube(K, [x + u, v, z + s * 2.2], [x + u, v, z + s * 2.66], 0.52, C.steelD); for (let k = 0; k < 6; k++) { const a = k / 6 * 6.283; bx(K, C.silver, x + u + Math.cos(a) * 0.4, v + Math.sin(a) * 0.4, z + s * 2.68, 0.12, 0.12, 0.08, { edge: false, lod: true }); } }
        }
        const W = 1.0; spin(K, 'roll', [x, 4.05, z], [0, 0, 1], [1.05, 3.9, 1.05], W); for (const s of [-1, 1]) spin(K, 'roll', [x + s * 1.08, 2.15, z], [0, 0, 1], [1.02, 3.9, 1.02], -W);
        for (const [u, v, d] of [[0, 4.05, 1], [-1.08, 2.15, -1], [1.08, 2.15, -1]]) { spin(K, 'gear', [x + u, v, z + 3.15], [0, 0, 1], [1.16, 0.4, 1.16], W * d); tube(K, [x + u, v, z + 2.6], [x + u, v, z + 3.5], 0.3, C.silver); }

        tube(K, [x, 4.05, z + 3.3], [x, 4.05, z + 4.6], 0.24, C.silver); spin(K, 'coupling', [x, 4.05, z + 3.95], [0, 0, 1], [0.55, 0.5, 0.55], W);
        bx(K, C.cGrn, x, 2.55, z + 5.1, 2.2, 3.8, 1.3, { edge: undefined }); for (const t of [1.4, 2.6, 3.8]) K.fine([[x - 1.1, t, z + 5.76], [x + 1.1, t, z + 5.76]]); tube(K, [x + 1.1, 2.0, z + 5.1], [x + 3.4, 2.0, z + 5.1], 0.72, C.cBlue); for (let k = 0; k < 5; k++) K.fine([[x + 1.5 + k * 0.4, 2.73, z + 4.9], [x + 1.5 + k * 0.4, 2.73, z + 5.3]]); bx(K, C.concrete, x + 2.2, 0.98, z + 5.1, 2.6, 0.6, 1.2); spin(K, 'fan5', [x + 3.5, 2.0, z + 5.1], [1, 0, 0], 0.66, 8);

        for (const s of [-1, 1]) bx(K, C.silver, x - 0.95 + (s > 0 ? 0 : -0.5), 5.4, z, 0.1, 1.5, 3.8, { r: [0, 0, s > 0 ? 0.25 : 0.6] });
        pour(K, [x, 1.6, z], 1.05, [0, 0], 'drop', 46, 3.1, 0.11, 31 + i);
        if (i < n - 1) carrier(K, [x + 1.7, 1.9], [x + gap - 1.5, 5.9], z, 3.4, 'bagasse', 2.1, 71 + i);
    }
    carrier(K, [x1 + 1.7, 1.9], [xEnd, 5.2], z, 3.4, 'bagasse', 2.1, 99);

    const zw = z - 3.9; bx(K, C.steel, (x0 + x1) / 2, 3.0, zw, x1 - x0 + 6, 0.12, 1.7, { edge: undefined }); railing(K, [[x0 - 3, 3.06, zw - 0.8], [x1 + 3, 3.06, zw - 0.8]], 1, 2); for (let t = x0 - 2.8; t < x1 + 3; t += 0.45) K.fine([[t, 3.07, zw - 0.8], [t, 3.07, zw + 0.8]]);
    for (let i = 0; i <= n; i++) for (const s of [-1, 1]) tube(K, [x0 - 2.8 + i * (x1 - x0 + 5.6) / n, 0.2, zw + s * 0.7], [x0 - 2.8 + i * (x1 - x0 + 5.6) / n, 3, zw + s * 0.7], 0.09, C.steelD);
    pump(K, x0 - 4.6, z - 2.2, Math.PI, C.cGrn);
}

function rotaryDryer(K, x, z, L, r) {
    const y = r + 1.9, x0 = x - L / 2, x1 = x + L / 2;
    spin(K, 'dryer', [x, y, z], [1, 0, 0], [r, L, r], 1.1);
    for (const u of [-0.3, 0.3]) { bx(K, C.concrete, x + u * L, 0.55, z, 2.0, 0.8, r * 2.5, { edge: undefined }); for (const s of [-1, 1]) { const zz = z + s * r * 0.72; bx(K, C.steelD, x + u * L, 1.1, zz, 1.3, 0.4, 0.9); spin(K, 'coupling', [x + u * L, y - r * 0.92 - 0.02 + 0.12, zz], [1, 0, 0], [0.55, 0.8, 0.55], -1.1 * r / 0.5); } }
    bx(K, C.concrete, x + 0.08 * L, 0.55, z + r * 1.35, 2.6, 0.8, 1.9, { edge: undefined }); spin(K, 'gear', [x + 0.08 * L, y - r * 0.55, z + r * 0.94 + 0.42], [1, 0, 0], [0.62, 0.8, 0.62], -1.1 * r / 0.62); tube(K, [x + 0.08 * L + 0.4, 1.6, z + r * 1.4], [x + 0.08 * L + 2.0, 1.6, z + r * 1.4], 0.5, C.cBlue); bx(K, C.cGrn, x + 0.08 * L - 0.5, 1.5, z + r * 1.4, 1.2, 1.3, 1.2);
    for (const [px, s] of [[x0 - 0.7, -1], [x1 + 0.7, 1]]) { K.add(G.box, LM(C.offwhite), { p: [px, y - 0.3, z], s: [1.7, r * 2.5, r * 2.3] }); K.add(G.cyl, LM(C.steelD), { p: [px - s * 0.9, y, z], r: [0, 0, Math.PI / 2], s: [r * 0.97, 0.16, r * 0.97], edge: false }); bx(K, C.steelD, px + s * 0.87, y - 0.2, z, 0.06, 1.5, 1.2); K.fine([[px + s * 0.91, y - 0.9, z], [px + s * 0.91, y + 0.5, z]]); for (const d of [-1, 1]) bx(K, C.steelD, px, 0.7, z + d * r * 0.9, 0.4, 1.2, 0.4); }

    bx(K, C.silver, x0 - 0.7, y + r * 1.25 + 0.5, z, 1.3, 1.1, 1.3); tube(K, [x1 + 0.7, y + r * 0.9, z], [x1 + 0.7, y + r * 1.9, z], 0.42, C.silver); tube(K, [x1 + 0.7, y + r * 1.9, z], [x1 + 0.7, y + r * 1.9, z - r * 2.1], 0.42, C.silver); K.add(G.sph, LM(C.silver), { p: [x1 + 0.7, y + r * 1.9, z], s: [0.43, 0.43, 0.43], edge: false });
    const cz = z - r * 2.4; K.add(G.cyl, LM(C.offwhite), { p: [x1 + 0.7, y + r * 1.35, cz], s: [1.0, 2.6, 1.0] }); K.add(G.cone, LM(C.offwhite), { p: [x1 + 0.7, y + r * 1.35 - 2.4, cz], r: [Math.PI, 0, 0], s: [1.0, 2.2, 1.0] }); for (let k = 0; k < 4; k++) { const a = k * 1.571 + 0.78; tube(K, [x1 + 0.7 + Math.cos(a) * 1.1, 0.2, cz + Math.sin(a) * 1.1], [x1 + 0.7 + Math.cos(a) * 1.0, y + r * 1.35, cz + Math.sin(a) * 1.0], 0.09, C.steelD); } roofVent(K, x1 + 0.7, y + r * 1.35 + 1.2, cz, 0.55);
}

function balerPress(K, x, z) {
    bx(K, C.concreteD, x, 0.3, z, 22, 0.36, 4.4, { edge: undefined }); K.add(G.box, LM(C.cGrn), { p: [x + 1.6, 2.0, z], s: [6.4, 3.0, 3.4] }); for (let i = 0; i < 6; i++) bx(K, C.steelD, x - 1.3 + i * 1.16, 2.0, z, 0.22, 3.2, 3.7); bx(K, C.cYel, x + 1.6, 3.56, z + 1.72, 6.4, 0.18, 0.05, { edge: false });
    const f = new THREE.CylinderGeometry(2.6, 1.5, 2.4, 4, 1, true).rotateY(Math.PI / 4); K.add(f, LM(C.silver, { side: THREE.DoubleSide }), { p: [x + 2.6, 4.7, z] }); pile2(K, x + 2.6, 5.2, z, 1.5);
    bx(K, C.steelD, x + 8.0, 1.0, z, 6.2, 1.0, 2.6); tube(K, [x + 7.0, 2.1, z], [x + 10.4, 2.1, z], 0.62, C.steel); flange(K, [x + 7.1, 2.1, z], [1, 0, 0], 0.82); flange(K, [x + 10.4, 2.1, z], [1, 0, 0], 0.78); bx(K, C.cBlue, x + 9.4, 3.3, z - 0.6, 1.8, 1.0, 1.2); spin(K, 'fan5', [x + 9.4, 3.86, z - 0.6], null, 0.45, 8); for (const s of [-1, 1]) tube(K, [x + 8.6, 3.0, z + s * 0.3], [x + 7.6, 2.6, z + s * 0.3], 0.06, C.dark);
    for (let i = 0; i < 9; i++) { const rx = x - 2.4 - i * 0.95; tube(K, [rx, 0.95, z - 1.5], [rx, 0.95, z + 1.5], 0.24, C.steel); } for (const s of [-1, 1]) { bx(K, C.steelD, x - 6.3, 0.9, z + s * 1.6, 8.8, 0.4, 0.16); }
    const T = 5, st = t => { const c = Math.floor(t / T), u = Math.min(1, (t / T - c) / 0.42); return c + u * u * (3 - 2 * u); };
    drift(K, [x + 1.4, 2.36, z], [x - 10.6, 2.36, z], [0, 1], 1, [0, 1 / 3, 2 / 3].map(u => ({ name: 'baleBox', u, side: 0, up: 0, r: [0, 0, 0], s: [3.7, 2.3, 2.6] })), { inn: 0.01, out: 1.4, beat: t => st(t) / 3 });
    K.live.push(parent => { const o = grp(k => { bx(k, C.steel, 0, 0, 0, 0.5, 2.3, 2.7, { edge: undefined }); tube(k, [0.2, 0, 0], [3.4, 0, 0], 0.3, C.silver); }); parent.add(o); LIVE.push({ on: () => parent.visible, step: (dt, t) => { const q = t / T % 1, u = q < 0.42 ? q / 0.42 : 1 - (q - 0.42) / 0.58; o.position.set(x + 6.4 - 2.2 * u * u * (3 - 2 * u), 2.1, z); } }); });
}
function pile2(K, x, y, z, r) { const R = rng(17); for (let i = 0; i < 70; i++) { const a = R() * 6.283, q = Math.sqrt(R()) * r; K.add(G.box, LM(i % 2 ? C.bagasse : C.bagasseD), { p: [x + Math.cos(a) * q, y + (1 - q / r) * 0.6 + R() * 0.2, z + Math.sin(a) * q], r: [R() * 0.6, R() * 6, R() * 0.6], s: [0.9, 0.1, 0.18], edge: false }); } }
