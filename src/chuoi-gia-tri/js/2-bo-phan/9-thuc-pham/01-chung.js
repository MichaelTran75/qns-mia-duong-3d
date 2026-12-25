const SOYG = 0x2f7d5b, MINB = 0x3f86ad, BEERR = 0x9c3526, KRAFT = 0xb08a58, LAWN = 0x7f9150, COPPER = 0xb5703f;
setKind('gloss', SOYG, MINB, BEERR); setKind('metal', COPPER);

function brandBand(K, b, col) { const h = 0.95, y = b.h - 0.46; for (const s of [-1, 1]) { bx(K, col, b.x, y, b.z + s * (b.d / 2 + 0.16), b.w + 0.5, h, 0.2, { edge: undefined }); bx(K, col, b.x + s * (b.w / 2 + 0.16), y, b.z, 0.2, h, b.d + 0.5, { edge: undefined }); } }

function plantSign(K, key, text, bg, ink, x, y, z, w) { bx(K, C.steelD, x, y, z + 0.1, w + 0.5, w / 4 + 0.5, 0.3); K.print(FACE, sign(key, g => { g.back(bg); g.text(text, 2, ink, 78); }), { p: [x, y, z + 0.28], s: [w, w / 4, 1] }); }

function pallets(K, x, z, nx, nz, ny, col) {
    const R = rng(Math.round(Math.abs(x * 3 + z)) + 5);
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) {
        const px = x + (i - (nx - 1) / 2) * 3.1, pz = z + (j - (nz - 1) / 2) * 2.7, n = Math.max(1, ny - Math.floor(R() * 2)); bx(K, WOOD, px, 0.28, pz, 2.5, 0.2, 2.1, { edge: false });
        for (let l = 0; l < n; l++) { const y = 0.98 + l * 1.12; K.add(G.box, LM(col), { p: [px, y, pz], s: [2.34, 1.06, 1.96] }); for (const u of [-0.39, 0.39]) K.fine([[px + u, y - 0.53, pz + 0.99], [px + u, y + 0.53, pz + 0.99]]); K.fine([[px - 1.17, y, pz + 0.99], [px + 1.17, y, pz + 0.99]]); }
    }
}

function parkedVan(K, x, z, ry, col) {
    turned(K, x, z, ry, k => {
        bx(k, C.steelD, 0.35, 1.15, 0, 12.8, 0.45, 2.4); vehicleCab(k, 5.1, 1.4, 3.8, 2.95, 2.85, col); bx(k, C.offwhite, -1.5, 3.4, 0, 9, 3.6, 3.25); bx(k, C.silver, -1.5, 5.25, 0, 9.15, 0.14, 3.36);
        for (const s of [-1, 1]) { bx(k, col, -1.5, 2.65, s * 1.635, 8.8, 0.34, 0.04, { edge: false }); for (let i = 0; i < 15; i++) k.fine([[-5.65 + i * 0.59, 1.75, s * 1.64], [-5.65 + i * 0.59, 5.1, s * 1.64]]); bx(k, C.silver, -6.06, 3.4, s * 0.8, 0.1, 3.4, 1.53); for (const px of [5.15, -2.8, -4.5]) { k.add(G.cyl12, LM(C.dark), { p: [px, 0.92, s * 1.52], r: [Math.PI / 2, 0, 0], s: [0.92, 0.55, 0.92] }); k.add(G.cyl12, LM(C.silver), { p: [px, 0.92, s * 1.82], r: [Math.PI / 2, 0, 0], s: [0.45, 0.06, 0.45], edge: false }); } }
    });
}

function loadDock(K, x, z, n, bay) {
    const L = n * bay; bx(K, C.concreteD, x, 0.6, z + 1.1, L, 1.0, 2.2); bx(K, C.roof, x, 5.6, z + 2.2, L + 1.6, 0.22, 4.6, { r: [0.1, 0, 0], edge: undefined });
    for (let i = 0; i < n; i++) { const q = x - L / 2 + bay * (i + 0.5); bx(K, C.dark, q, 3.0, z + 0.14, 3.9, 3.9, 0.16); bx(K, C.silver, q, 3.0, z + 0.24, 3.2, 3.4, 0.1); for (let y = 1.6; y < 4.6; y += 0.42) K.fine([[q - 1.6, y, z + 0.3], [q + 1.6, y, z + 0.3]]); for (const s of [-1, 1]) bx(K, C.cYel, q + s * 1.9, 1.0, z + 2.24, 0.24, 0.6, 0.1, { edge: false }); }
    for (let i = 0; i <= n; i++) tube(K, [x - L / 2 + bay * i, 7.3, z], [x - L / 2 + bay * i, 5.5, z + 4.2], 0.08, C.steelD);
}

function plantYard(K, x, z, w, d, trees) {
    bx(K, C.road, x, 0.18, z + d / 2 - 9.5, w - 3, 0.04, 9, { edge: false }); for (let i = 0; i < Math.floor((w - 12) / 6); i++) bx(K, C.white, x - w / 2 + 8 + i * 6, 0.215, z + d / 2 - 9.5, 2.6, 0.03, 0.22, { edge: false });
    bx(K, LAWN, x, 0.2, z + d / 2 - 2.6, w - 5, 0.16, 2.8, { edge: false }); bx(K, C.silver, x, 0.22, z + d / 2 - 4.2, w - 5, 0.24, 0.26, { edge: false });
    for (const [u, s] of trees) tree(K, x + u, z + d / 2 - 2.6, s); wallFence(K, [x - w / 2 + 1.4, z - d / 2 + 1.6], [x + w / 2 - 1.4, z - d / 2 + 1.6], 2.2, C.offwhite);
    for (const s of [-1, 1]) wallFence(K, [x + s * (w / 2 - 1.4), z - d / 2 + 1.6], [x + s * (w / 2 - 1.4), z + d / 2 - 15.5], 2.2, C.offwhite);
}
