function heap(K, x, z, r, h, col, seed) {
    const NA = 72, NR = 18, pos = [x, 0, z], idx = [];
    const radius = a => r * (1 + (noise2(Math.cos(a) * 2.2 + seed, Math.sin(a) * 2.2 + seed * 1.7) - 0.5) * 0.14);
    const H = (u, a) => {
        const t = Math.max(0, 1.012 - Math.sqrt(u * u + 0.0045) * 1.01), g = noise2(a * 9.5 + seed * 3, u * 2.4) - 0.5, f = noise2(Math.cos(a) * u * r * 1.5 + 40, Math.sin(a) * u * r * 1.5 + seed) - 0.5;
        return h * Math.pow(t, 1.18) + (g * h * 0.13 + f * h * 0.05) * Math.min(1, 4 * u * (1 - u));
    };
    const P = (u, a, dy) => { const R = radius(a) * u; return [x + Math.cos(a) * R, Math.max(0.02, H(u, a)) + 0.16 + (dy || 0), z + Math.sin(a) * R]; };
    pos[1] = H(0, 0) + 0.16;
    for (let i = 1; i <= NR; i++) for (let k = 0; k < NA; k++) pos.push(...P(i / NR, k / NA * 6.28319));
    for (let k = 0; k < NA; k++) idx.push(0, 1 + (k + 1) % NA, 1 + k);
    for (let i = 0; i < NR - 1; i++) for (let k = 0; k < NA; k++) { const a = 1 + i * NA + k, b = 1 + i * NA + (k + 1) % NA; idx.push(a, b, a + NA, b, b + NA, a + NA); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
    K.add(g, LM(col), { edge: false });
    return P;
}

const LEAF_TUFT = (() => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, 0.5, 0.16, 0.24, 1, 0, 0, 0.5, 0.16, -0.24], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.computeVertexNormals(); return g; })();

const STUB_TUFT = (() => { const list = []; for (let i = 0; i < 4; i++) { const a = i / 4 * 6.283 + 0.5, h = 0.75 + (i % 3) * 0.16; list.push(new THREE.CylinderGeometry(0.1, 0.13, h, 6).translate(0, h / 2, 0).rotateX(Math.sin(a) * 0.16).rotateZ(-Math.cos(a) * 0.16).translate(Math.cos(a) * 0.24, 0, Math.sin(a) * 0.24)); } return mergeGeometries(list, false); })();

const SACK = (() => {
    const g = new THREE.BoxGeometry(1, 1, 1, 5, 3, 4), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i) * 2, y = p.getY(i) * 2, z = p.getZ(i) * 2, ax = Math.abs(x), az = Math.abs(z); p.setXYZ(i, x / 2 * (1 - 0.05 * az * az), y / 2 * (1 - 0.55 * Math.pow(ax, 4)) * (1 - 0.32 * Math.pow(az, 4)), z / 2 * (1 - 0.1 * Math.pow(ax, 3)) * (1 - 0.12 * y * y)); }
    g.computeVertexNormals(); return g;
})();
