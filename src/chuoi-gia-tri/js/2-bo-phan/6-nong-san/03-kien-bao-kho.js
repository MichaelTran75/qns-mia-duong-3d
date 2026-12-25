function bale(K, x, y, z, ry, col) {
    const w = 4.2, hh = 2.4, d = 2.6, c = Math.cos(ry), s = Math.sin(ry), R = rng(Math.round(Math.abs(x * 13 + y * 29)) + 3);
    y += 0.12; const at = (u, v, n) => [x + c * u + s * n, y + v, z - s * u + c * n];
    K.add(G.box, LM(col || C.bagasse), { p: [x, y + hh / 2, z], r: [0, ry, 0], s: [w, hh, d] });
    for (const t of [-0.28, 0.28]) K.line([at(w * t, 0.02, d / 2 + 0.03), at(w * t, hh + 0.03, d / 2 + 0.03), at(w * t, hh + 0.03, -d / 2 - 0.03), at(w * t, 0.02, -d / 2 - 0.03)]);
    for (let i = 0; i < 70; i++) {
        const f = i % 5, u = (R() - 0.5) * w * 0.92, v = 0.1 + R() * (hh - 0.2), n = (R() - 0.5) * d * 0.9, L = 0.25 + R() * 0.5;
        if (f < 2) { const q = f ? d / 2 + 0.02 : -d / 2 - 0.02; K.fine([at(u, v, q), at(u + L, v + (R() - 0.5) * 0.15, q)]); }
        else if (f === 2) K.fine([at(u, hh + 0.02, n), at(u + L, hh + 0.02, n + (R() - 0.5) * 0.3)]);
        else { const q = f === 3 ? w / 2 + 0.02 : -w / 2 - 0.02; K.fine([at(q, v, n), at(q, v + (R() - 0.5) * 0.15, n + L)]); }
        if (i < 26) K.add(G.box, LM(i % 2 ? C.bagasse : C.stubble), { p: at((i % 2 ? 1 : -1) * w * (0.4 + R() * 0.11), v, (i % 3 ? 1 : -1) * d * (0.4 + R() * 0.11)), r: [R(), R() * 6, R()], s: [0.5, 0.05, 0.05], edge: false, lod: true });
    }
}

function sacks(K, x, z, nx, nz, layers, col) {
    const R = rng(Math.round(Math.abs(x + z)) + 9);
    for (let L = 0; L < layers; L++) for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) {
        const px = x + (i - (nx - 1) / 2) * 2.3 + (R() - 0.5) * 0.12, pz = z + (j - (nz - 1) / 2) * 1.5 + (R() - 0.5) * 0.08, y = 0.4 + L * 1.05 + 0.56;
        K.add(SACK, LM(col || C.sugar), { p: [px, y, pz], r: [0, (R() - 0.5) * 0.08, 0], s: [2.2, 1.12, 1.46], ang: 60, edge: false });
        K.line([[px - 1.06, y, pz - 0.6], [px - 1.06, y, pz + 0.6]]); K.line([[px + 1.06, y, pz - 0.6], [px + 1.06, y, pz + 0.6]]);
        for (const s of [-1, 1]) { K.line([[px - 1.06, y - 0.12, pz + s * 0.68], [px, y - 0.2, pz + s * 0.74], [px + 1.06, y - 0.12, pz + s * 0.68]]); for (let k = 0; k < 6; k++) K.fine([[px + s * 1.09, y + 0.14, pz - 0.5 + k * 0.2], [px + s * 0.86, y + 0.3, pz - 0.5 + k * 0.2]]); K.fine([[px - 0.45, y + 0.1, pz + s * 0.75], [px + 0.45, y + 0.1, pz + s * 0.75]]); K.fine([[px - 0.45, y - 0.1, pz + s * 0.75], [px + 0.25, y - 0.1, pz + s * 0.75]]); }
    }
    const W = nx * 2.3 + 0.5, D = nz * 1.5 + 0.5;
    for (const t of [-1, 0, 1]) bx(K, 0x8a7355, x, 0.14, z + t * (D / 2 - 0.2), W, 0.22, 0.34);
    for (let i = 0; i < Math.round(W / 1); i++) bx(K, 0x9c8361, x - W / 2 + 0.5 + i * (W - 1) / (Math.round(W) - 1), 0.32, z, 0.72, 0.14, D);
}

