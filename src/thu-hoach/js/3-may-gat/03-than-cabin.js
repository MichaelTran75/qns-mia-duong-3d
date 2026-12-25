const CAB = new THREE.Group(), ANT = new THREE.Group(), PIPE = new THREE.Group();

{
    const P = new Part();
    for (const s of [-1, 1]) {
        P.plate(MAT.paint, [[2.92, 0.95], [2.92, 1.98], [2.2, 2.08], [1.05, 2.08], [1.05, 1.2], [1.5, 0.82], [2.35, 0.5], [2.7, 0.5]], s * 0.60, 0.02, 0.006);
        P.bolts(MAT.bolt, [[2.8, 1.1], [2.8, 1.45], [2.8, 1.85], [2.3, 1.98], [1.7, 1.98], [1.15, 1.98], [1.15, 1.5]].map(p => [p[0], p[1], s * 0.612]), [0, 0, s], 0.013);
        P.box(MAT.paint, 1.98, 1.42, s * 0.62, 0.72, 0.5, 0.03, null, 0.02); P.box(MAT.dark, 1.72, 1.42, s * 0.645, 0.03, 0.12, 0.03);
        P.geo(MAT.warn, new THREE.PlaneGeometry(0.13, 0.17), [2.62, 1.3, s * 0.616], [0, s > 0 ? 0 : Math.PI, 0]);
        P.rod(MAT.frame, [2.75, 0.9, s * 0.72], [2.75, 1.85, s * 0.72], 0.05, 0.05);
    }
    P.box(MAT.paint, 2.0, 2.09, 0, 1.9, 0.05, 1.24, null, 0.02); P.box(MAT.frame, 2.86, 1.86, 0, 0.12, 0.16, 1.3, null, 0.03);
    P.geo(MAT.hazard, new THREE.PlaneGeometry(1.2, 0.12), [2.925, 1.86, 0], [0, Math.PI / 2, 0]);

    for (const s of [-1, 1]) { P.box(MAT.dark, 1.75, 2.1, s * 0.94, 1.7, 0.035, 0.42, null, 0.01); for (let i = 0; i < 12; i++) P.box(MAT.steel, 0.97 + i * 0.142, 2.122, s * 0.94, 0.02, 0.012, 0.4, null, 0.003); for (const x of [1.0, 1.75, 2.5]) P.rod(MAT.frame, [x, 2.08, s * 0.72], [x, 1.88, s * 1.1], 0.02, 0.02, 10); }
    for (const y of [2.62, 3.02]) P.tube(MAT.dark, [[0.92, y, -1.13], [1.6, y, -1.13], [2.48, y, -1.13], [2.6, y, -1.05]], 0.017, 30, 10); for (const x of [0.95, 1.7, 2.45]) P.rod(MAT.dark, [x, 2.1, -1.13], [x, 3.02, -1.13], 0.017, 0.017, 10);
    for (const z of [-1.2, -1.2]) for (const x of [0.62, 0.92]) P.rod(MAT.frame, [x, 0.62, z], [x, 2.12, z + 0.08], 0.018, 0.018, 10); for (let i = 0; i < 5; i++) P.box(MAT.frame, 0.77, 0.7 + i * 0.32, -1.2 + i * 0.017, 0.3, 0.025, 0.1, null, 0.006);
    P.build(H);

    CAB.position.set(1.95, 2.05, 0); H.add(CAB); const vao = p => p.base = new THREE.Matrix4().makeTranslation(-1.95, -2.05, 0);

    const C = new Part(), x0 = 1.18, x1 = 2.72, y0 = 2.13, y1 = 3.66, w = 0.62; vao(C);
    C.box(MAT.paintS, (x0 + x1) / 2, y0 + 0.1, 0, x1 - x0, 0.2, w * 2, null, 0.05);
    for (const s of [-1, 1]) { C.rod(MAT.dark, [x1 - 0.04, y0 + 0.16, s * (w - 0.03)], [x1 + 0.12, y1, s * (w - 0.03)], 0.03, 0.03, 12); C.rod(MAT.dark, [x0 + 0.05, y0 + 0.16, s * (w - 0.03)], [x0 + 0.08, y1, s * (w - 0.03)], 0.04, 0.04, 12); C.rod(MAT.dark, [x0 + 0.62, y0 + 0.16, s * w], [x0 + 0.66, y1, s * w], 0.025, 0.025, 12); C.box(MAT.dark, 2.0, y1 - 0.02, s * (w - 0.03), 1.5, 0.05, 0.06, null, 0.015); C.box(MAT.dark, 1.95, y0 + 0.22, s * (w - 0.02), 1.5, 0.05, 0.05, null, 0.012); }
    C.box(MAT.dark, x1 + 0.1, y1 - 0.02, 0, 0.06, 0.06, w * 2, null, 0.015);
    C.box(MAT.white, 2.0, y1 + 0.09, 0, 1.86, 0.16, w * 2 + 0.14, null, 0.07); C.box(MAT.white, 1.72, y1 + 0.2, 0, 1.0, 0.12, 0.9, null, 0.05); for (let i = 0; i < 9; i++) C.box(MAT.dark, 1.3 + i * 0.1, y1 + 0.2, 0.455, 0.05, 0.07, 0.012, null, 0.004);
    for (const z of [-0.5, -0.3, 0.3, 0.5]) { C.box(MAT.dark, 2.93, y1 + 0.08, z, 0.05, 0.11, 0.16, null, 0.02); C.box(MAT.lamp, 2.955, y1 + 0.08, z, 0.02, 0.085, 0.13, null, 0.008); }
    C.rod(MAT.dark, [1.32, y1 + 0.16, -0.5], [1.32, y1 + 0.27, -0.5], 0.05, 0.05); C.rod(MAT.amber, [1.32, y1 + 0.27, -0.5], [1.32, y1 + 0.41, -0.5], 0.055, 0.045, 24);
    ANT.position.set(1.2 - 1.95, y1 + 0.17 - 2.05, 0.5); CAB.add(ANT); { const A = new Part(); A.rod(MAT.dark, [0, -0.02, 0], [0, 0.05, 0], 0.016, 0.01, 12); A.tube(MAT.rubber, [[0, 0, 0], [-0.02, 0.53, 0], [-0.1, 1.03, 0]], 0.006, 12, 6); A.build(ANT); }

    C.box(MAT.seat, 1.72, 2.62, 0, 0.5, 0.14, 0.5, null, 0.05); C.box(MAT.seat, 1.5, 2.98, 0, 0.13, 0.66, 0.46, [0, 0, 0.12], 0.05); C.box(MAT.dark, 1.72, 2.4, 0, 0.36, 0.32, 0.36, null, 0.04);
    for (const s of [-1, 1]) { C.box(MAT.seat, 1.86, 2.82, s * 0.32, 0.4, 0.06, 0.1, null, 0.025); C.rod(MAT.dark, [2.0, 2.85, s * 0.32], [2.03, 3.0, s * 0.32], 0.018, 0.026, 12); }
    C.rod(MAT.dark, [2.42, 2.3, 0], [2.28, 2.82, 0], 0.035, 0.03); C.geo(MAT.dark, new THREE.TorusGeometry(0.17, 0.014, 10, 32), [2.27, 2.84, 0], [Math.PI / 2 - 0.0, 0.26, 0]);
    C.box(MAT.dark, 2.42, 2.95, 0.46, 0.04, 0.2, 0.28, [0, 0.35, 0.1], 0.015);
    const skin = M(0x8a5a3c, { rough: 0.7, dust: 0, chip: 0 }), shirt = M(0x3f5a73, { rough: 0.9, dust: 0.1, chip: 0 }), hat = M(0x7a2a1c, { rough: 0.8, dust: 0.1, chip: 0 });
    C.geo(shirt, new THREE.CapsuleGeometry(0.17, 0.3, 6, 18), [1.66, 2.98, 0], [0, 0, 0.1], [0.8, 1, 1.15]); C.geo(skin, new THREE.SphereGeometry(0.105, 22, 16), [1.7, 3.38, 0], null, [1, 1.18, 0.88]); C.rod(skin, [1.67, 3.2, 0], [1.69, 3.32, 0], 0.05); C.geo(hat, new THREE.SphereGeometry(0.115, 22, 10, 0, 6.283, 0, 1.45), [1.695, 3.41, 0], [0, 0, -0.08]); C.box(hat, 1.82, 3.43, 0, 0.12, 0.012, 0.17, [0, 0, -0.1], 0.005);
    for (const s of [-1, 1]) { C.rod(shirt, [1.68, 3.12, s * 0.2], [1.8, 2.88, s * 0.27], 0.055, 0.045); C.rod(skin, [1.8, 2.88, s * 0.27], [2.03, 2.95, s * 0.3], 0.04, 0.032); C.rod(MAT.seat, [1.7, 2.75, s * 0.1], [2.12, 2.72, s * 0.13], 0.08, 0.065); C.rod(MAT.seat, [2.12, 2.72, s * 0.13], [2.2, 2.36, s * 0.13], 0.06, 0.05); }
    C.build(CAB);
    const K = new Part(); vao(K); const yb = y0 + 0.24, gh = y1 - yb - 0.04;
    K.at([x1 + 0.06, (yb + y1) / 2, 0], [0, 0, -0.105], P => P.geo(MAT.glass, new THREE.CylinderGeometry(2.4, 2.4, gh + 0.03, 24, 1, true, Math.PI / 2 - 0.243, 0.486), [-2.33, 0, 0]));
    for (const s of [-1, 1]) K.geo(MAT.glass, new THREE.PlaneGeometry(1.42, gh), [1.95, (yb + y1) / 2, s * (w - 0.01)]); K.geo(MAT.glass, new THREE.PlaneGeometry(w * 2 - 0.1, gh), [x0 + 0.06, (yb + y1) / 2, 0], [0, Math.PI / 2, 0]); K.build(CAB, { cast: false });

    const G2 = new Part(); vao(G2); for (const s of [-1, 1]) { G2.tube(MAT.dark, [[2.75, 3.5, s * 0.62], [3.0, 3.52, s * 0.92], [3.02, 3.4, s * 0.98]], 0.012, 14, 8); G2.box(MAT.dark, 3.02, 3.2, s * 1.0, 0.05, 0.36, 0.2, [0, s * 0.3, 0], 0.03); G2.box(MAT.chrome, 2.99, 3.2, s * 1.0, 0.012, 0.31, 0.165, [0, s * 0.3, 0], 0.004); }
    G2.rod(MAT.dark, [2.8, 2.42, 0.12], [2.86, 3.02, -0.18], 0.009, 0.007, 8); G2.rod(MAT.rubber, [2.845, 2.72, -0.25], [2.885, 3.12, -0.1], 0.008, 0.008, 8); G2.build(CAB);
}

