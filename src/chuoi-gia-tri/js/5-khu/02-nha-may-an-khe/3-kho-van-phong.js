{
    const K = new Kit(), RX = -64.5;

    for (const b of [AK.kho1, AK.kho2]) longHall(K, b.x, b.z, b.w, b.d, b.h, { rise: 6, roof: b === AK.kho2 ? 0xa6a89d : 0x9c9e92, soot: 0.4, tron: true });
    { const b = AK.kho1, p = Math.atan2(6, b.d / 2), m = rib(PALE_R, 0.62, 0.04); K.add(G.box, m, { p: [38, b.h + 3.24, b.z - b.d / 4], r: [-p, 0, 0], s: [54, 0.12, b.d / 2 + 0.4] }); K.add(G.box, m, { p: [48, b.h + 6.3, b.z], s: [68, 0.16, 3.4] }); }
    for (const x of [-47, -9, 30, 67]) { bx(K, C.silver, x, 5, AK.kho2.z + AK.kho2.d / 2 + 2, 8, 0.24, 4.6, { r: [0.08, 0, 0] }); for (const e of [-1, 1]) bx(K, C.steelD, x + e * 3.6, 2.4, AK.kho2.z + AK.kho2.d / 2 + 3.8, 0.22, 4.8, 0.22, { edge: false }); }

    const strip = (x0, x1, z0, z1) => { bx(K, C.road, (x0 + x1) / 2, 0.175, (z0 + z1) / 2, x1 - x0, 0.03, z1 - z0, { edge: false }); const v = z1 - z0 > x1 - x0, L = v ? z1 - z0 : x1 - x0; for (let t = 4; t < L - 4; t += 9) bx(K, C.white, v ? (x0 + x1) / 2 : x0 + t + 2, 0.194, v ? z0 + t + 2 : (z0 + z1) / 2, v ? 0.2 : 4, 0.012, v ? 4 : 0.2, { edge: false }); for (const s of [0, 1]) bx(K, C.concrete, v ? (s ? x1 : x0) : (x0 + x1) / 2, 0.24, v ? (z0 + z1) / 2 : (s ? z1 : z0), v ? 0.3 : L, 0.16, v ? L : 0.3, { edge: false }); };
    strip(RX - 4.5, RX + 4.5, -372, -62); strip(gx(-5), RX - 4.7, -171, -163); strip(RX + 4.7, 101.5, -221, -217.4); strip(97.5, 101.5, -268, -178);
    { const b = AK.vanPhong; turned(K, b.x + 3, b.z, -Math.PI / 2, k => millOffice(k, 0, 0, b.d, 13)); } turned(K, CONG.tuong, -167, -Math.PI / 2, k => millGate(k, 0, 0, 9));

    bx(K, 0x7c8a4d, -83, 0.2, -107, 26, 0.16, 20, { edge: false }); for (const s of [-1, 1]) { bx(K, C.silver, -83, 0.22, -107 + s * 10.1, 26.4, 0.24, 0.3, { edge: false }); bx(K, C.silver, -83 + s * 13.1, 0.22, -107, 0.3, 0.24, 20.4, { edge: false }); } for (const [x, z, s] of [[-91, -112, 1.5], [-82, -103, 1.7], [-74, -111, 1.3], [-88, -100, 1.1], [-75, -100, 1.2]]) tree(K, x, z, s); for (const z of [-124, -156]) araucaria(K, -99, z, 9);
    { const b = AK.nhaXe; turned(K, b.x, b.z, Math.PI / 2, k => openShed(k, 0, 0, b.d - 2, b.w - 3, b.h, PALE_R)); }

    for (const b of [AK.nhaDoA, AK.nhaDoB]) { K.add(G.box, LM(CREAM), { p: [b.x, b.h / 2, b.z], s: [b.w - 1.6, b.h, b.d - 1.6] }); turned(K, b.x, b.z, Math.PI / 2, k => prism(k, rib(0xa8524c, 0.62, 0.12, 0.3), wideRoof(b.w, 2.6), 0, b.h + 0.1, 0, b.d)); const n = Math.round(b.d / 5); for (const e of [-1, 1]) for (let i = 0; i < n; i++) bx(K, i % 3 === 1 ? 0x6b5a48 : C.glass, b.x + e * (b.w / 2 - 0.76), i % 3 === 1 ? 1.3 : 2.1, b.z - b.d / 2 + b.d * (i + 0.5) / n, 0.1, i % 3 === 1 ? 2.4 : 1.4, i % 3 === 1 ? 1.3 : 2, { edge: false }); }
    for (let i = 0; i < 10; i++) tree(K, -111, -190 - i * 18, 1.0); for (const [x, z, s] of [[-75, -242, 1.2], [-75, -262, 1.1], [-76, -298, 1.4], [-77, -312, 1.3], [-104, -238, 1.1]]) tree(K, x, z, s); for (const [x, z] of [[-90, -302], [-78, -318], [-96, -334], [-82, -352]]) tree(K, x, z, 1.1);
    K.trang = AK_TRANG; K.flush(gStage[1]);
}
