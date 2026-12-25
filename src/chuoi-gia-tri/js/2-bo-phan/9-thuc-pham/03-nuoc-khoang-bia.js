function drinkPlants(K, x, z) {
    plantYard(K, x, z, 140, 70, [[-62, 0.75], [-46, 0.8], [-30, 0.7], [14, 0.75], [30, 0.8], [62, 0.8]]); wallFence(K, [x - 4, z - 33], [x - 4, z + 19], 2.2, C.offwhite);

    const a = { x: x - 32, z: z - 13, w: 50, d: 30, h: 10 }; whiteBlock(K, a, { along: 'x', twin: 2, vents: 4, bay: 6.2, roof: 0x5f8fae, rust: 0.02, doors: [0, 2] }); brandBand(K, a, MINB); plantSign(K, 'thach-bich', 'THẠCH BÍCH', '#2f7fb0', '#ffffff', x - 38, 5.7, a.z + a.d / 2 + 0.2, 17);
    const wx = x - 63, wz = z - 24, P = (s, t, y) => [wx + s * (2.6 - y * 0.16), y, wz + t * (2.6 - y * 0.16)]; for (const s of [-1, 1]) for (const t of [-1, 1]) tube(K, P(s, t, 0.2), P(s, t, 13.5), 0.14, C.cBlue);
    for (let y = 1.5; y < 13; y += 2.3) for (const [s, t, u, v] of [[-1, -1, 1, -1], [1, -1, 1, 1], [1, 1, -1, 1], [-1, 1, -1, -1]]) { K.rod([P(s, t, y), P(u, v, y)], 0.07, C.cBlue); K.rod([P(s, t, y), P(u, v, Math.min(13.4, y + 2.3))], 0.05, C.cBlue); }
    tube(K, [wx, 0.2, wz], [wx, 14.6, wz], 0.3, C.silver); bx(K, C.concrete, wx, 0.4, wz, 6.4, 0.6, 6.4); K.add(G.cyl12, LM(C.cYel), { p: [wx, 14.2, wz], r: [Math.PI / 2, 0, 0], s: [0.9, 0.4, 0.9] }); tube(K, [wx, 1.4, wz + 0.2], [wx, 1.4, z - 9], 0.24, MINB);
    for (const v of [-6, 4.5]) tank(K, x - 63, z + v, 4.0, 10, C.white, { bands: 3 }); for (let i = 0; i < 3; i++) column(K, x - 53 + i * 5.4, z + 8, 1.35, 8.5, i % 2 ? MINB : C.silver); pipeRun(K, x - 58, z + 12, x - 38, z + 12, 3.8, 2, MINB);
    conveyor(K, x - 30, z + 6.4, 1.9, x - 10, z + 6.4, 1.9, 2.0, C.silver, 'crateB'); pallets(K, x - 17, z + 12.8, 6, 2, 3, MINB); parkedVan(K, x - 26, z + 25.4, 0, C.cBlue);

    const b = { x: x + 24, z: z - 16, w: 44, d: 26, h: 11.5 }, c = { x: x + 57, z: z - 15, w: 18, d: 28, h: 17 }; whiteBlock(K, b, { along: 'x', twin: 2, vents: 4, bay: 6.2, roof: GREY_R, rust: 0.02, doors: [0, 2] }); brandBand(K, b, BEERR); whiteBlock(K, c, { along: 'z', bay: 5.6, win: false, rust: 0.02 }); brandBand(K, c, BEERR);
    plantSign(K, 'dung-quat', 'BIA DUNG QUẤT', '#a63a28', '#f3cf5a', x + 22, 3.4, z + 17.8, 14); for (const s of [-1, 1]) tube(K, [x + 22 + s * 6, 0.2, z + 17.7], [x + 22 + s * 6, 1.8, z + 17.7], 0.16, C.steelD);
    bx(K, C.glass, c.x, 6.4, c.z + c.d / 2 + 0.34, 13.6, 10.4, 0.2); for (let i = 0; i <= 5; i++) bx(K, C.offwhite, c.x - 6.8 + i * 2.72, 6.4, c.z + c.d / 2 + 0.46, 0.16, 10.4, 0.12, { edge: false }); for (const y of [3, 6.4, 9.8]) bx(K, C.offwhite, c.x, y, c.z + c.d / 2 + 0.46, 13.6, 0.16, 0.12, { edge: false });
    for (const [u, v] of [[-4.4, -7], [4.4, -7], [0, 4]]) { K.add(G.cone, LM(COPPER), { p: [c.x + u, 19.6, c.z + v], s: [2.7, 3.2, 2.7] }); K.add(G.cyl, LM(COPPER), { p: [c.x + u, 22.2, c.z + v], s: [0.6, 3.4, 0.6] }); K.add(G.cone, LM(COPPER), { p: [c.x + u, 24.4, c.z + v], s: [1.0, 0.8, 1.0] }); }
    for (let i = 0; i < 5; i++) for (const v of [3.4, 11.6]) silo(K, x + 6 + i * 8, z + v, 3.0, 11, C.silver); pipeRun(K, x + 2, z + 7.5, x + 44, z + 7.5, 3.4, 3, C.silver); K.rod([[x + 3, 16.8, z + 3.4], [x + 41, 16.8, z + 3.4]], 0.2, C.silver); K.rod([[x + 3, 16.8, z + 11.6], [x + 41, 16.8, z + 11.6]], 0.2, C.silver);
    for (const v of [5, 13]) silo(K, x + 63, z + v, 2.9, 10, 0xc9b27a); coolCells(K, x + 53, z + 10, 2, 5.6);
    pallets(K, x + 54, z + 17.6, 4, 1, 3, C.cYel); parkedVan(K, x + 27, z + 25.4, 0, C.cRed);
}
