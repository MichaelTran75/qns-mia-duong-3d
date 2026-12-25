function gantry(K, x0, x1, z, h) {
    const y = h * 0.74;
    for (const x of [x0, x1]) {
        bx(K, C.concreteD, x, 0.4, z, 2.2, 0.8, 2.2); lattice(K, [x, 0.6, z], [x, h * 0.8, z], 1.3, 1.3, 0.1);
        for (const a of [-1, 1]) for (const b of [-1, 1]) tube(K, [x + a * 0.65, h * 0.8, z + b * 0.65], [x, h, z], 0.08, C.steel); tube(K, [x, h, z], [x, h + 1.8, z], 0.04, C.steelD);
    }
    lattice(K, [x0, y, z], [x1, y, z], 1.1, 1.0, 0.09);
    for (let k = 1; k <= 3; k++) for (const s of [-1, 1]) insulator(K, x0 + (x1 - x0) * k / 4, y - 2.2, y - 0.5, z + s * 0.5, 0.2, C.brick);
}

function switchyard(K, x0, x1, z0, z1, h) {
    for (const z of [z0, z1]) gantry(K, x0, x1, z, h); const y = h * 0.74 - 2.2, out = [];
    for (let k = 1; k <= 3; k++) { const x = x0 + (x1 - x0) * k / 4; out.push([x, y, z0 - 0.5]); wire(K, [x, y, z0 + 0.5], [x, y, z1 - 0.5], 1.6); for (const t of [0.25, 0.75]) tube(K, [x, y - 1.2, z0 + (z1 - z0) * t], [x, 8.6, z0 + (z1 - z0) * t], 0.04, C.dark); }
    return out;
}
