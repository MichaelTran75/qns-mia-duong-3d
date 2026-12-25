function pipeRun(K, ax, az, bx_, bz, y, n, col) {
    const dx = bx_ - ax, dz = bz - az, L = Math.hypot(dx, dz), a = Math.atan2(dz, dx), ux = dx / L, uz = dz / L;
    n = n || 3;
    for (let i = 0; i < n; i++) {
        const off = (i - (n - 1) / 2) * 0.95, ox = -uz * off, oz = ux * off, r = [0.32, 0.26, 0.36][i % 3], c = i % 3 === 1 ? C.offwhite : (col || C.silver);
        K.add(G.cyl12, LM(c), { p: [ax + dx / 2 + ox, y, az + dz / 2 + oz], r: [0, -a, -Math.PI / 2], s: [r, L, r] });
        for (let t = 3.2; t < L - 1; t += 6.5) flange(K, [ax + ux * t + ox, y, az + uz * t + oz], [ux, 0, uz], r + 0.13);
        for (let t = 0.8; t < L; t += 0.8) { const p = []; for (let k = 0; k <= 8; k++) { const u = k / 8 * Math.PI; p.push([ax + ux * t + ox - uz * Math.cos(u) * r * 1.02, y + Math.sin(u) * r * 1.02, az + uz * t + oz + ux * Math.cos(u) * r * 1.02]); } K.fine(p); }
        for (const e of [[ax, az], [bx_, bz]]) { K.add(G.sph, LM(c), { p: [e[0] + ox, y, e[1] + oz], s: [r, r, r], edge: false }); tube(K, [e[0] + ox, y, e[1] + oz], [e[0] + ox, 0.2, e[1] + oz], r, c); flange(K, [e[0] + ox, 1.1, e[1] + oz], [0, 1, 0], r + 0.12); }
    }
    if (L > 8) valve(K, ax + ux * L * 0.5 - uz * 0, y + 0.1, az + uz * L * 0.5, 1);
    const posts = Math.max(2, Math.round(L / 13));
    for (let i = 0; i <= posts; i++) {
        const t = (0.6 + (L - 1.2) * i / posts) / L, px = ax + dx * t, pz = az + dz * t, half = n * 0.52;
        K.add(G.box, LM(C.steelD), { p: [px, y - 0.55, pz], r: [0, -a, 0], s: [0.5, 0.3, n * 1.15] });
        for (const s of [-1, 1]) { K.add(G.box, LM(C.steelD), { p: [px - uz * half * s, (y - 0.6) / 2, pz + ux * half * s], s: [0.26, y - 0.6, 0.26] }); bx(K, C.concreteD, px - uz * half * s, 0.26, pz + ux * half * s, 0.8, 0.3, 0.8); }
        tube(K, [px - uz * half, 0.6, pz + ux * half], [px + uz * half, y - 0.8, pz - ux * half], 0.05, C.steelD);
    }
}

