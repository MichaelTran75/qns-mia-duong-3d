function gardenHouse(K, o) {
    const R = seeded(o.seed), { w, d, col, san } = o, h = 3.5, door = [0x3f7a86, WOOD, 0x4f7f5a][Math.floor(R() * 3)];
    K.add(G.box, LM(col), { p: [0, h / 2 + 0.3, -d / 2], s: [w, h, d] }); bx(K, C.concrete, 0, 0.2, -d / 2 + 0.6, w + 0.8, 0.4, d + 2.6, { edge: undefined }); bx(K, 0x9a6a52, 0, 0.75, -d / 2, w + 0.06, 0.8, d + 0.06);
    if (o.tile) hipRoof(K, 0, h + 0.4, -d / 2, w, d, 2.1, o.rc, 0.7); else { tinRoof(K, 0, h + 0.3, -d / 2, w + 0.5, d + 0.8, 1.35, o.rc, true); for (const s of [-1, 1]) K.add(new THREE.CylinderGeometry(1, 1, 1, 3).rotateX(Math.PI / 2).rotateZ(Math.PI), LM(col), { p: [s * (w / 2 - 0.06), h + 0.62, -d / 2], r: [0, Math.PI / 2, 0], s: [d * 0.56, 0.85, 0.1] }); }

    K.add(G.box, rib(o.rc, 0.36, 0.25), { p: [0, h - 0.1, 1.05], r: [0.24, 0, 0], s: [w + 0.4, 0.07, 2.3] }); for (let i = 0; i < 4; i++) { const px = -w / 2 + 0.2 + (w - 0.4) * i / 3; bx(K, C.white, px, 1.65, 1.8, 0.24, 2.7, 0.24); }
    bx(K, door, 0, 1.6, 0.04, 1.9, 2.5, 0.12); for (const s of [-1, 1]) { bx(K, C.glass, s * 0.45, 2.1, 0.11, 0.62, 1.1, 0.05, { edge: false }); windowVN(K, s * w * 0.32, 1.95, 0, 1.4, 1.4, door); windowVN(K, s * w * 0.32, 1.95, 0, 1.4, 1.4, door); }
    for (const s of [-1, 1]) turned(K, s * w / 2, -d * 0.5, s * Math.PI / 2, k => windowVN(k, 0, 2.0, 0, 1.2, 1.2, door));
    if (o.bep) { const s = o.bep, bw = 3.4, cx = s * (w / 2 + bw / 2); K.add(G.box, LM(SIDE), { p: [cx, 1.35, -d * 0.62], s: [bw, 2.7, d * 0.72] }); K.add(G.box, rib(C.silver, 0.36, 0.4), { p: [cx + s * 0.15, 2.85, -d * 0.6], r: [0, 0, -s * 0.14], s: [bw + 0.7, 0.06, d * 0.86] }); waterTank(K, cx, 2.9, -d * 0.86, 0.85); }

    bx(K, 0xa9775f, 0, 0.1, san / 2 + 0.6, w + 1, 0.12, san - 0.8); for (let k = 1; k < w; k++) K.fine([[-w / 2 + k, 0.17, 1.1], [-w / 2 + k, 0.17, san]]);
    const e = w / 2 + 1.3 + (o.bep ? 1.4 : 0), g = 1.5; for (const s of [-1, 1]) { bx(K, col, s * (e + g) / 2, 0.55, san, e - g, 1.0, 0.18); for (let k = 0; k < 10; k++) K.rod([[s * (g + 0.2 + (e - g - 0.3) * k / 9), 1.05, san], [s * (g + 0.2 + (e - g - 0.3) * k / 9), 1.7, san]], 0.025, C.offwhite); K.rod([[s * g, 1.65, san], [s * e, 1.65, san]], 0.03, C.offwhite); bx(K, col, s * g, 1.15, san, 0.5, 2.3, 0.5); bx(K, C.white, s * g, 2.36, san, 0.7, 0.14, 0.7); K.add(G.sph, LM(C.white), { p: [s * g, 2.62, san], s: [0.2, 0.2, 0.2], edge: false }); bx(K, SIDE, s * e, 0.55, san / 2 - 1, 0.16, 1.0, san + 2); }
    for (const s of [-1, 1]) { for (let k = 0; k < 6; k++) K.rod([[s * (0.15 + k * 0.22), 0.25, san], [s * (0.15 + k * 0.22), 1.75, san]], 0.022, door); K.rod([[s * 0.1, 0.4, san], [s * 1.25, 0.4, san]], 0.03, door); K.rod([[s * 0.1, 1.6, san], [s * 1.25, 1.6, san]], 0.03, door); }
    for (let k = 0; k < 6; k++) if (R() < 0.8) potted(K, -w * 0.45 + w * 0.9 * k / 5, 0.16, san - 0.7, 1 + R() * 0.5);
}
