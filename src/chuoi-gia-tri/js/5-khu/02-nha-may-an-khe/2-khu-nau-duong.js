{
    const K = new Kit();
    whiteBlock(K, AK.nauTay, { along: 'z', mon: 0.8, rise: 3.0, twin: 1, vents: 5, doors: [0, 2] }); whiteBlock(K, AK.nauDoi, { along: 'z', twin: 2, rise: 1.8, mon: 0.6 }); whiteBlock(K, AK.nauGiua, { along: 'z', twin: 3, rise: 1.0, vents: 6, doors: [2, 4] });
    whiteBlock(K, AK.nauBac, { along: 'x', rise: 1.8, mon: 0.7, doors: [2, 3] }); whiteBlock(K, AK.nauCao, { rise: 1.0, vents: 5 }); whiteBlock(K, AK.nauXam, { roof: GREY_R, rust: 0.15, rise: 1.4, mon: 0.5, doors: [0, 3] });
    whiteBlock(K, AK.nauHoi, { rise: 0.6, vents: 6 }); whiteBlock(K, AK.nauDong, { along: 'x', twin: 2, rise: 1.6, vents: 5, doors: [0, 6] }); whiteBlock(K, AK.nauPhu, { roof: GREY_R, along: 'z' });

    { const b = AK.nauHoi; for (let i = 0; i < 4; i++) { const x = b.x - 12 + i * 8; K.add(G.cyl, LM(C.offwhite), { p: [x, b.h + 1.5, b.z + 4], s: [1.7, 3, 1.7] }); K.line(ring(x, b.h + 3, b.z + 4, 1.72, 24)); K.add(G.cyl, LM(C.dark), { p: [x, b.h + 2.96, b.z + 4], s: [1.45, 0.12, 1.45], edge: false }); } }

    const n = AK.nauXam, q = AK.nauBac; pipeRun(K, n.x + n.w / 2 + 4, -62, 138, -62, 8.4, 4, C.silver); pipeRun(K, 57, -160, 57, -215, 6, 3, C.silver);
    for (const [x, z, r, h, c] of [[70, -58, 2.6, 17, C.white], [78, -58, 2.6, 17, C.offwhite], [86, -58, 2.3, 15, C.white], [94, -58, 2.3, 15, C.offwhite]]) column(K, x, z, r, h, c); for (const x of [104, 113, 122]) tank(K, x, -58, 3.4, 8, C.white, { bands: 2 }); for (const x of [72, 90, 108]) pump(K, x, -65.5, 0);

    const c = AK.cao, s = AK.caoNam, t = AK.thapThang; turned(K, c.x, c.z, -Math.PI / 2, k => tierHall(k, c.d, c.w, c.h));
    turned(K, s.x, s.z, -Math.PI / 2, k => { longHall(k, 0, 0, s.d, s.w, s.h, { rise: 11.5, roof: GREY_R }); for (const e of [-1, 1]) for (let i = 0; i < 12; i++) { const x = -s.d / 2 + s.d * (i + 0.5) / 12; bx(k, 0x3d464c, x, s.h - 1.9, e * (s.w / 2 + 0.08), 3.6, 1.6, 0.16); for (const v of [-0.9, 0, 0.9]) bx(k, C.offwhite, x + v, s.h - 1.9, e * (s.w / 2 + 0.17), 0.1, 1.6, 0.06, { edge: false }); } });
    K.add(G.box, clad(WHT), { p: [t.x, t.h / 2, t.z], s: [t.w, t.h, t.d] }); bx(K, GREY_R, t.x - 0.6, t.h + 0.5, t.z, t.w + 1.8, 0.24, t.d + 1, { r: [0, 0, 0.1], edge: undefined }); turned(K, t.x, t.z, -Math.PI / 2, k => { for (const u of [-0.2, 0.2]) slot(k, t.d * u, 2, t.h - 2.5, t.w / 2, 0.95, 1); }); turned(K, t.x, t.z, Math.PI, k => slot(k, 0, 2, t.h - 2.5, t.d / 2, 0.95, 1));
    whiteBlock(K, AK.phuTruoc, { along: 'z', roof: ROOF_L, rise: 0.8, bay: 5, doors: [0, 0, 0, 2] }); { const b = AK.phuNgoai; whiteBlock(K, b, { along: 'z', roof: ROOF_L, rise: 0.8, win: false, bay: 6 }); turned(K, b.x, b.z, -Math.PI / 2, k => { for (let i = 0; i < 6; i++) slot(k, -b.d / 2 + b.d * (i + 0.5) / 6, 0.8, b.h - 2.4, b.w / 2 + 0.05, 0.95, 1); }); }

    const gX = AK.phuTruoc.x - AK.phuTruoc.w / 2 - 3; bx(K, C.concreteL, gX, 0.24, -100, 3.6, 0.3, 38, { edge: false }); bx(K, 0x6f7f45, gX, 0.32, -100, 3.0, 0.3, 37.4, { edge: false }); for (let i = 0; i < 7; i++) (i % 3 === 1 ? araucaria(K, gX, -84 - i * 5.4, 9) : palm(K, gX, -84 - i * 5.4, 4.6)); for (const z of [-126, -140, -152]) araucaria(K, AK.phuNgoai.x - AK.phuNgoai.w / 2 - 2.6, z, 11);

    for (const [i, [tx, tz, r, h]] of AK_TANKS.entries()) { const [x, z] = ak(tx, tz); rustTank(K, x, z, r, h, i * 1.7 + 0.4); }
    gallery(K, [23, 7, -152], [23, 8, -222], 3.4, 2.8); gallery(K, [AK.caoNam.x + AK.caoNam.w / 2, 8.6, -200], [21.2, 8.6, -200], 3, 2.6);
    for (const [x, z, k] of [[115, -168, 0.9], [150, -176, 1.1], [163, -182, 1], [178, -168, 1], [186, -100, 0.9], [188, -130, 1.0], [30, -178, 0.8], [104, -222, 1], [128, -240, 1.1], [160, -246, 1], [142, -214, 0.9]]) tree(K, x, z, k);
    K.trang = AK_TRANG; K.flush(gStage[1]);
}