function openShed(K, x, z, w, d, h, roofCol) {
    const rh = Math.min(d * 0.16, 3.2);
    const sh = new THREE.Shape(); sh.moveTo(-d / 2 - 0.8, 0); sh.lineTo(0, rh); sh.lineTo(d / 2 + 0.8, 0); sh.lineTo(d / 2 + 0.5, -0.4); sh.lineTo(-d / 2 - 0.5, -0.4); sh.closePath();
    const rg = new THREE.ExtrudeGeometry(sh, { depth: w, bevelEnabled: false }).translate(0, 0, -w / 2).rotateY(Math.PI / 2);
    K.add(rg, rib(roofCol || C.roof, 0.62), { p: [x, h, z] }); for (const u of [-0.375, -0.125, 0.125, 0.375]) roofVent(K, x + w * u, h + rh * 0.74, z + d * 0.14, 0.85);
    roofSeams(K, x, z, w, d / 2 + 0.8, h, rh, 0.62);
    bx(K, C.roofT, x, h + rh + 0.05, z, w + 0.2, 0.16, 0.8);
    for (let i = 0; i < 5; i++) {
        const px = x - w / 2 + w * i / 4;
        for (const dz of [-d / 2, d / 2]) K.add(G.box, LM(C.steelD), { p: [px, h / 2, z + dz], s: [0.5, h, 0.5] });
        K.line([[px, h + 0.1, z - d / 2 - 0.7], [px, h + 0.1 + rh, z], [px, h + 0.1, z + d / 2 + 0.7]]);
        rod(K, [px, h - 0.6, z - d / 2], [px, h - 0.6, z + d / 2], 0.13, C.steelD);
        for (const side of [-1, 1]) {
            rod(K, [px, h - 0.6, z + side * d / 2], [px, h + rh - 0.3, z], 0.1, C.steelD);
            rod(K, [px, h - 0.6, z], [px, h + rh * 0.48 - 0.2, z + side * d * 0.25], 0.075, C.steelD);
            K.add(G.box, LM(C.concreteD), { p: [px, 0.2, z + side * d / 2], s: [1.0, 0.4, 1.0] });
            bx(K, C.steel, px, 0.46, z + side * d / 2, 0.85, 0.1, 0.85); for (const a of [-1, 1]) bx(K, C.dark, px + a * 0.32, 0.56, z + side * (d / 2 + 0.32), 0.1, 0.12, 0.1, { edge: false, lod: true });
            bx(K, C.cYel, px, 1.3, z + side * d / 2, 0.53, 0.5, 0.53, { edge: false }); bx(K, C.dark, px, 1.3, z + side * d / 2, 0.535, 0.16, 0.535, { edge: false });
        }
    }
    for (let k = 0; k < 7; k++) for (const s of [-1, 1]) { const t = k / 7; tube(K, [x - w / 2, h + rh * (1 - t) - 0.42, z + s * (d / 2 + 0.6) * t], [x + w / 2, h + rh * (1 - t) - 0.42, z + s * (d / 2 + 0.6) * t], 0.06, C.steelD); }
    for (const px of [-0.25, 0.25]) for (const s of [-1, 1]) { const qx = x + w * px, qz = z + s * d * 0.22; tube(K, [qx, h - 0.6, qz], [qx, h - 1.5, qz], 0.04, C.steelD); K.add(G.cone, LM(C.silver), { p: [qx, h - 1.7, qz], s: [0.55, 0.45, 0.55], edge: false }); }
    for (const side of [-1, 1]) {
        K.add(G.box, LM(C.roofT), { p: [x, h - 0.08, z + side * (d / 2 + 0.7)], s: [w + 0.3, 0.25, 0.32] });
        for (const end of [-1, 1]) rod(K, [x + end * w / 2, h * 0.55, z + side * d / 2], [x + end * w * 0.25, h - 0.6, z + side * d / 2], 0.1, C.steelD);
    }
    K.add(G.box, LM(C.concrete), { p: [x, 0.12, z], s: [w + 2, 0.24, d + 2] });
}