{
    const P = new Part(), x0 = -1.25, x1 = 1.02;
    P.box(MAT.frame, (x0 + x1) / 2, 2.05, 0, x1 - x0, 0.1, 1.5, null, 0.02);
    P.box(MAT.paint, -0.05, 2.66, 0, 1.95, 1.12, 1.34, null, 0.09); P.box(MAT.paint, -0.05, 3.25, 0, 1.7, 0.1, 1.05, null, 0.045);
    for (const s of [-1, 1]) {
        for (const x of [-0.98, -0.02, 0.88]) P.box(MAT.dark, x, 2.66, s * 0.675, 0.012, 1.0, 0.008, null, 0.002);
        for (let i = 0; i < 11; i++) P.box(MAT.grille, 0.43, 2.32 + i * 0.066, s * 0.682, 0.7, 0.03, 0.028, [s * 0.55, 0, 0], 0.006);
        for (const x of [-0.62, 0.16]) { P.box(MAT.dark, x, 2.4, s * 0.685, 0.12, 0.035, 0.02, null, 0.008); }
        P.geo(MAT.number, new THREE.PlaneGeometry(0.72, 0.18), [-0.5, 2.98, s * 0.682], [0, s > 0 ? 0 : Math.PI, 0]);
        P.box(MAT.frame, -0.1, 1.72, s * 0.72, 1.9, 0.5, 0.26, null, 0.06); P.box(MAT.paint, -0.1, 1.72, s * 0.86, 1.7, 0.36, 0.02, null, 0.008);
        P.rod(MAT.dark, [0.6, 1.96, s * 0.76], [0.6, 2.04, s * 0.76], 0.05, 0.05, 20);
        for (const x of [-0.8, 0.6]) P.box(MAT.frame, x, 1.72, s * 0.875, 0.05, 0.42, 0.012, null, 0.004);
    }

    P.rod(MAT.dark, [-1.03, 2.68, 0], [-1.1, 2.68, 0], 0.47, 0.47, 40); P.rod(MAT.grille, [-1.1, 2.68, 0], [-1.115, 2.68, 0], 0.43, 0.43, 40); for (let i = 0; i < 24; i++) P.box(MAT.steel, -1.12, 2.68, 0, 0.006, 0.84, 0.005, [i / 24 * 3.1416, 0, 0], 0.002); for (let k = 1; k < 6; k++) P.geo(MAT.steel, new THREE.TorusGeometry(k * 0.078, 0.004, 5, 40), [-1.123, 2.68, 0], [0, Math.PI / 2, 0]);
    { const E = new Part(); E.base = new THREE.Matrix4().makeTranslation(-0.62, -3.2, -0.42); PIPE.position.set(0.62, 3.2, 0.42); H.add(PIPE);
        E.rod(MAT.dark, [0.62, 3.2, 0.42], [0.62, 3.78, 0.42], 0.075, 0.075, 26); E.rod(MAT.steel, [0.62, 3.78, 0.42], [0.62, 4.05, 0.42], 0.05, 0.05, 22); E.tube(MAT.steel, [[0.62, 4.03, 0.42], [0.6, 4.13, 0.42], [0.5, 4.2, 0.42]], 0.05, 10, 18); for (let i = 0; i < 6; i++) E.rod(MAT.grille, [0.62, 3.3 + i * 0.07, 0.42], [0.62, 3.33 + i * 0.07, 0.42], 0.092, 0.092, 24); E.build(PIPE); }
    P.rod(MAT.dark, [0.6, 3.28, -0.4], [0.6, 3.52, -0.4], 0.07, 0.07); P.rod(MAT.plastic, [0.6, 3.52, -0.4], [0.6, 3.72, -0.4], 0.15, 0.17, 30); P.geo(MAT.plastic, new THREE.SphereGeometry(0.17, 26, 10, 0, 6.283, 0, 1.571), [0.6, 3.72, -0.4], null, [1, 0.45, 1]);

    for (const s of [-1, 1]) for (let i = 0; i < 6; i++) P.tube(MAT.hose, [[2.3, 1.72 + i * 0.035, s * (0.66 + 0.012 * (i % 2))], [1.3, 1.5 + i * 0.035, s * 0.67], [0.2, 1.38 + i * 0.034, s * 0.62], [-1.1, 1.36 + i * 0.034, s * 0.62], [-1.9, 1.5 + i * 0.034, s * 0.66]], 0.0135, 40, 7);
    for (const s of [-1, 1]) for (const x of [1.3, 0.2, -1.1]) P.box(MAT.frame, x, 1.5 - (x < 1 ? 0.04 : -0.09), s * 0.66, 0.04, 0.26, 0.05, null, 0.008);
    P.rod(MAT.red, [0.98, 2.2, 1.02], [0.98, 2.62, 1.02], 0.065, 0.065, 22); P.rod(MAT.dark, [0.98, 2.62, 1.02], [0.98, 2.7, 1.02], 0.03, 0.02);
    P.build(H);
}
