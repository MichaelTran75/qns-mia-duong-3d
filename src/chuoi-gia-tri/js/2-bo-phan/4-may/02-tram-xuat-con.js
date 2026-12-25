function loadBay(K, x, z) {
    for (const sx of [-11, 11]) for (const sz of [-8, 8]) {
        K.add(G.box, LM(C.steelD), { p: [x + sx, 4.4, z + sz], s: [0.6, 8.8, 0.6] }); bx(K, C.concreteD, x + sx, 0.4, z + sz, 1.3, 0.6, 1.3, { edge: undefined }); bx(K, C.steel, x + sx, 0.74, z + sz, 1.0, 0.1, 1.0);
        for (const a of [-1, 1]) tube(K, [x + sx, 6.8, z + sz], [x + sx + a * 1.6, 8.6, z + sz], 0.08, C.steelD); tube(K, [x + sx, 6.8, z + sz], [x + sx, 8.6, z + sz - Math.sign(sz) * 2], 0.08, C.steelD);
        for (let i = 0; i < 3; i++) bx(K, i % 2 ? C.dark : C.cYel, x + sx, 1.1 + i * 0.4, z + sz, 0.64, 0.4, 0.64, { edge: false });
    }
    K.add(G.box, LM(C.roof), { p: [x, 9.2, z], s: [26, 0.8, 19] });
    for (const s of [-1, 1]) { bx(K, C.fEth, x, 9.2, z + s * 9.53, 26.1, 0.34, 0.06, { edge: false }); bx(K, C.fEth, x + s * 13.03, 9.2, z, 0.06, 0.34, 19.1, { edge: false }); bx(K, C.concreteD, x, 9.72, z + s * 9.35, 26, 0.26, 0.3); bx(K, C.concreteD, x + s * 12.85, 9.72, z, 0.3, 0.26, 19); }
    for (let px = x - 12.4; px < x + 12.7; px += 0.62) K.fine([[px, 9.62, z - 9.2], [px, 9.62, z + 9.2]]);
    for (const t of [-0.33, 0, 0.33]) K.line([[x + 26 * t, 9.63, z - 9.2], [x + 26 * t, 9.63, z + 9.2]]);
    for (const sz of [-8, 0, 8]) bx(K, C.steelD, x, 8.65, z + sz, 25, 0.34, 0.26); for (let i = 0; i < 7; i++) bx(K, C.steelD, x - 12 + i * 4, 8.66, z, 0.2, 0.26, 17.6);
    for (const px of [-7, 0, 7]) for (const s of [-1, 1]) bx(K, C.sugar, x + px, 8.42, z + s * 4, 2.2, 0.12, 0.4);
    for (const [u, v] of [[7, -4], [-7, -4], [0, 4.5]]) roofVent(K, x + u, 9.6, z + v, 0.75);
    bx(K, C.steelD, x, 9.86, z - 1, 20, 0.08, 0.6); for (const o of [-0.15, 0.1]) tube(K, [x - 10, 9.98, z - 1 + o], [x + 10, 9.98, z - 1 + o], 0.06, C.dark); for (const s of [-1, 1]) { beacon(K, x + s * 12.8, 10.05, z + 9.3, 0.16); beacon(K, x + s * 12.8, 10.05, z - 9.3, 0.16); }

    K.add(G.box, LM(C.silver), { p: [x - 2, 4.05, z - 11], s: [3.0, 7.8, 3.0] });
    for (let y = 1; y < 8; y += 0.5) K.fine([[x - 3.51, y, z - 11.4], [x - 3.51, y, z - 10.6]]); for (let i = 1; i < 4; i++) for (const s of [-1, 1]) K.fine([[x - 3.5, i * 2, z - 11 + s * 1.51], [x - 0.5, i * 2, z - 11 + s * 1.51]]);
    bx(K, C.steelD, x - 2, 2, z - 9.48, 1.6, 2.4, 0.06); K.fine([[x - 2, 0.8, z - 9.44], [x - 2, 3.2, z - 9.44]]);
    K.add(G.box, LM(C.silver), { p: [x - 2, 8.0, z - 6], s: [0.5, 0.5, 10] });
    const J = [x - 2, 7.6, z - 1.6]; tube(K, [x - 2, 8.0, z - 1.4], J, 0.26, C.steel); tube(K, J, [x + 1.2, 7.1, z - 1.2], 0.2, C.silver); tube(K, [x + 1.2, 7.1, z - 1.2], [x + 1.2, 6.2, z - 1.2], 0.18, C.dark); flange(K, [x + 1.2, 6.2, z - 1.2], [0, 1, 0], 0.36);
    for (const q of [J, [x + 1.2, 7.1, z - 1.2]]) K.add(G.sph, LM(C.cRed), { p: q, s: [0.32, 0.32, 0.32], edge: false });
    for (const s of [-1, 1]) {
        const iz = z + s * 6.5;
        K.add(G.box, LM(C.concrete), { p: [x, 0.34, iz], s: [17, 0.4, 1.9] }); for (let i = 0; i < 17; i += 2) bx(K, C.cYel, x - 8 + i, 0.34, iz - s * 0.96, 1, 0.4, 0.05, { edge: false });
        for (const px of [-5, 3.6]) {
            bx(K, C.offwhite, x + px, 1.55, iz, 1.3, 2.0, 0.95, { edge: undefined }); bx(K, C.dark, x + px, 2.05, iz - s * 0.49, 0.9, 0.5, 0.05); bx(K, C.fEth, x + px, 1.2, iz - s * 0.49, 1.1, 0.16, 0.05, { edge: false });
            for (let k = 0; k < 3; k++) K.fine([[x + px - 0.35, 1.5 + k * 0.1, iz - s * 0.5], [x + px + 0.35, 1.5 + k * 0.1, iz - s * 0.5]]);
            const h = []; for (let k = 0; k <= 14; k++) { const t = k / 14; h.push([x + px + 0.68 + Math.sin(t * Math.PI) * 0.4, 2.2 - Math.sin(t * Math.PI) * 1.4, iz - s * (0.1 + t * 0.3)]); } K.line(h);
        }
        tube(K, [x - 8.6, 0.5, iz], [x - 8.6, 1.5, iz], 0.13, C.cYel); tube(K, [x + 8.6, 0.5, iz], [x + 8.6, 1.5, iz], 0.13, C.cYel);
        for (const px of [7, 7.55]) { K.add(G.cyl12, LM(C.cRed), { p: [x + px, 1.0, iz], s: [0.2, 0.9, 0.2], edge: false }); K.add(G.cyl8, LM(C.dark), { p: [x + px, 1.52, iz], s: [0.08, 0.16, 0.08], edge: false }); }
        const dz = z + s * 5.1; bx(K, C.steelD, x, 0.2, dz, 18, 0.1, 0.45, { edge: false }); for (let px = x - 9; px < x + 9; px += 0.45) K.fine([[px, 0.26, dz - 0.22], [px, 0.26, dz + 0.22]]);
    }
    const TX = x + 16, TZ = z + 11; K.add(G.cyl12, LM(C.cRed), { p: [TX, 1.2, TZ], s: [0.3, 2.0, 0.3], edge: false }); for (const a of [0, 1.57, 3.14]) tube(K, [TX, 1.5, TZ], [TX + Math.cos(a) * 0.55, 1.5, TZ + Math.sin(a) * 0.55], 0.14, C.cRed); K.add(G.dome, LM(C.cRed), { p: [TX, 2.2, TZ], s: [0.34, 0.24, 0.34], edge: false });
}
