{
    const K = new Kit();
    const [MX, MZ] = NODE.molasses, [EX, EZ] = NODE.ethanol, [FX, FZ] = NODE.fuelOut;

    padGrid(K, 6, 8, 3, 5, SAN);
    fermenter(K, MX - 16, MZ - 10, 6.4, 15, C.molassesM);
    fermenter(K, MX + 2, MZ - 14, 5.4, 13, C.molasses);
    fermenter(K, MX - 6, MZ + 8, 6.0, 13, C.molasses, true);
    fermenter(K, MX + 14, MZ + 4, 5.0, 11, C.molassesM, true);
    pump(K, MX + 4, MZ + 17, 0, C.cGrn); pump(K, MX - 14, MZ + 17, 0);
    tank(K, MX + 22, MZ - 16, 3.0, 7, C.syrup, { bands: 1, ladder: false });
    pipeRun(K, MX - 20, MZ + 20, MX + 22, MZ + 20, 4.2, 3, C.silver);
    drums(K, MX - 26, MZ + 18, 3, 2, C.molassesM, 2);

    padGrid(K, 14, 16, 3, 5, SAN);
    column(K, EX - 12, EZ - 6, 2.6, 30, C.white);
    column(K, EX - 4, EZ - 10, 2.2, 25, C.offwhite);
    column(K, EX + 4, EZ - 4, 1.9, 20, C.offwhite);
    hall(K, EX - 16, EZ + 16, 24, 20, 10, { sky: 2, win: false });
    tank(K, EX + 16, EZ - 12, 4.6, 12, C.ethanol, { bands: 2 });
    tank(K, EX + 16, EZ + 2, 4.6, 12, C.ethanol, { bands: 2 });
    coolCells(K, EX + 26.2, EZ + 20, 1, 6); pump(K, EX + 9, EZ - 13, Math.PI / 2); pump(K, EX + 9, EZ + 3, Math.PI / 2, C.cGrn);
    hTank(K, EX + 6, EZ + 20, 16, 2.4, 0, C.white);
    stack(K, EX - 22, EZ - 14, 22, 1.1, C.fEth);
    pipeRun(K, EX - 12, EZ + 8, EX + 16, EZ + 8, 5.0, 3, C.silver);
    pipeRun(K, MX + 27, MZ - 13, EX - 28, EZ - 13, 4.6, 2, C.silver);

    padGrid(K, 16 + KHE, 18 + KHE, 3, 5, SAN);
    for (const s of [-1, 1]) for (let i = 0; i <= 8; i++) bx(K, C.sugar, FX - 26 + i * 6.5, 0.18, FZ + s * 24, 0.35, 0.04, 14, { edge: false });
    loadBay(K, FX, FZ);
    road(K, gxRa(20), gxRa(23), FZ, 9, 0.14);
    for (const [tx, tz, ts] of [[MX - 42, MZ - 32, 0.9], [MX + 40, MZ + 32, 0.95], [EX + 41, EZ - 30, 0.9], [FX + 41, FZ - 24, 1.0]]) tree(K, tx, tz, ts);
    K.flush(gStage[4]);

    const tk = makeTanker(C.syrup); tk.position.set(FX, 0.28, FZ + 2.2); gStage[4].add(tk);
    movers.push({ o: tk, k: 'shuttle', x0: FX - 12, x1: FX + 60, z: FZ, sp: 9, p: 0, laneOffset: 2.2 });
}
