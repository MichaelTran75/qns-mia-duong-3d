function ladder(K, x, z, y0, y1, r, ang) {
    const a = ang == null ? 0.6 : ang, cx = x + Math.cos(a) * r, cz = z + Math.sin(a) * r, w = 0.55;
    const nx = -Math.sin(a) * w, nz = Math.cos(a) * w;
    K.rod([[cx + nx, y0, cz + nz], [cx + nx, y1, cz + nz]], 0.05, C.steelD);
    K.rod([[cx - nx, y0, cz - nz], [cx - nx, y1, cz - nz]], 0.05, C.steelD);
    for (let y = y0 + 0.9; y < y1; y += 0.9) K.rod([[cx + nx, y, cz + nz], [cx - nx, y, cz - nz]], 0.03, C.steelD, NEAR);
    for (let y = y0 + 0.45; y < y1; y += 0.9) K.rod([[cx + nx, y, cz + nz], [cx - nx, y, cz - nz]], 0.03, C.steelD, NEAR);
    if (y1 - y0 > 6) {
        const ox = Math.cos(a) * 0.95, oz = Math.sin(a) * 0.95, hoop = t => { const u = t * Math.PI; return [cx + nx * Math.cos(u) * 1.15 + ox * Math.sin(u), cz + nz * Math.cos(u) * 1.15 + oz * Math.sin(u)]; };
        for (let y = y0 + 2.6; y <= y1 + 0.5; y += 1.3) { const p = []; for (let i = 0; i <= 8; i++) { const q = hoop(i / 8); p.push([q[0], y, q[1]]); } K.fine(p); }
        for (const t of [0.22, 0.5, 0.78]) { const q = hoop(t); K.fine([[q[0], y0 + 2.6, q[1]], [q[0], y1 + 0.5, q[1]]]); }
    }
}

function tank(K, x, z, r, h, col, o) {
    o = o || {};
    K.add(G.cyl, LM(col || C.white), { p: [x, h / 2, z], s: [r, h, r] });
    if (o.open) { } else if (o.top === 'cone') K.add(G.cone, LM(o.topCol || C.roofD), { p: [x, h + r * 0.34, z], s: [r * 1.04, r * 0.68, r * 1.04] });
    else K.add(G.dome, LM(o.topCol || col || C.white), { p: [x, h, z], s: [r, r * 0.42, r] });
    K.add(G.cyl, LM(C.concreteD), { p: [x, 0.22, z], s: [r * 1.1, 0.44, r * 1.1] });
    for (let i = 1; i <= (o.bands || 2); i++) { const y = h * i / ((o.bands || 2) + 1); K.line(ring(x, y, z, r * 1.002, 26)); }

    K.add(G.cyl12, LM(C.silver), { p: [x + r * 0.97, h * 0.26, z], r: [0, 0, Math.PI / 2], s: [r * 0.19, 0.34, r * 0.19] });
    K.add(G.cyl12, LM(C.steelD), { p: [x + r * 1.42, 0.95, z], r: [0, 0, Math.PI / 2], s: [0.24, 1.7, 0.24] });
    flange(K, [x + r * 1.42 + 0.85, 0.95, z], [1, 0, 0], 0.4); valve(K, x + r * 1.42 + 0.35, 0.95, z, 0.8);
    K.line([[x + r * 1.34, 1.75, z], [x + r * 1.34, h * 0.55, z], [x + r * 1.01, h * 0.55, z]]);
    K.line([[x - r * 1.004, h * 0.15, z + r * 0.18], [x - r * 1.004, h * 0.92, z + r * 0.18]]);
    for (let i = 0; i <= 16; i++) { const y = h * (0.15 + 0.77 * i / 16), L = i % 4 ? 0.16 : 0.34; K.fine([[x - r * 1.004, y, z + r * 0.18], [x - r * 1.004, y, z + r * 0.18 + L]]); }
    if (r > 3) railRing(K, x, h + (o.open ? 1.5 : 0), z, r * 0.99, 1.1, 22);
    if (o.open) openTop(K, x, z, r, h, o.open, o.foam || C.foam, 0.35);
    if (o.ladder !== false) { if (r > 4) spiralStair(K, x, z, r, h, 0.5); else ladder(K, x, z, 0.5, h + 0.4, r * 1.02); }
    shellDetail(K, x, z, r, 0.44, h, { manway: 2.5, plate: 1.7, earth: 4.2 });

    const yt = h + (o.top === 'cone' ? r * 0.68 : r * 0.42);
    if (!o.open) { tube(K, [x, yt - 0.1, z], [x, yt + 0.6, z], 0.18, C.steelD); K.add(G.cone8, LM(C.silver), { p: [x, yt + 0.72, z], s: [0.36, 0.26, 0.36], edge: false }); }
    if (o.top !== 'cone' && !o.open) for (let k = 0; k < 10; k++) { const a = k / 10 * 6.283, p = []; for (let i = 0; i <= 6; i++) { const u = i / 6 * 1.5; p.push([x + Math.cos(a) * r * Math.cos(u), h + r * 0.42 * Math.sin(u) + 0.02, z + Math.sin(a) * r * Math.cos(u)]); } K.fine(p); }
    for (let k = 0; k < 14; k++) { const a = k / 14 * 6.283; bx(K, C.steelD, x + Math.cos(a) * r * 1.05, 0.52, z + Math.sin(a) * r * 1.05, 0.14, 0.18, 0.14, { edge: false, lod: true }); }
}

