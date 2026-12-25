function streetPole(K, x, z, dir, tram) {
    K.add(new THREE.CylinderGeometry(0.13, 0.24, 9.4, 12), LM(C.concrete), { p: [x, 4.7, z] }); for (const [y, L] of [[9.0, 1.9], [8.1, 1.4]]) { bx(K, C.steelD, x, y, z, 0.12, 0.12, L); for (const s of [-1, 0, 1]) insulator(K, x, y + 0.08, y + 0.4, z + s * L * 0.44, 0.09, C.brick); }
    K.rod([[x, 7.0, z], [x, 7.7, z + dir * 1.9]], 0.04, C.silver); bx(K, C.silver, x, 7.72, z + dir * 2.1, 0.28, 0.12, 0.8); bx(K, C.sugar, x, 7.65, z + dir * 2.1, 0.2, 0.04, 0.6, { edge: false });
    for (const [y, s] of [[3.0, 1], [3.7, -1]]) bx(K, C.steel, x, y, z + s * 0.32, 0.42, 0.6, 0.26);
    if (tram) { K.add(G.cyl12, LM(C.steel), { p: [x + 0.7, 6.0, z], s: [0.5, 1.3, 0.5] }); bx(K, C.steelD, x + 0.4, 5.3, z, 1.6, 0.12, 0.9); for (const s of [-1, 0, 1]) insulator(K, x + 0.7 + s * 0.25, 6.65, 7.1, z, 0.08, C.brick); }
}

function streetWires(K, xs, z) {
    const R = seeded(77), run = (a, b, y, dz, sag, r) => { const p = []; for (let i = 0; i <= 10; i++) { const t = i / 10; p.push([a + (b - a) * t, y - 4 * t * (1 - t) * sag, z + dz]); } K.rod(p, r, C.dark); };
    for (let i = 0; i < xs.length - 1; i++) { const a = xs[i], b = xs[i + 1]; for (const [y, dz] of [[9.4, -0.84], [9.4, 0], [9.4, 0.84], [8.5, -0.6], [8.5, 0.6]]) run(a, b, y, dz, 0.35, 0.022); for (let k = 0; k < 7; k++) run(a, b, 6.7 - R() * 0.5, (R() - 0.5) * 0.4, 0.3 + R() * 0.6, 0.018 + R() * 0.02); }
    for (const x of xs) for (let k = 0; k < 2; k++) { const p = [], r = 0.28 + k * 0.1; for (let i = 0; i <= 12; i++) { const a = i / 12 * 6.283; p.push([x + Math.cos(a) * r, 5.9 + Math.sin(a) * r, z + 0.22]); } K.rod(p, 0.03, C.dark, NEAR); }
}

function serviceDrop(K, a, b) { const p = []; for (let i = 0; i <= 6; i++) { const t = i / 6; p.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - 2.4 * t * (1 - t), a[2] + (b[2] - a[2]) * t]); } K.rod(p, 0.018, C.dark); }
function motorbike(K, x, z, ry, col) {
    turned(K, x, z, ry, k => {
        for (const u of [-0.72, 0.72]) { k.add(G.cyl12, LM(C.dark), { p: [u, 0.36, 0], r: [Math.PI / 2, 0, 0], s: [0.36, 0.12, 0.36], edge: false }); k.add(G.cyl12, LM(C.silver), { p: [u, 0.36, 0], r: [Math.PI / 2, 0, 0], s: [0.2, 0.14, 0.2], edge: false }); }
        bx(k, col, -0.38, 0.72, 0, 0.95, 0.3, 0.3, { edge: false }); bx(k, C.dark, -0.32, 0.93, 0, 0.95, 0.13, 0.32, { edge: false }); bx(k, C.steelD, 0, 0.42, 0, 0.8, 0.24, 0.24, { edge: false });
        bx(k, col, 0.52, 0.78, 0, 0.14, 0.62, 0.4, { r: [0, 0, 0.3], edge: false }); k.rod([[0.72, 0.36, 0], [0.42, 1.2, 0]], 0.05, C.silver); k.rod([[0.42, 1.2, -0.36], [0.42, 1.2, 0.36]], 0.03, C.dark); bx(k, col, 0.5, 1.12, 0, 0.2, 0.22, 0.24, { edge: false });
    });
}

function cafe(K, x, z, col) { K.rod([[x, 0.1, z], [x, 2.6, z]], 0.04, C.silver); K.add(new THREE.ConeGeometry(1.7, 0.6, 8, 1, true), LM(col, { side: THREE.DoubleSide }), { p: [x, 2.6, z] }); for (const [u, v] of [[0.5, 0.5], [-0.6, -0.4]]) { bx(K, C.white, x + u, 0.55, z + v, 0.6, 0.06, 0.6); bx(K, C.white, x + u, 0.3, z + v, 0.12, 0.5, 0.12, { edge: false }); for (const [a, b] of [[0.55, 0], [-0.55, 0.1], [0, 0.6]]) bx(K, C.cRed, x + u + a, 0.3, z + v + b, 0.3, 0.32, 0.3, { edge: false }); } }
