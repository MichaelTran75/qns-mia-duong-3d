{
    const K = new Kit(), B = AK.khoBa, L1 = AK.lo1, L2 = AK.lo2, T = AK.tuabin, H = AK.hanhLang, yG = 25, zG = L1.z - L1.d / 2 - 4.4;
    padGrid(K, 4, 10, -3, 2, SAN_D, true); padGrid(K, 4, 7, -8, -3, SAN, true);
    for (const [a, b, c, e] of [[10, 10, -3, 2], [5, 10, 2, 2], [7, 10, -3, -3], [7, 7, -8, -3], [4, 7, -8, -8]]) bx(K, C.silver, (gx(a) + gx(b)) / 2, 0.16, (gz(c) + gz(e)) / 2, gx(b) - gx(a) + 0.4, 0.3, gz(e) - gz(c) + 0.4, { edge: false });

    const P = AK.dongBa; pile(K, P.x - 4, P.z + 2, 19, 11, C.bagasse, 46, C.bagasseD); pile(K, P.x + 15, P.z - 10, 9, 5.5, C.bagasseD, 46); balerPress(K, 333, 32); for (let i = 0; i < 5; i++) for (let l = 0; l < (i % 2 ? 2 : 3); l++) bale(K, 322 + i * 5.2, 0.1 + l * 2.42, 20, 0, l % 2 ? C.bagasseD : C.bagasse);
    turned(K, B.x, B.z, Math.PI / 2, k => longHall(k, 0, 0, B.d, B.w, B.h, { rise: 3.6, roof: PALE_R, soot: 0.55 })); conveyor(K, P.x - 10, P.z - 15, 5, B.x + 4, B.z + B.d / 2 + 1, 10.5, 3, C.silver, 'bagasse');
    gallery(K, [B.x - 8, 11, zG], [L1.x + 10, yG, zG], 3.8, 3.2); gallery(K, [L1.x + 10, yG, zG], [L2.x - 12, yG, zG], 3.8, 3.2); gallery(K, [H.x, 12.4, 34], [H.x, 13, zG], 4, 3.4); gallery(K, [H.x, 13, zG], [L2.x - 13, yG - 1, zG], 3.4, 3);
    whiteBlock(K, { ...H, h: 8.5, d: 26, z: 20 }, { along: 'z', bay: 5.2 });

    [[L1, AK.bui1, AK_STACKS[0]], [L2, AK.bui2, AK_STACKS[1]]].forEach(([l, e, [sx, sz, r, h]]) => {
        boilerTower(K, l.x, l.z, l.w, l.d, l.h); precipitator(K, e); const [x, z] = ak(sx, sz), zi = l.z + l.d / 2, ze = e.z - e.d / 2 - 3.6, zo = e.z + e.d / 2 + 3.6;
        duct(K, [e.x, l.h * 0.5, zi - 3], [e.x, e.h * 0.68, ze], 4.4); duct(K, [e.x, e.h * 0.66, zo - 0.4], [x, 7, z - 2], 3.2, C.steel); idFan(K, x - 6.5, z - 3.4, 1.7, x, z); strakedStack(K, x, z, r, h);
    });
    { const s = K; whiteBlock(s, { x: 276, z: 27, w: 11, d: 14, h: 7 }, { bay: 4.5 }); pipeRun(s, 249, 43.5, 318, 43.5, 5, 3, C.silver); }

    stepHall(K, T, [8.5, 13, T.h], 6); whiteBlock(K, AK.tuabinPhu, { along: 'z', bay: 5 }); for (const l of [L1, L2]) pipeRun(K, l.x + 6, l.z - l.d / 2 + 2, l.x + 6, T.z + T.d / 2 - 2, 15, 2, C.silver);

    for (const z of [-65, -80.5]) coolCells(K, 340, z, 2, 14.6, 8, 0x77767a); for (const z of [-62, -70.5, -79]) { tank(K, 364, z, 3.2, 6, C.offwhite, { bands: 2 }); K.add(G.cyl, LM(C.dark), { p: [364, 7.1, z], s: [1.7, 1.2, 1.7] }); } whiteBlock(K, AK.khoiTrang, { bay: 5 }); { const b = AK.nhaDieuHanh; turned(K, b.x, b.z, Math.PI, k => twoStorey(k, b.w, b.d - 6, b.h, 0x8a8f8e)); }
    tank(K, 203, -12, 4, 12, C.offwhite, { bands: 3 }); tank(K, 197, -26, 2.2, 5, C.cBlue, { bands: 1 }); stack(K, 212, -6, 27, 1.3, null, 0xa7a68f); for (const [z, r, h, c] of [[-35, 2.6, 8, C.silver], [-27, 2.6, 8, C.silver], [-19.5, 1.7, 5, C.cBlue], [-13.5, 1.7, 5, C.cBlue], [-6, 2.6, 8, C.silver], [2, 2.6, 8, C.silver]]) tank(K, 228, z, r, h, c, { bands: 2 });

    ongHoi(K, [[140, -190], [170, -177], [189, -164], [203, -146], [207, -92]], 2.6, 2, 0.34, 0x3c3a38);
    const Q = AK.congVien, LOI = [[[198, -150], [212, -143], [220, -130], [232, -138], [248, -140], [259, -128], [267, -124], [277, -118]], [[206, -172], [213, -158], [212, -143], [206, -128], [210, -108]], [[248, -140], [254, -154], [268, -158], [277, -166]], [[232, -138], [230, -154], [238, -172]]], qz = Q.z, gr = 0x8f9c68; bx(K, gr, Q.x - 2, 0.2, qz, Q.w - 8, 0.14, Q.d - 6, { edge: false }); for (const at of LOI) loiDi(K, at, 2.0, 0.285);

    { const v = [[266, -150], [272, -146], [279, -148], [282, -141], [279, -133], [271, -131], [265, -135], [261, -142]].map(p => new THREE.Vector2(p[0], -p[1])), vien = new THREE.SplineCurve([...v, v[0]]).getPoints(48), V = (x, z) => new THREE.Vector2(x, -z);
        const mat = (pts, y, c) => K.add(new THREE.ShapeGeometry(new THREE.Shape(pts)).rotateX(-Math.PI / 2).toNonIndexed(), LM(c), { p: [0, y, 0], edge: false });
        mat(vien, 0.31, C.water); K.rod(vien.map(p => [p.x, 0.34, -p.y]), 0.22, C.silver); mat([V(246, -118), V(264, -116), V(251, -132)], 0.31, 0xe9e6da); mat([V(247, -118.6), V(262.4, -117), V(251.4, -130.4)], 0.34, 0x3a4a72);
        for (let i = 0; i < 5; i++) { const a = -2.5 + i * 0.42, r = 7.4 - Math.abs(i - 2) * 1.4; mat([V(253.4, -120.6), V(253.4 + Math.cos(a) * r, -120.6 + Math.sin(a) * r), V(253.4 + Math.cos(a + 0.18) * r, -120.6 + Math.sin(a + 0.18) * r)], 0.37, 0xe9e6da); } K.add(G.cyl, LM(0xe9e6da), { p: [253.4, 0.36, -120.4], s: [2.0, 0.1, 2.0], edge: false }); openShed(K, 232, -108, 20, 9, 4, PALE_R); }
    { const R = seeded(77); for (let i = 0; i < 70; i++) { const x = Q.x - Q.w / 2 + 6 + R() * (Q.w - 16), z = qz - Q.d / 2 + 6 + R() * (Q.d - 12); if (Math.hypot(x - 254, z + 122) < 13 || Math.hypot(x - 272, z + 141) < 13 || Math.hypot(x - 232, z + 108) < 14 || x < 210 || LOI.some(L => L.some((p, i) => i && Math.hypot((p[0] + L[i - 1][0]) / 2 - x, (p[1] + L[i - 1][1]) / 2 - z) < 6.5))) continue; i % 4 ? tree(K, x, z, 0.8 + R() * 0.6) : palm(K, x, z, 5 + R() * 2.5); } }

    {
        const V = AK.vuonCay, loi = [[104.5, -215], [114, -217], [124, -222], [131, -229]], nha = [[135, -229, 9, 7], [146, -236, 11, 8]], R = seeded(131), goc = [];
        bx(K, gr, V.x, 0.2, V.z, V.w, 0.14, V.d, { edge: false }); loiDi(K, loi, 1.8, 0.285); for (const [x, z, w, d] of nha) turned(K, x, z, -0.45, k => { k.add(G.box, LM(C.white), { p: [0, 1.7, 0], s: [w, 3.4, d] }); hipRoof(k, 0, 3.4, 0, w, d, 1.7, TILE, 0.9); for (const s of [-1, 1]) for (const v of [-0.28, 0, 0.28]) bx(k, v ? C.glass : 0x6b5a48, w * v, v ? 1.8 : 1.15, s * (d / 2 + 0.04), 1.1, v ? 1.2 : 2.1, 0.1, { edge: false }); });
        for (let i = 0; i < 420; i++) {
            const x = V.x - V.w / 2 + 4 + R() * (V.w - 8), z = V.z - V.d / 2 + 4 + R() * (V.d - 8), s = 1.15 + R() * 0.65;
            if (z > -200 && x > 136 || nha.some(n => Math.hypot(n[0] - x, n[1] - z) < 10) || loi.some(p => Math.hypot(p[0] - x, p[1] - z) < 5.5) || goc.some(q => Math.hypot(q[0] - x, q[1] - z) < 5.8)) continue; goc.push([x, z]); tree(K, x, z, s);
        }
    }

    const D = AK.san220, x0 = D.x - D.w / 2 + 4, x1 = D.x + D.w / 2 - 4, z0 = D.z - D.d / 2 + 4, z1 = D.z + D.d / 2 - 6; bx(K, 0x8b8a88, D.x, 0.2, D.z, D.w - 5, 0.12, D.d - 6, { edge: false });
    substation(K, x0 + 21, z1 - 16, 38, 25); substation(K, x0 + 62, z1 - 16, 38, 25); switchyard(K, x0 + 4, x0 + 38, z0 + 6, z0 + 34, 17); const OUT220 = switchyard(K, x0 + 45, x1 - 5, z0 + 6, z0 + 34, 17); sanThietBi(K, x0 + 6, x1 - 7, z0 + 10, z0 + 30);
    for (const [a, b] of [[[x0, z1], [x1, z1]], [[x1, z1], [x1, z0]], [[x1, z0], [x0, z0]], [[x0, z0], [x0, z1]]]) wallFence(K, a, b, 2.6, OCHRE);
    bx(K, C.dark, x0 + 8, 1.7, z1 + 0.5, 10.6, 2.9, 0.3); K.print(FACE, sign('san-220', g => { g.back('#1f2124'); g.text('SÂN PHÂN PHỐI 220 KV', -24, '#d9a94a', 42); g.text('NHÀ MÁY ĐIỆN SINH KHỐI AN KHÊ', 26, '#d9a94a', 34); }), { p: [x0 + 8, 1.75, z1 + 0.68], s: [10, 2.5, 1] });
    for (const [x, z, s] of [[322, 72, 0.9], [404, 74, 1], [404, 4, 0.9], [338, -88, 0.9], [300, -98, 0.9]]) tree(K, x, z, s); for (const x of [212, 226, 240, 254, 268, 282, 296]) araucaria(K, x, -98, 7);

    const HC = 30, ZL2 = gz(0) + 6.5, XD = gxRa(20) - 9, XG = gx(11) - 1, n = Math.round((XD - XG) / 105), PY = [[OUT220[2][0] + 34, OUT220[2][2] + 12], [420, -202], [434, -92], ...Array.from({ length: n + 1 }, (_, i) => [XG + (XD - XG) * i / n, ZL2])];
    const huong = (a, b) => { const x = b[0] - a[0], z = b[1] - a[1], L = Math.hypot(x, z); return [x / L, z / L]; };
    const COT = PY.map((p, i) => { const a = huong(PY[Math.max(0, i - 1)], PY[Math.max(1, i)]), b = huong(PY[Math.min(PY.length - 2, i)], PY[Math.min(PY.length - 1, i + 1)]), x = a[0] + b[0], z = a[1] + b[1], L = Math.hypot(x, z); return { p, t: [-z / L, x / L] }; });
    K.trang = AK_TRANG; for (const { p, t } of COT) turned(K, p[0], p[1], Math.atan2(-t[1], t[0]), k => pylon(k, 0, 0, HC)); K.flush(gStage[3]);
    const KW = new Kit(), TANG = [[HC * 0.68, 7.2], [HC * 0.88, 5.4]], ben = ({ p, t }, s, [y, w]) => [p[0] + s * t[0] * w * 0.46, y - 2.1, p[1] + s * t[1] * w * 0.46];
    for (let i = 1; i < COT.length; i++) for (const q of TANG) for (const s of [-1, 1]) wire(KW, ben(COT[i - 1], s, q), ben(COT[i], s, q), 1.2 + Math.hypot(PY[i][0] - PY[i - 1][0], PY[i][1] - PY[i - 1][1]) * 0.018);
    for (const s of [-1, 1]) wire(KW, OUT220[1 - s], ben(COT[0], s, TANG[0]), 1.2);
    KW.flush(gStage[3], 0.55);
}
