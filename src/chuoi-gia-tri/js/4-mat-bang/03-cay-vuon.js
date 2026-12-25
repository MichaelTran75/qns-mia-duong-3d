const seeded = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const PINE = 0x3f5f38, PALM = 0x4c6b30, BANANA = 0x668a3a; setKind('plant', PINE, PALM, BANANA);

function frond(p, x, y, z, a, L, up, drop, w) {
    const c = Math.cos(a), s = Math.sin(a), n = 6, at = t => [L * t * (1 - 0.12 * t), up * t - drop * t * t], wd = t => w * Math.sin(Math.PI * (0.12 + 0.86 * t));
    for (let i = 0; i < n; i++) for (const e of [-1, 1]) {
        const q = [i / n, (i + 1) / n].map(t => { const [r, h] = at(t), v = wd(t); return [[x + c * r, y + h, z + s * r], [x + c * r - s * v * e, y + h - v * 0.35, z + s * r + c * v * e]]; });
        p.push(...q[0][0], ...q[1][0], ...q[1][1], ...q[0][0], ...q[1][1], ...q[0][1]);
    }
}
function leaves(K, p, col) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.computeVertexNormals(); K.add(g, LM(col, { side: THREE.DoubleSide }), { edge: false }); }

function araucaria(K, x, z, h) {
    TREE_AT.push([x, z, 1]); const p = [], R = seeded(Math.round(x * 13 + z * 7)), n = Math.round(h / 0.85); K.add(new THREE.CylinderGeometry(0.06, 0.3, h, 8), TREE_MAT.than, { p: [x, h / 2, z] });
    for (let k = 0; k < n; k++) { const t = k / n, y = h * (0.1 + 0.9 * t), r = h * 0.21 * Math.pow(1 - t, 0.75) + 0.25, a0 = R() * 6.283; for (let i = 0; i < 7; i++) frond(p, x, y, z, a0 + i * 0.8976 + (R() - 0.5) * 0.2, r * (0.86 + R() * 0.25), r * 0.22, r * 0.34, r * 0.2); }
    leaves(K, p, PINE);
}

function palm(K, x, z, h) {
    TREE_AT.push([x, z, 0.7]); const p = [], R = seeded(Math.round(x * 11 + z * 5)); K.add(new THREE.CylinderGeometry(0.1, 0.17, h, 8), LM(0x9a9484), { p: [x, h / 2, z] }); for (let y = 0.6; y < h; y += 0.6) K.fine(ring(x, y, z, 0.17, 8)); K.add(new THREE.CylinderGeometry(0.09, 0.13, 1, 8), LM(PALM), { p: [x, h + 0.4, z] });
    for (let i = 0; i < 9; i++) frond(p, x, h + 0.8, z, i * 0.698 + R() * 0.3, 2.3 + R() * 0.5, 1.5 + R() * 0.7, 2.4 + R() * 0.6, 0.42); leaves(K, p, PALM);
}

function banana(K, x, z, s) {
    TREE_AT.push([x, z, 0.7]); const p = [], R = seeded(Math.round(x * 17 + z * 3)); for (let k = 0; k < 3; k++) { const a = k * 2.1 + R(), X = x + Math.cos(a) * 0.7 * s, Z = z + Math.sin(a) * 0.7 * s, h = (1.8 + R() * 0.9) * s; K.add(new THREE.CylinderGeometry(0.12 * s, 0.2 * s, h, 7), LM(0x8c9a5a), { p: [X, h / 2, Z] }); for (let i = 0; i < 6; i++) frond(p, X, h, Z, i * 1.05 + R() * 0.5, (1.7 + R() * 0.5) * s, (1.3 + R() * 0.7) * s, (1.7 + R() * 0.6) * s, 0.42 * s); }
    leaves(K, p, BANANA);
}

function potted(K, x, y, z, s) { K.add(new THREE.CylinderGeometry(0.3, 0.2, 0.4, 10), LM(C.brick), { p: [x, y + 0.2 * s, z], s: [s, s, s], edge: false }); const p = []; for (let i = 0; i < 7; i++) frond(p, x, y + 0.4 * s, z, i * 0.9, 0.5 * s, 0.75 * s, 0.5 * s, 0.13 * s); leaves(K, p, C.green); }
