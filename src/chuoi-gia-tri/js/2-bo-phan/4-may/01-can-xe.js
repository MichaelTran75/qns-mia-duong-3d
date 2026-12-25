function weighbridge(K, x, za, zb) {
    const L = 18, w = 3.7, y = 0.17, m = (za + zb) / 2;
    for (const z of [za, zb]) {
        K.add(G.box, LM(C.steelD), { p: [x, 0.1, z], s: [L, 0.14, w] }); for (let i = 1; i < 6; i++) K.line([[x - L / 2 + i * L / 6, y + 0.01, z - w / 2], [x - L / 2 + i * L / 6, y + 0.01, z + w / 2]]);
        for (let i = 0; i < 32; i++) for (let j = 0; j < 6; j++) { const px = x - 8.7 + i * 0.55, pz = z - 1.6 + j * 0.55; K.fine((i + j) % 2 ? [[px, y + 0.015, pz], [px + 0.22, y + 0.015, pz + 0.16]] : [[px + 0.22, y + 0.015, pz], [px, y + 0.015, pz + 0.16]]); }
        for (const s of [-1, 1]) { bx(K, C.concreteL, x, 0.12, z + s * (w / 2 + 0.2), L + 0.8, 0.12, 0.4, { edge: false }); bx(K, C.concreteL, x + s * (L / 2 + 0.2), 0.12, z, 0.4, 0.12, w, { edge: false }); for (let i = 0; i < 12; i++) bx(K, i % 2 ? C.dark : C.cYel, x - L / 2 + (i + 0.5) * L / 12, 0.3, z + s * (w / 2 + 0.28), L / 12, 0.26, 0.16, { edge: false }); }
        const s = z > m ? 1 : -1, px = x + 6.8, pz = m + s * 1.35; tube(K, [px, 0.2, pz], [px, 4.3, pz], 0.09, C.steelD); bx(K, C.dark, px, 3.9, pz + s * 0.1, 2.0, 0.8, 0.2); for (let i = 0; i < 5; i++) bx(K, C.cRed, px - 0.68 + i * 0.34, 3.9, pz + s * 0.22, 0.2, 0.42, 0.04, { edge: false }); bx(K, C.dark, px - 0.1, 2.5, pz, 0.36, 0.9, 0.3); for (const [k, c] of [[0.24, C.cRed], [-0.2, C.cGrn]]) K.add(G.cyl12, LM(c), { p: [px - 0.1, 2.5 + k, pz + s * 0.17], r: [Math.PI / 2, 0, 0], s: [0.13, 0.06, 0.13], edge: false });
    }
    bx(K, C.concrete, x, 0.32, m, 7.6, 0.36, 2.9); K.add(G.box, LM(C.offwhite), { p: [x, 1.9, m], s: [6.4, 2.8, 2.3] }); K.add(G.box, LM(C.roofD), { p: [x, 3.4, m], s: [7.6, 0.2, 3.3] }); bx(K, C.steelD, x + 3.22, 1.5, m, 0.08, 2.0, 0.9);
    for (const s of [-1, 1]) { for (const o of [-1.7, 0.6]) { bx(K, C.glass, x + o, 2.1, m + s * 1.17, 2.0, 1.2, 0.06); bx(K, C.silver, x + o, 1.44, m + s * 1.2, 2.1, 0.08, 0.14, { edge: false }); K.fine([[x + o, 1.5, m + s * 1.22], [x + o, 2.7, m + s * 1.22]]); } }
    bx(K, C.silver, x - 2.1, 3.85, m, 1.1, 0.7, 0.8); bx(K, C.glass, x - 3.22, 2.1, m, 0.06, 1.2, 1.5);
}
