const STEAM_Z = 72;

{
    const GAPW = 5, L = gx(16) + 3, R = gxRa(20) - 3, line = (K, x0, x1, z, w, c) => K.add(G.box, LM(c), { p: [(x0 + x1) / 2, 0.115, z], s: [x1 - x0, 0.03, w], edge: false });
    const K = new Kit();

    arrowTo(K, [gxVao(-12) - 2, 10], [gxVao(-11) + 3, 10], 4.0, C.fCane);
    arrowTo(K, [gxVao(-9) + 3, 10], [-153, 10], GAPW, C.fCane);
    K.flush(gLink, 0);

    const KA = new Kit(), TX = gx(11), ZR = gz(-10.5);
    arrowTo(KA, [98, -340], [127, -340], 3.8, C.fSugar);
    arrowTo(KA, [203, -340], [267, -340], 3.4, C.fSugar);
    arrowTo(KA, [343, ZR], [R, ZR], GAPW, C.fSugar);
    arrowTo(KA, [322, -293], [322, -306.5], 3.4, C.rawSugar);
    [ZR, gz(-7) + 1.7, gz(-4) + 1.7].forEach((z, i) => elbowArrow(KA, [TX, z], [gx(12) - 3, gz([-7, -4, -1][i])], 3.4, C.fSugar));
    arrowTo(KA, [L, gz(-9.5)], [R, gz(-9.5)], GAPW, C.fSugar);
    KA.flush(gStage[2], 0);

    const KB = new Kit();
    arrowTo(KB, [118, 52], [308, 52], 3.8, C.fPower, true);
    arrowTo(KB, [413, gz(0.5)], [R, gz(0.5)], GAPW, C.fPower);
    KB.flush(gStage[3], 0);

    const KC = new Kit();
    arrowTo(KC, [238, 150], [267, 150], 3.8, C.fEth);
    arrowTo(KC, [343, 150], [gx(14) - 3, 150], 3.4, C.fEth);
    arrowTo(KC, [L, 150], [R, 150], GAPW, C.fEth);
    arrowTo(KC, [812 + RA, 150], [852 + RA, 150], 1.9, C.fEth, true);
    KC.flush(gStage[4], 0);

    const KD = new Kit(); arrowTo(KD, [L, gz(-7)], [R, gz(-7)], GAPW, C.fSoy); KD.flush(gStage[5], 0);

    const KE = new Kit(), z0 = gz(-3.5), z1 = gz(-1), z2 = gz(-2.5), X = gx(16 + KHE / 2);
    arrowTo(KE, [L, z0], [R, z0], GAPW, C.fDrink);
    line(KE, L, X + GAPW / 2, z1, GAPW, C.fDrink); elbowArrow(KE, [X, z1], [R, z2], GAPW, C.fDrink);
    KE.flush(gStage[6], 0);
}
