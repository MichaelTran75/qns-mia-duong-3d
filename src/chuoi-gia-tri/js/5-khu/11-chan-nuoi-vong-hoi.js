function cow(k, spots, seed) {
    const R = rng(seed), hide = LM(0xf1ece1), dark = LM(spots), S = (c, p, s) => k.add(G.sph, c, { p, s, edge: false });
    S(hide, [0, 1.05, 0], [0.88, 0.44, 0.4]); S(hide, [0.55, 1.12, 0], [0.42, 0.42, 0.36]); S(hide, [-0.62, 1.12, 0], [0.4, 0.4, 0.37]);
    for (let i = 0; i < 6; i++) { const u = -0.8 + i * 0.32 + R() * 0.1, s = i % 2 ? 1 : -1; S(dark, [u, 1.2 + R() * 0.12, s * (0.17 + R() * 0.05)], [0.2 + R() * 0.08, 0.24, 0.2]); }
    for (const [x, z] of [[0.62, 0.2], [0.55, -0.2], [-0.72, 0.2], [-0.64, -0.2]]) { tube(k, [x, 0.95, z], [x, 0.06, z], 0.085, 0xe4ddcd); k.add(G.cyl12, LM(C.dark), { p: [x, 0.06, z], s: [0.1, 0.12, 0.1], edge: false }); }
    tube(k, [0.8, 1.2, 0], [1.18, 1.36, 0], 0.2, 0xf1ece1); S(dark, [1.3, 1.36, 0], [0.27, 0.17, 0.16]); S(LM(0xd9a59a), [1.52, 1.3, 0], [0.1, 0.11, 0.13]);
    for (const s of [-1, 1]) { S(dark, [1.12, 1.48, s * 0.24], [0.07, 0.06, 0.15]); tube(k, [1.18, 1.5, s * 0.1], [1.2, 1.66, s * 0.16], 0.028, 0xd8cba8); }
    S(LM(0xe3b3a6), [-0.42, 0.66, 0], [0.24, 0.14, 0.2]); tube(k, [-1.0, 1.26, 0], [-1.1, 0.6, 0.04], 0.03, 0xe4ddcd);
}

{
    const K = new Kit(), X = gxRa(21), Z = gz(6.5); padGrid(K, 16 + KHE, 18 + KHE, 6, 7, 0xcfc69c);
    openShed(K, X - 20, Z - 5, 25, 16, 6.5, C.roofD); sacks(K, X - 25, Z - 5, 3, 3, 3, 0xd9b777); sacks(K, X - 15, Z - 5, 3, 3, 2, C.molassesM);
    bx(K, C.concreteD, X + 14, 0.8, Z - 2, 34, 1.3, 2.6, { edge: undefined }); bx(K, C.molasses, X + 14, 1.42, Z - 2, 33, 0.12, 1.9, { edge: false }); for (let i = 0; i < 60; i++) K.add(G.box, LM(i % 2 ? C.bagasse : C.stubble), { p: [X - 2 + (i * 7.3 % 32), 1.55, Z - 2 + ((i * 3.7 % 1.8) - 0.9)], r: [0, i, 0], s: [0.9, 0.12, 0.18], edge: false });
    const put = (x, z, ry, s, c, n) => placed(K, new THREE.Matrix4().compose(new THREE.Vector3(x, 0.16, z), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), ry), new THREE.Vector3(s, s, s)), k => cow(k, c, n));
    [0, 1, 2, 3].forEach(i => put(X + 3 + i * 8, Z + 4.6 + (i % 2) * 0.8, Math.PI / 2 + (i - 1.5) * 0.08, 2.9, i % 2 ? 0x6b4a33 : 0x3c3632, 5 + i)); [0, 1, 2].forEach(i => put(X + 6 + i * 9, Z - 8.6, -Math.PI / 2 + (i - 1) * 0.1, 2.9, i % 2 ? 0x3c3632 : 0x8a5a38, 11 + i)); put(X - 20, Z + 10, 0.3, 2.9, 0x6b4a33, 21); put(X - 9, Z + 9.6, 2.6, 2.6, 0x3c3632, 23);
    for (const s of [-1, 1]) for (const y of [1.2, 2.3]) rod(K, [X - 33, y, Z + s * 16], [X + 33, y, Z + s * 16], 0.12, 0x9c8361); for (const s of [-1, 1]) for (let i = 0; i <= 11; i++) rod(K, [X - 33 + i * 6, 0.1, Z + s * 16], [X - 33 + i * 6, 2.8, Z + s * 16], 0.17, 0x8a7355);
    elbowArrow(K, [gx(7), gz(5) + 3], [gxRa(20) - 3, Z], 3.4, C.fEth); K.flush(gStage[4]);
}

{ const K = new Kit(); arrowTo(K, [306, STEAM_Z], [116, STEAM_Z], 3.4, C.fPower, true); K.flush(gStage[3], 0); }
