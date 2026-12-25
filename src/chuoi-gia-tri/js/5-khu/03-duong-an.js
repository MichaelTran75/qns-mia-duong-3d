function vacPan(K, x, z, r, h) {
    const y0 = 4.6; K.add(G.cyl, LM(C.offwhite), { p: [x, y0 + h / 2, z], s: [r, h, r] }); K.add(G.cone, LM(C.silver), { p: [x, y0 - 1.5, z], r: [Math.PI, 0, 0], s: [r, 3.0, r] }); K.add(G.dome, LM(C.white), { p: [x, y0 + h, z], s: [r, r * 0.6, r] });
    for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + 0.785, c = Math.cos(a) * r * 0.94, s = Math.sin(a) * r * 0.94; tube(K, [x + c, 0.2, z + s], [x + c, y0 + 1.2, z + s], 0.2, C.steelD); bx(K, C.concrete, x + c, 0.3, z + s, 0.9, 0.4, 0.9); }
    for (const t of [0.2, 0.55, 0.9]) K.add(G.torus, LM(C.silver), { p: [x, y0 + h * t, z], r: [Math.PI / 2, 0, 0], s: [r * 1.03, r * 1.03, 1] });
    for (const t of [0.35, 0.6]) K.add(G.cyl12, LM(C.steelD), { p: [x, y0 + h * t, z + r], r: [Math.PI / 2, 0, 0], s: [0.42, 0.24, 0.42] });
    tube(K, [x, y0 + h + r * 0.55, z], [x, y0 + h + r * 0.55 + 1.6, z], r * 0.3, C.silver); K.add(G.cyl, LM(C.steelD), { p: [x, y0 + h * 0.08, z], s: [r * 1.4, 0.2, r * 1.4], edge: false }); railRing(K, x, y0 + h * 0.08 + 0.1, z, r * 1.38, 1.0, 20);
}

function centrifuge(K, x, z) {
    bx(K, C.concrete, x, 0.35, z, 4.0, 0.5, 4.0); K.add(G.cyl, LM(C.white), { p: [x, 2.0, z], s: [1.6, 2.8, 1.6] }); K.add(G.torus, LM(C.silver), { p: [x, 3.3, z], r: [Math.PI / 2, 0, 0], s: [1.64, 1.64, 1] }); K.add(G.cyl, LM(C.steel), { p: [x, 3.5, z], s: [1.2, 0.25, 1.2] });
    K.add(G.cyl12, LM(C.cBlue), { p: [x, 4.7, z], s: [0.62, 2.1, 0.62] }); for (let k = 0; k < 10; k++) { const a = k * 0.6283; K.fine([[x + Math.cos(a) * 0.63, 3.8, z + Math.sin(a) * 0.63], [x + Math.cos(a) * 0.63, 5.6, z + Math.sin(a) * 0.63]]); }
    bx(K, C.silver, x, 1.0, z + 2.0, 1.8, 0.5, 1.2);
}

{
    const K = new Kit();
    const [AX, AZ] = NODE.rawSugar, [BX, BZ] = NODE.packSugar;

    padGrid(K, 2, 4, -11, -9, SAN);

    openShed(K, AX + 2, AZ - 24, 46, 22, 11, C.roof);
    sacks(K, AX - 16, AZ - 24, 4, 3, 3, C.sugar);
    sacks(K, AX + 14, AZ - 24, 3, 3, 2, C.offwhite);
    pile(K, AX - 4, AZ + 10, 18, 12.5, C.sugar, 34, C.sugarD);
    pile(K, AX + 22, AZ + 18, 8.5, 5.6, C.sugarD, 34);
    conveyor(K, AX - 30, AZ + 10, 3.0, AX - 8, AZ + 10, 14.5, 2.8, C.silver, 'sugar');
    pour(K, [AX - 7.2, 14.3, AZ + 10], 11.6, [3, 0], 'grain', 90, 1.3, 0.24, 13);
    rotaryDryer(K, AX + 25, AZ - 2.5, 11, 1.9);

    padGrid(K, 6, 8, -11, -9, SAN);
    hall(K, BX - 16, BZ - 16, 40, 30, 12, { sky: 3 });
    K.add(G.box, LM(C.fSugar), { p: [BX - 16, 13.4, BZ - 31.2], s: [16, 2.0, 0.4] });
    conveyor(K, BX + 4.2, BZ - 25, 2.0, BX + 14.6, BZ - 25, 2.0, 2.0, C.silver, 'bag'); K.add(G.box, LM(C.dark), { p: [BX + 4.1, 2.9, BZ - 25], s: [0.3, 2.6, 3.0] });
    pile(K, BX - 27.5, BZ + 27.5, 6.2, 4.4, C.rawSugar, 34, C.rawSugar); tank(K, BX - 30, BZ + 11, 3.2, 6.5, C.white, { bands: 2, open: 0xb98a4a, foam: C.sugarD }); pump(K, BX - 24.4, BZ + 14.6, 0);
    for (let i = 0; i < 3; i++) column(K, BX - 19 + i * 6.6, BZ + 9, 1.7, 13, i % 2 ? C.white : C.offwhite);
    for (let i = 0; i < 3; i++) vacPan(K, BX + 3.5 + i * 9.6, BZ + 9, 3.0, 6.2); pipeRun(K, BX - 22, BZ + 3.4, BX + 26, BZ + 3.4, 11.5, 3, C.silver);
    for (let i = 0; i < 5; i++) centrifuge(K, BX - 14 + i * 5, BZ + 19); conveyor(K, BX - 17, BZ + 23.6, 1.3, BX + 9.4, BZ + 23.6, 2.6, 1.8, C.silver, 'sugar');
    rotaryDryer(K, BX + 2, BZ + 30, 12, 1.5); silo(K, BX + 17.5, BZ + 24.5, 4.4, 10, C.sugar); silo(K, BX + 27.5, BZ + 24.5, 4.0, 9, C.sugar);
    sacks(K, BX + 27, BZ - 12, 3, 3, 3, C.sugar); sacks(K, BX - 14, BZ + 30, 3, 2, 2, C.offwhite);
    for (const [tx, tz, ts] of [[AX - 46, AZ - 34, 0.95], [AX + 44, AZ + 34, 0.9], [BX + 40, BZ - 30, 1.0], [BX - 44, BZ + 34, 0.9]]) tree(K, tx, tz, ts);
    K.flush(gStage[2]);
    const ld = makeLoader(); ld.position.set(AX + 22, 0.18, AZ + 29); gStage[2].add(ld);
    movers.push({ o: ld, k: 'shuttle', x0: AX + 16, x1: AX + 29, z: AZ + 29, sp: 4, p: 0 });
    const deliveryTruck = makeTruck(C.cBlue);
    deliveryTruck.position.set(BX + 21, 0.18, BZ - 25); gStage[2].add(deliveryTruck);
}