function conveyor(K, ax, az, ay, bx_, bz, by, w, col, load) {
    w = w || 3.2;
    const dx = bx_ - ax, dz = bz - az, dy = by - ay, L = Math.hypot(dx, dz), a = Math.atan2(dz, dx), pitch = Math.atan2(dy, L), len = Math.hypot(L, dy);
    const mid = [ax + dx / 2, ay + dy / 2, az + dz / 2], nx = -Math.sin(a), nz = Math.cos(a), at = (t, s, h) => [ax + dx * t + nx * s, ay + dy * t + h, az + dz * t + nz * s];
    K.add(G.box, LM(col || C.silver), { p: mid, r: [0, -a, pitch], s: [len, 0.55, w] });
    K.add(G.box, LM(C.dark), { p: [mid[0], mid[1] + 0.31, mid[2]], r: [0, -a, pitch], s: [len + 0.5, 0.1, w * 0.74], edge: 'fine' });
    K.add(G.box, LM(C.steelD), { p: [mid[0], mid[1] - 0.75, mid[2]], r: [0, -a, pitch], s: [len, 0.3, w * 0.5] });
    const bays = Math.max(6, Math.round(len / 3));
    for (const side of [-1, 1]) {
        const o = w * 0.48 * side;
        rod(K, at(0, o, 0.8), at(1, o, 0.8), 0.09, C.steelD); rod(K, at(0, o, -0.9), at(1, o, -0.9), 0.1, C.steelD);
        for (let i = 0; i < bays; i++) {
            rod(K, at(i / bays, o, -0.9), at((i + 1) / bays, o, 0.25), 0.065, C.steelD);
            K.fine([at(i / bays, o, -0.9), at(i / bays, o, 0.8)]);
        }
    }
    const nr = Math.round(len / 1.1);
    for (let i = 0; i <= nr; i++) K.fine([at(i / nr, -w * 0.37, 0.38), at(i / nr, 0, 0.36), at(i / nr, w * 0.37, 0.38)]);
    for (const t of [0, 1]) { const p = at(t, 0, 0.05); spin(K, 'drum', p, [nx, 0, nz], [0.5, w * 0.86, 0.5], (load === 'cane' ? 3 : 4) / -0.5); K.add(G.cyl12, LM(C.silver), { p, r: [Math.PI / 2, 0, -a], s: [0.16, w + 0.7, 0.16], edge: false }); }
    const top = by > ay ? 1 : 0, m = at(top ? 0.97 : 0.03, w / 2 + 0.75, 0);
    bx(K, C.cBlue, m[0], m[1], m[2], 0.9, 0.7, 0.9, { r: [0, -a, 0] }); bx(K, C.steelD, m[0], m[1] - 0.45, m[2], 1.3, 0.16, 1.2, { r: [0, -a, 0] });
    const posts = Math.max(2, Math.round(len / 9));
    for (let i = 0; i <= posts; i++) {
        const t = i === 0 ? 0.02 : i === posts ? 0.98 : i / posts, c = at(t, 0, 0), py = c[1] - 0.9; if (py < 0.6) continue;
        const e = i === 0 || i === posts;
        if (!e) K.add(G.box, LM(C.steelD), { p: [c[0], py / 2, c[2]], s: [0.4, py, 0.4] });
        for (const s of [-1, 1]) { const q = at(t, s * w * 0.46, 0); tube(K, [q[0] + nx * s * 0.35, 0.2, q[2] + nz * s * 0.35], [q[0], py, q[2]], 0.13, C.steelD); bx(K, C.concreteD, q[0] + nx * s * 0.35, 0.26, q[2] + nz * s * 0.35, 0.7, 0.3, 0.7); }
        if (py > 3) { const q0 = at(t, -w * 0.5, 0), q1 = at(t, w * 0.5, 0); tube(K, [q0[0], py * 0.3, q0[2]], [q1[0], py * 0.8, q1[2]], 0.05, C.steelD); tube(K, [q1[0], py * 0.3, q1[2]], [q0[0], py * 0.8, q0[2]], 0.05, C.steelD); }
    }
    if (load) {
        const seed = Math.round(Math.abs(ax * 3 + az)) + 11, items = beltItems(load, len, w, a, pitch, seed), nc = Math.round(len / 1.5);
        for (let i = 0; i < nc; i++) items.push({ name: 'cleat', u: i / nc, side: 0, up: 0.38, r: [0, -a, pitch], s: [0.1, 0.07, w * 0.72] });
        drift(K, [ax, ay, az], [bx_, by, bz], [nx, nz], load === 'cane' ? 3 : 4, items);
        for (let i = 0; i < Math.round(len / 2.2); i++) for (const s of [-1, 1]) { const t = (i + 0.5) / Math.round(len / 2.2), q = at(t, s * w * 0.42, 0.42), q2 = at(t, s * w * 0.42, -0.2); tube(K, q2, q, 0.045, C.steelD, { lod: true }); K.add(G.cyl12, LM(C.cYel), { p: at(t, s * w * 0.4, 0.44), r: [Math.PI / 2, 0, -a], s: [0.13, 0.26, 0.13], edge: false, lod: true }); }
        const e = at(0.985, 0, 0.75); K.add(G.box, LM(C.silver), { p: e, r: [0, -a, 0], s: [1.7, 1.3, w * 1.02] });
    }
}
