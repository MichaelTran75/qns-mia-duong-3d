{
    const K = new Kit(), CZ = NODE.city[1], X0 = gxRa(20), X1 = gxRa(24), XM = gxRa(22), HX = gxRa(21), EX = gxRa(23), RZ = CZ + 2;
    const DAT = 0xa38c6b; setKind('soil', DAT);
    const TIN = { bac: 0xc9ccca, xanh: 0x9cc5b0, do: 0x8a5044, lam: 0x7f9fb4 }, [KEM, VANG, NGOC, LAM, TRANG, HONG, CHANH] = PLASTER;
    padGrid(K, 16 + KHE, 20 + KHE, -1, 1, SAN); road(K, X0 + 0.5, X1 - 0.5, RZ, 7, 0.1);
    for (const s of [-1, 1]) { bx(K, 0xb58f78, XM, 0.16, RZ + s * 5.0, 138, 0.14, 2.6); for (let x = X0 + 2; x < X1 - 1; x += 1.5) K.fine([[x, 0.24, RZ + s * 3.8], [x, 0.24, RZ + s * 6.3]]); }

    const A = [
        [5.6, 2, VANG, 'tin', TIN.bac, C.cGrn, ['tap-hoa', 'TẠP HOÁ', '#b83226', '#fff3d6']], [5.0, 1, KEM, 'tin', TIN.do, C.cBlue, null], [5.2, 3, TRANG, 'flat', TIN.xanh, 0, ['nha-thuoc', 'NHÀ THUỐC', '#1f7a4d', '#ffffff']], [6.2, 2, NGOC, 'tin', TIN.xanh, C.cRed, null],
        [5.4, 2, HONG, 'flat', TIN.bac, 0, ['ca-phe', 'CÀ PHÊ', '#4b2e1e', '#f2dcae']], 2.6, [5.8, 1, LAM, 'tin', TIN.bac, C.cGrn, ['sua-xe', 'SỬA XE MÁY', '#1f4f8f', '#ffd94a']], [5.0, 3, KEM, 'flat', TIN.do, 0, null], [6.0, 2, CHANH, 'tile', TILE, 0, null], [5.4, 1, VANG, 'tin', TIN.xanh, C.cRed, ['pho-bo', 'PHỞ BÒ', '#f0c23a', '#8a1f16']], [5.2, 2, TRANG, 'tin', TIN.lam, C.cBlue, null], [5.4, 2, LAM, 'flat', TIN.bac, 0, null]
    ];
    const B = [
        [6.0, 1, KEM, 'tin', TIN.xanh, C.cRed, ['com-tam', 'CƠM TẤM', '#c8451f', '#fff1c9']], [5.4, 2, TRANG, 'flat', TIN.bac, 0, null], [6.2, 1, NGOC, 'tin', TIN.do, C.cBlue, null], 6.4, [5.6, 2, VANG, 'tin', TIN.bac, C.cGrn, ['may-do', 'MAY ĐO', '#7a3b6a', '#ffffff']], [6.0, 1, HONG, 'tin', TIN.bac, 0, null],
        2.6, [5.8, 1, CHANH, 'tin', TIN.xanh, C.cRed, ['rau-qua', 'RAU QUẢ', '#3f8f3a', '#ffffff']], [5.2, 2, LAM, 'flat', TIN.do, 0, null], [6.0, 1, TRANG, 'tin', TIN.lam, C.cGrn, null], 4.6, [5.6, 1, VANG, 'tin', TIN.do, C.cBlue, null]
    ];
    const D = [
        [5.2, 2, TRANG, 'flat', TIN.bac, 0, ['ngan-hang', 'NGÂN HÀNG', '#1c5a80', '#ffffff']], [5.6, 2, VANG, 'tin', TIN.do, C.cRed, null], [5.0, 3, LAM, 'flat', TIN.bac, 0, null], [5.8, 1, KEM, 'tin', TIN.xanh, C.cGrn, ['nuoc-mia', 'NƯỚC MÍA', '#3f8f3a', '#fff6c9']], [5.2, 2, NGOC, 'tile', TILE, 0, null], 2.6,
        [5.4, 2, KEM, 'tin', TIN.lam, C.cBlue, ['banh-mi', 'BÁNH MÌ', '#c8451f', '#ffe9b8']], [5.0, 3, HONG, 'flat', TIN.xanh, 0, null], [6.0, 1, CHANH, 'tin', TIN.bac, C.cRed, null], [5.2, 2, TRANG, 'tin', TIN.do, C.cGrn, null], [5.6, 2, VANG, 'flat', TIN.bac, 0, ['dien-may', 'ĐIỆN MÁY', '#d99f1e', '#26221c']], [5.2, 1, LAM, 'tin', TIN.xanh, 0, null]
    ];
    const face = [], row = (list, cx, zf, ry, d0, seed) => {
        const S = list.reduce((s, h) => s + (h.length ? h[0] : h), 0), sx = Math.cos(ry); let u = -S / 2;
        list.forEach((h, i) => {
            const w = h.length ? h[0] : h; u += w; if (!h.length) return; const x = cx + sx * (u - w / 2), d = d0 + ((i * 5) % 4) * 0.7;
            turned(K, x, zf, ry, k => tubeHouse(k, { w: w - 0.12, d, n: h[1], col: h[2], roof: h[3], rc: h[4], hien: h[5], bien: h[6], sau: (i * 3) % 4 < 2 ? 2.6 : 0, seed: seed + i * 31 })); face.push([x, zf + Math.cos(ry) * 0.2, h[1] > 1 ? 5.6 : 3.9, Math.cos(ry)]);
        });
    };
    row(A, HX, RZ - 6.4, 0, 13, 101); row(B, HX, RZ + 6.4, Math.PI, 8.6, 502); row(D, EX, RZ - 6.4, 0, 13, 907);

    for (const [x, w, d, col, rc, tile, bep, seed] of [[-24.5, 9, 6.2, KEM, TILE, true, 1, 11], [-7.5, 8.4, 5.8, NGOC, TIN.do, false, -1, 23], [9, 9.4, 6.2, TRANG, 0x8f4431, true, 0, 37], [25, 8.6, 5.8, LAM, TIN.bac, false, 1, 53]]) turned(K, HX + x, CZ + 27.6, 0, k => gardenHouse(k, { w, d, col, rc, tile, bep, san: 5, seed }));
    bx(K, DAT, HX, 0.14, CZ + 26.2, 69, 0.1, 13.6, { edge: false }); bx(K, DAT, XM, 0.14, CZ - 27.6, 139, 0.1, 9.6, { edge: false });
    bx(K, C.concreteL, XM, 0.13, CZ + 35, 139, 0.08, 3.4);
    for (const [x, z, n] of [[X0 + 22, CZ - 28, 5], [X0 + 63.5, CZ - 29.6, 3], [X0 + 35.2, CZ + 25.6, 3], [EX - 20, CZ - 28.6, 5], [EX + 14, CZ - 29, 4]]) for (let r = 0; r < n; r++) { bx(K, C.soilD, x + r * 1.25, 0.26, z, 0.85, 0.2, 5.2, { edge: false }); for (let k = 0; k < 9; k++) { const p = []; for (let i = 0; i < 6; i++) frond(p, x + r * 1.25, 0.34, z - 2.3 + k * 0.57, i * 1.05, 0.36, 0.3, 0.2, 0.13); leaves(K, p, r % 2 ? BANANA : C.green); } }

    const PX = Array.from({ length: 9 }, (_, i) => X0 + 3 + i * 16.75); PX.forEach((x, i) => streetPole(K, x, RZ - 4.2, 1, i === 1 || i === 6)); streetWires(K, PX, RZ - 4.2);
    for (const [x, z, y] of face) { const px = PX.reduce((a, b) => Math.abs(b - x) < Math.abs(a - x) ? b : a); serviceDrop(K, [px, 6.4, RZ - 4.2], [x, y, z]); }
    const RM = seeded(909); for (let i = 0; i < 28; i++) { const s = i % 2 ? 1 : -1; motorbike(K, X0 + 5 + i * 4.7 + RM() * 1.4, RZ + s * (4.9 + RM() * 0.5), Math.PI / 2 + (RM() - 0.5) * 0.5, [C.cRed, C.cBlue, C.dark, C.offwhite, 0x7c1f2c][i % 5]); }
    motorbike(K, HX - 15, RZ + 1.6, 0.03, C.cRed); motorbike(K, HX + 20, RZ - 1.6, Math.PI, C.cBlue); motorbike(K, EX + 4, RZ + 1.7, 0.02, C.dark);
    for (const [x, c] of [[-10.5, C.cRed], [-7.2, C.cGrn], [16.5, C.cBlue]]) cafe(K, HX + x, RZ - 5.0, c); cafe(K, EX - 12.5, RZ - 5.0, C.cGrn); cafe(K, EX + 8.4, RZ - 5.0, C.cYel);
    for (const [x, z, s] of [[X0 + 50.6, RZ + 10.5, 1.1], [X0 + 17.2, RZ + 10.5, 1.0], [X0 + 4, CZ - 27.5, 1.0], [X0 + 17, CZ - 29.5, 1.1], [X0 + 48, CZ - 29, 1.05], [XM - 5, CZ - 27, 0.95], [X0 + 37, CZ + 21.4, 0.85], [X0 + 53, CZ + 21.2, 0.8], [EX - 31, CZ - 28, 1.0], [EX - 6, CZ - 29.5, 1.1], [EX + 27, CZ - 28, 1.05], [EX - 32, CZ + 32, 0.8], [EX + 32.4, CZ + 32.4, 0.85], [EX - 7.6, CZ + 32.6, 0.75]]) tree(K, x, z, s);
    for (const [x, z, h] of [[X0 + 19.6, CZ + 31.6, 7.5], [X0 + 20.6, CZ + 29.6, 6.4], [X0 + 53.4, CZ + 31.4, 7.2], [XM - 1.8, CZ + 24, 6.4], [X0 + 32, CZ - 28, 8], [EX + 6, CZ - 28.4, 7.6], [EX + 32, CZ - 30, 6.8]]) palm(K, x, z, h);
    for (const [x, z, s] of [[X0 + 10.5, CZ - 29, 1.2], [X0 + 41, CZ - 29.6, 1.3], [X0 + 57, CZ - 28.4, 1.2], [X0 + 2.2, CZ + 27, 1.0], [X0 + 52.4, CZ + 26, 1.0], [X0 + 20, CZ + 24.6, 0.9], [EX - 27, CZ - 29.6, 1.2], [EX + 22, CZ - 29.6, 1.1]]) banana(K, x, z, s);

    openShed(K, EX - 20, CZ + 19.5, 22, 15, 4.6, TIN.do); const RS = seeded(415);
    for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) {
        const x = EX - 28.6 + i * 3.45, z = CZ + 14 + j * 3.7; bx(K, WOOD, x, 0.62, z, 2.4, 0.9, 1.5); for (let q = 0; q < 5; q++) K.add(G.box, LM([C.cRed, C.cYel, C.cGrn, C.leaf, C.brick, C.offwhite][Math.floor(RS() * 6)]), { p: [x - 0.9 + q * 0.45, 1.2, z + (RS() - 0.5) * 0.5], s: [0.38, 0.26, 0.9], edge: false });
        if (j % 2) bx(K, [C.cBlue, C.cRed, C.cGrn][i % 3], x, 2.5, z, 2.7, 0.06, 1.9, { r: [0.12, 0, 0], edge: undefined });
    }
    plantSign(K, 'cho', 'CHỢ', '#b83226', '#fff3d6', EX - 20, 6.0, CZ + 27.4, 7);
    const XU = { x: EX + 13.5, z: CZ + 19.5, w: 36, d: 15, h: 7.6 }; whiteBlock(K, XU, { along: 'x', vents: 4, bay: 5.2, roof: TIN.lam, rust: 0.12, doors: [2, 6] }); brandBand(K, XU, C.cBlue); plantSign(K, 'xuong-may', 'XƯỞNG MAY', '#1f4f8f', '#ffffff', EX + 17, 5.2, XU.z + XU.d / 2 + 0.2, 11);
    parkedVan(K, EX + 22, CZ + 30.6, 0, C.cBlue); for (let i = 0; i < 9; i++) motorbike(K, EX - 1.6 + i * 1.5, CZ + 30.2, Math.PI / 2, [C.dark, C.cRed, C.cBlue, C.offwhite][i % 4]); wallFan(K, EX + 31.66, 4.4, CZ + 16, [1, 0], 1.1); wallFan(K, EX + 31.66, 4.4, CZ + 23, [1, 0], 1.1);
    K.flush(gStage[3]);
}
