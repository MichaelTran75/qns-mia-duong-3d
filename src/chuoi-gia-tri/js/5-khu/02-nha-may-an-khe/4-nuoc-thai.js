const COOL = [];
{
    const K = new Kit(), row = (x, z, n, s, hh) => { coolCells(K, x, z, n, s, hh); for (let i = 0; i < n; i++) if (n < 3 || i % 2) COOL.push([x - n * s / 2 + s * (i + 0.5), z, (hh || 5.6) + 1.6, s * 0.38]); };
    row(107, 168, 1, 17, 11); row(107, 196, 1, 17, 11); row(90, 137, 8, 6); row(84, 120, 4, 5.5);
    for (let i = 0; i < 6; i++) coolCells(K, 84, 156 + i * 9, 1, 7.4);
    pond(K, 88, 108, 84, 101, 0x24343c, 0, 3); for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) pond(K, 63 + i * 7.6, 69.6 + i * 7.6, 86 + j * 13, 97.4 + j * 13, PONDB, 0.42, 11 + i * 3 + j);
    hoLang(K, gStage[1]); pipeRun(K, 116, 92, 116, 160, 3.4, 2, C.cBlue);

    beLang(K, 200, 26, 7); oLoc(K, 166, 34, 16, 11, 5, 3); for (const z of [26, 33.5, 41]) oLoc(K, 127, z, 18, 5.6, 7, 2); whiteBlock(K, { x: 201, z: 40, w: 12, d: 8, h: 5 }, { bay: 4 }); whiteBlock(K, { x: 228, z: 27, w: 6, d: 14, h: 5 }, { along: 'z', bay: 5 });
    whiteBlock(K, { x: 72, z: 205, w: 20, d: 12, h: 6 }, { roof: GREY_R, bay: 5 }); for (const [x, z, s] of [[63, 138, 0.8], [63, 188, 0.9], [112, 214, 0.8], [66, 216, 0.8]]) tree(K, x, z, s);
    K.trang = AK_TRANG; K.flush(gStage[1]); pondFoam(gStage[1]);
}
