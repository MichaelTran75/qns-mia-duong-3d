function soyPlant(K, x, z) {
    plantYard(K, x, z, 140, 70, [[-64, 0.8], [-50, 0.7], [-36, 0.8], [36, 0.75], [50, 0.8], [64, 0.75]]);
    const hall = { x: x + 5, z: z - 12, w: 66, d: 36, h: 11.5 }, tower = { x: x - 37, z: z - 13, w: 16, d: 30, h: 21 }, store = { x: x + 54, z: z - 9, w: 24, d: 46, h: 18 };
    whiteBlock(K, hall, { along: 'x', twin: 3, vents: 6, bay: 6.6, rust: 0.02, doors: [0, 3, 0, 0] }); brandBand(K, hall, SOYG);
    whiteBlock(K, tower, { along: 'z', bay: 5, mon: 0.6, rust: 0.02 }); brandBand(K, tower, SOYG); whiteBlock(K, store, { along: 'z', win: false, bay: 5.8, rust: 0.02, vents: 4 }); brandBand(K, store, SOYG);
    plantSign(K, 'vinasoy', 'VINASOY', '#2f7d5b', '#ffffff', x - 12, 7.6, hall.z + hall.d / 2 + 0.2, 17);

    for (const u of [-61, -51.5]) for (const v of [-24, -13.5]) silo(K, x + u, z + v, 3.9, 11.5, C.offwhite); bx(K, SOYG, x - 56.2, 12.5, z - 18.8, 1.7, 25, 1.7); ladder(K, x - 56.2, z - 18.8, 0.4, 24.5, 1.1, 1.57); conveyor(K, x - 56, z - 18.8, 24.4, x - 45, z - 18.8, 22.2, 1.5, C.silver, 'sugar');
    { const b = { x: x - 57, z: z + 3, w: 17, d: 11, h: 7 }; whiteBlock(K, b, { along: 'x', bay: 4.2, doors: [2], rust: 0.02 }); brandBand(K, b, SOYG); }

    for (let i = 0; i < 3; i++) tank(K, x - 42 + i * 7.4, z + 12, 2.7, 9, i % 2 ? C.white : C.silver, { bands: 3 }); pipeRun(K, x - 45, z + 7.6, x - 22, z + 7.6, 5.4, 3, C.silver); stack(K, x - 26, z - 25, 19, 0.8, SOYG); pump(K, x - 38, z + 16.4, 0, C.cGrn); pump(K, x - 31, z + 16.4, 0);

    conveyor(K, x + 14, z + 9.4, 2.2, x + 41.4, z + 9.4, 2.2, 2.2, C.silver, 'carton'); loadDock(K, x + 54, store.z + store.d / 2, 3, 6.6); coolCells(K, x + 24, z + 15.6, 3, 5.4); pallets(K, x + 4, z + 14.5, 4, 2, 2, KRAFT);
    parkedVan(K, x + 47.4, z + 23.5, Math.PI / 2, SOYG); parkedVan(K, x + 6, z + 25.4, 0, SOYG);
    turned(K, x - 14, z + 15.6, 0, k => twoStorey(k, 19, 8, 7.6, 0x9fbfae));
}
