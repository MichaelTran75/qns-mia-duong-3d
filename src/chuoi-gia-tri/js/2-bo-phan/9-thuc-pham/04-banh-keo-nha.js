function candyPlant(K, x, z) {
    plantYard(K, x, z, 140, 70, [[-62, 0.8], [-48, 0.7], [20, 0.75], [36, 0.8], [52, 0.7], [64, 0.8]]);
    const hall = { x: x + 1, z: z - 13, w: 86, d: 34, h: 9.5 }, store = { x: x + 57, z: z - 8, w: 20, d: 46, h: 12.5 };
    whiteBlock(K, hall, { along: 'x', twin: 3, vents: 6, bay: 6.4, roof: 0xb7a894, wall: 0xe9e2d0, rust: 0.05, doors: [0, 4] }); brandBand(K, hall, C.cRed); whiteBlock(K, store, { along: 'z', bay: 5.8, win: false, roof: 0xb7a894, wall: 0xe9e2d0, rust: 0.05, vents: 4 }); brandBand(K, store, C.cRed);
    plantSign(K, 'biscafun', 'BISCAFUN', '#c2362c', '#f6d36a', x + 6, 5.6, hall.z + hall.d / 2 + 0.2, 17);
    for (let i = 0; i < 6; i++) { const q = x - 30 + i * 11, h = 14.5 + (i % 2) * 1.2; tube(K, [q, 9.4, z - 13], [q, h, z - 13], 0.55, C.silver); K.add(G.cone, LM(C.steelD), { p: [q, h + 0.7, z - 13], s: [1.1, 0.7, 1.1] }); bx(K, C.concreteD, q, 10.3, z - 13, 2.2, 0.9, 2.2); }
    for (const [u, v] of [[-62, -24], [-53.5, -24], [-62, -14], [-53.5, -14]]) silo(K, x + u, z + v, 3.2, 10, C.offwhite); pipeRun(K, x - 57.6, z - 26, x - 57.6, z - 6, 6.2, 2, C.silver); tank(K, x - 60, z - 1.5, 3.2, 7, C.syrup, { bands: 2 }); tank(K, x - 52, z - 1.5, 3.2, 7, C.silver, { bands: 2 });
    turned(K, x - 52, z + 13.4, 0, k => twoStorey(k, 26, 9, 8, TILE)); conveyor(K, x + 22, z + 8.4, 2.0, x + 45.6, z + 8.4, 2.0, 2.0, C.silver, 'carton'); loadDock(K, x + 57, store.z + store.d / 2, 2, 7.4); coolCells(K, x + 34, z + 14.6, 2, 5.4);
    pallets(K, x + 12, z + 13.4, 5, 2, 3, KRAFT); pallets(K, x - 12, z + 13.4, 4, 2, 2, C.cYel); parkedVan(K, x + 53.4, z + 23.5, Math.PI / 2, C.cRed); parkedVan(K, x - 14, z + 25.4, 0, C.cRed);
}

function syrupPlant(K, x, z) {
    const hall = { x: x + 6, z: z - 5, w: 46, d: 20, h: 9 }; openShed(K, x - 54, z - 4, 26, 18, 6.5, C.roof); sacks(K, x - 60, z - 4, 4, 5, 3, 0xe9e6da); sacks(K, x - 48, z - 4, 4, 5, 2, 0xe9e6da);
    whiteBlock(K, hall, { along: 'x', twin: 2, vents: 4, bay: 5.8, rust: 0.02, doors: [3] }); brandBand(K, hall, C.fSugar); plantSign(K, 'nha-may-nha', 'NHÀ MÁY NHA', '#9c6b24', '#fff3d6', x + 6, 5.0, hall.z + hall.d / 2 + 0.2, 13);
    for (let i = 0; i < 3; i++) tank(K, x - 34 + i * 6.6, z - 9 + (i % 2) * 7.6, 2.8, 8.5, i % 2 ? C.silver : C.white, { bands: 3 }); for (let i = 0; i < 3; i++) column(K, x + 34 + i * 4.8, z - 9, 1.4, 14 - i * 1.6, i % 2 ? C.offwhite : C.silver);
    for (const [u, v] of [[51, -9], [61, -9], [56, 1]]) tank(K, x + u, z + v, 3.9, 8, C.syrup, { bands: 2 }); pipeRun(K, x + 31, z - 2.6, x + 52, z - 2.6, 4.6, 3, C.silver); pump(K, x + 36, z + 3, 0, C.cGrn); pump(K, x + 42, z + 3, 0);
    drums(K, x + 34, z + 9, 6, 3, C.cBlue, 2); parkedVan(K, x - 10, z + 11.5, 0, C.cYel); wallFence(K, [x - 68.6, z - 16], [x + 68.6, z - 16], 2, C.offwhite); for (const [u, s] of [[-66, 0.7], [-40, 0.65], [66, 0.7]]) tree(K, x + u, z + 12.6, s);
}