function silo(K, x, z, r, h, col) {
    const legH = r * 1.5;
    K.add(G.cyl, LM(col), { p: [x, legH + h / 2, z], s: [r, h, r] });
    K.add(G.cone, LM(col), { p: [x, legH - r * 0.42, z], r: [Math.PI, 0, 0], s: [r, r * 0.85, r] });
    K.add(G.dome, LM(C.silver), { p: [x, legH + h, z], s: [r, r * 0.3, r] });
    for (let i = 0; i < 4; i++) { const a = i / 4 * 6.283 + 0.79, cx = x + Math.cos(a) * r * 0.8, cz = z + Math.sin(a) * r * 0.8; K.add(G.box, LM(C.steelD), { p: [cx, legH / 2, cz], s: [0.34, legH, 0.34] }); bx(K, C.concreteD, cx, 0.22, cz, 1.0, 0.44, 1.0); }
    const footRadius = r * 0.8 / Math.sqrt(2);
    for (const side of [-1, 1]) {
        rod(K, [x - footRadius, 0.5, z + side * footRadius], [x + footRadius, legH - 0.4, z + side * footRadius], 0.09, C.steelD);
        rod(K, [x + footRadius, 0.5, z + side * footRadius], [x - footRadius, legH - 0.4, z + side * footRadius], 0.09, C.steelD);
    }
    for (const t of [0.25, 0.55, 0.85]) K.line(ring(x, legH + h * t, z, r * 1.003, 24));
    for (let y = legH + 0.4; y < legH + h; y += 0.42) K.fine(ring(x, y, z, r * 1.003, 24));
    for (let k = 0; k < 12; k++) { const a = k / 12 * 6.283; K.add(G.box, LM(C.silver), { p: [x + Math.cos(a) * (r + 0.06), legH + h / 2, z + Math.sin(a) * (r + 0.06)], r: [0, -a, 0], s: [0.16, h, 0.2], edge: 'fine' }); }
    railRing(K, x, legH + h, z, r * 0.98, 1.0, 22);
    bx(K, C.silver, x, legH + h + r * 0.3 + 0.45, z, 1.3, 1.1, 1.3); K.add(G.cyl12, LM(C.dark), { p: [x, legH + h + r * 0.3 + 1.01, z], s: [0.54, 0.04, 0.54], edge: false }); spin(K, 'fan5', [x, legH + h + r * 0.3 + 1.1, z], null, 0.52, 7);
    K.add(G.box, LM(C.steelD), { p: [x, legH - r * 0.92, z], s: [r * 0.5, r * 0.5, r * 0.5] });
    K.add(G.cyl12, LM(C.silver), { p: [x + r * 0.55, legH - r * 0.6, z], r: [0, 0, -0.7], s: [0.3, r * 1.5, 0.3] });
    ladder(K, x, z, legH * 0.2, legH + h + 0.4, r * 1.02, 2.2);
}

function pile(K, x, z, r, h, col, ang, col2) {
    const R = rng(Math.round(r * 97 + h * 31) || 5), fibre = col === C.bagasse || col === C.bagasseD;
    const P = heap(K, x, z, r * 1.12, h, col, r + h);

    const P2 = heap(K, x + r * 0.44, z - r * 0.28, r * 0.6, h * 0.76, col2 || col, r * 2 + h);
    const c2 = col2 || (fibre ? C.bagasse : C.sugar), n = Math.round(r * (fibre ? 46 : 20));
    for (let i = 0; i < n; i++) {
        const q = (i % 4 ? P : P2)(Math.sqrt(R()) * 0.98, R() * 6.283, 0.04), c = R() > 0.5 ? col : c2;
        if (fibre) K.add(G.box, LM(R() > 0.8 ? C.stubble : c), { p: q, r: [(R() - 0.5) * 0.7, R() * 6.28, (R() - 0.5) * 0.7], s: [0.6 + R() * 1.1, 0.05, 0.07], edge: false, lod: true });
        else { const s = 0.1 + R() * 0.2; K.add(G.rock, LM(c), { p: q, r: [R() * 3, R() * 3, 0], s: [s, s * 0.7, s], edge: false, lod: true }); }
    }
    for (let i = 0; i < Math.round(r * 5); i++) {
        const a = R() * 6.283, u = R(), dd = r * (1.1 + u * u * 0.42), sz = (0.42 - u * 0.26) * (0.6 + R() * 0.7), px = x + Math.cos(a) * dd, pz = z + Math.sin(a) * dd;
        if (fibre) K.add(G.box, LM(R() > 0.5 ? col : c2), { p: [px, 0.22, pz], r: [0, R() * 3, 0], s: [sz * 4, 0.08, 0.1], edge: false, lod: true });
        else K.add(G.rock, LM(col), { p: [px, 0.16 + sz * 0.4, pz], r: [R() * 3, R() * 3, R() * 3], s: [sz, sz * 0.7, sz], edge: 'fine', lod: true });
    }
}
