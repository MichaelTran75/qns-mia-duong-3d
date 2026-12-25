{
    const K = new Kit(), S = SAN, SY = NHUA, zA = YARD.zb[1] + YARD.dir[1] * 20.4, zB = YARD.zb[0] + YARD.dir[0] * 20.4;

    padGrid(K, -5, -3, -8, 1, SY, true, PITS); padGrid(K, -3, 4, -8, 2, SY, true); padGrid(K, -5, 1, -11, -8, S, true); padGrid(K, 0, 5, 2, 6, SAN_D, true);
    for (const [a, b, c, e] of [[-5, -5, -11, 1], [-5, -3, 1, 1], [-3, -3, 1, 2], [-5, 1, -11, -11], [1, 1, -11, -8], [1, 4, -8, -8], [5, 5, 2, 6], [0, 5, 6, 6], [0, 0, 4, 6]]) bx(K, C.silver, (gx(a) + gx(b)) / 2, 0.16, (gz(c) + gz(e)) / 2, gx(b) - gx(a) + 0.4, 0.3, gz(e) - gz(c) + 0.4, { edge: false });

    YARD.zb.forEach((zb, i) => dumpBay(K, i)); yardFrame(K); weighbridge(K, CONG.x, CONG.zi, CONG.zj); publicRoad(K); caneGateway(K);

    const A = AK.epA, B = AK.epB, ad = AK.dauA, bd = AK.dauB;
    conveyor(K, -81, zB, 2.4, B.x - B.w / 2 + 3.4, zB, 7.4, 3.4, C.silver, 'cane'); conveyor(K, -81, zA, 2.6, ad.x - ad.w / 2 + 3, zA, 6.0, 3.6, C.silver, 'cane');
    cutHall(K, B.x, B.z, B.w, B.d, B.h, 5.2, -43, 10); millTandem(K, B.x - B.w / 2 + 6, zB, 6, 7.2, B.x + 9); conveyor(K, B.x + 9, zB, 4.8, B.x + B.w / 2 - 1, zB, 11.5, 3.0, C.silver, 'bagasse');
    longHall(K, A.x, A.z, A.w, A.d, A.h, { rise: 4.6, roof: GREY_R, rust: 0.3, soot: 0.8 }); bx(K, STRIP, A.x - A.w / 2 - 0.08, 8.6, A.z, 0.14, 7, 1.1);
    longHall(K, bd.x, bd.z, bd.w, bd.d, bd.h, { rise: 2.6, roof: GREY_R, soot: 0.55 }); longHall(K, ad.x, ad.z, ad.w, ad.d, ad.h, { rise: 2.4, roof: GREY_R, soot: 0.55 });
    for (const [h, zc] of [[bd, zB], [ad, zA]]) { bx(K, C.dark, h.x - h.w / 2 - 0.09, 4.2, zc, 0.2, 5.0, 5.2); bx(K, C.roofD, h.x - h.w / 2 - 1.0, 7.0, zc, 2.2, 0.16, 6.2); }

    whiteBlock(K, AK.cuoiEp, { along: 'x', mon: 0.62, rise: 1.2, doors: [2], soot: 0.55 }); whiteBlock(K, AK.loCu, { roof: GREY_R, rust: 0.3, soot: 0.8, wall: 0xcfd0ca, vents: 3 }); { const [x, z] = ak(AK_OLDSTACK[0], AK_OLDSTACK[1]); stack(K, x, z, AK_OLDSTACK[3], AK_OLDSTACK[2], null, 0x86624f); K.add(G.cyl, LM(RUSTR), { p: [x + 9, 6, z - 0.5], s: [2.8, 12, 2.8] }); K.add(G.dome, LM(RUST), { p: [x + 9, 12, z - 0.5], s: [2.8, 1.2, 2.8] }); railRing(K, x + 9, 12, z - 0.5, 2.7, 1.0, 20); ladder(K, x + 9, z - 0.5, 0.4, 12.4, 2.86, 2.2); }
    whiteBlock(K, AK.phuA, { roof: GREY_R, rust: 0.12, bay: 5 }); whiteBlock(K, AK.phuB, { roof: GREY_R, rust: 0.12, bay: 5.6, doors: [0, 0, 1] });
    { const b = AK.nhaXam; turned(K, b.x, b.z, Math.PI / 2, k => longHall(k, 0, 0, b.d, b.w, b.h, { rise: 3.4, roof: 0x7d8281, soot: 0.55, slats: true })); }
    turned(K, AK.hoaNghiem.x, AK.hoaNghiem.z, Math.PI, k => twoStorey(k, AK.hoaNghiem.w, AK.hoaNghiem.d, AK.hoaNghiem.h, 0x8a8f8e));

    const hz = 11.5, gX = AK.hanhLang.x, zL = AK.lo1.z - AK.lo1.d / 2 - 4.4, xe = AK.cuoiEp.x + AK.cuoiEp.w / 2, xn = AK.nhaXam.x;
    gallery(K, [xe, 13, hz], [xn - 3, 15, hz], 3.6, 3.2); whiteBlock(K, { x: xn, z: hz, w: 7, d: 7, h: 19 }, { bay: 3.5 }); gallery(K, [xe + 4, 12.6, hz - 1.8], [xe + 4, 12.6, zL], 3.2, 2.8); gallery(K, [xe + 2.4, 12.8, zL], [gX - 2, 13, zL], 3.4, 3);

    ongHoi(K, [[66, -50], [66, -38.5], [146, -38.5], [146, -74], [158, -74], [168, -81], [238, -81]], 7.2, 4, 0.78, C.silver, 1); ongHoi(K, [[187, 4], [214, 4], [221, 12], [221, 43.5], [249, 43.5]], 5, 2, 0.4, C.offwhite, 1);

    { const b = AK.khoDai; longHall(K, b.x, b.z, b.w, b.d, b.h, { rise: 2.4, roof: CREAM }); bx(K, 0xd2a63a, b.x - b.w / 2 - 0.09, 3.6, b.z, 0.14, 7.0, b.d * 0.62); bx(K, C.steelD, b.x - b.w / 2 - 0.17, 2.4, b.z, 0.12, 4.6, 5); }
    { const b = AK.nguyenLieu; turned(K, b.x, b.z, -Math.PI / 2, k => twoStorey(k, b.d, b.w - 2, b.h, 0x9fbfae, ['phong-nl', 'PHÒNG ĐẦU TƯ – NGUYÊN LIỆU'])); }
    for (let i = 0; i < 9; i++) (i % 3 ? tree(K, -14 + i * 10, 36.5, 0.75) : palm(K, -14 + i * 10, 36.5, 6.2)); for (const z of [36, 66]) tree(K, -40, z, 0.8);
    K.trang = AK_TRANG; K.flush(gStage[1]);
    haulFleet(gStage[0]); parkedTrucks(gStage[1], XE_CHO); vetBanh(gStage[1]);
}
