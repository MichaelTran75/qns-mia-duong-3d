const LEAF_TEX = (() => {
    const n = 256, cv = document.createElement('canvas'); cv.width = cv.height = n; const x = cv.getContext('2d'), R = rng(41);
    for (let i = 0; i < 74; i++) {
        const a = R() * 6.283, r = Math.sqrt(R()) * 100, L = 24 + R() * 20, w = 6 + R() * 5, v = 120 + R() * 110; x.save(); x.translate(128 + Math.cos(a) * r, 128 + Math.sin(a) * r); x.rotate(a + (R() - 0.5) * 1.8);
        x.fillStyle = `rgb(${v * 0.98},${v},${v * 0.86})`; x.beginPath(); x.moveTo(-L / 2, 0); x.quadraticCurveTo(0, -w, L / 2, 0); x.quadraticCurveTo(0, w, -L / 2, 0); x.fill(); x.strokeStyle = `rgba(255,255,230,.35)`; x.lineWidth = 1; x.beginPath(); x.moveTo(-L / 2, 0); x.lineTo(L / 2, 0); x.stroke(); x.restore();
    }
    const t = traCanvas(new THREE.CanvasTexture(cv)); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
})();
const TREE_MAT = { la: realize(new THREE.MeshStandardMaterial({ color: 0x8aa84e, map: LEAF_TEX, alphaTest: 0.32, side: THREE.DoubleSide }), KIND.plant), than: LM(0x6b5a48) };
const TREES = [[[0, 3.1, 0, 1.6], [0.95, 2.7, 0.45, 1.15], [-0.9, 2.75, -0.4, 1.2], [0.25, 3.9, -0.3, 1.05], [-0.3, 2.6, 0.95, 1.0], [0.3, 2.5, -0.95, 1.0]], [[0, 3.0, 0, 0.95], [0.3, 4.1, 0.2, 0.95], [-0.25, 5.1, -0.1, 0.85], [0.1, 6.0, 0.1, 0.62], [0.5, 3.4, -0.45, 0.65], [-0.5, 3.6, 0.45, 0.65]]].map((blobs, kind) => {
    const p = [], nr = [], uv = [], ix = [], R = rng(61 + kind), top = kind ? 4.3 : 3.1;
    for (const [bx, by, bz, br] of blobs) for (let i = 0; i < 26; i++) {
        const u = R() * 2 - 1, a = R() * 6.283, s = Math.sqrt(1 - u * u), rr = br * (0.55 + 0.45 * Math.sqrt(R())), D = new THREE.Vector3(Math.cos(a) * s, u, Math.sin(a) * s), c = new THREE.Vector3(bx, by, bz).addScaledVector(D, rr), z = D.clone().add(new THREE.Vector3(R() - 0.5, R() * 0.8, R() - 0.5)).normalize(), X = new THREE.Vector3(R() - 0.5, R() - 0.5, R() - 0.5).cross(z).normalize(), Y = z.clone().cross(X), h = br * (0.52 + R() * 0.24), N = c.clone().sub(new THREE.Vector3(0, top - 0.7, 0)).normalize().multiplyScalar(0.7).add(D.multiplyScalar(0.5)).normalize(), b = p.length / 3;
        for (const [q, w] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { p.push(c.x + (X.x * q + Y.x * w) * h, c.y + (X.y * q + Y.y * w) * h, c.z + (X.z * q + Y.z * w) * h); nr.push(N.x, N.y, N.z); uv.push(q / 2 + 0.5, w / 2 + 0.5); } ix.push(b, b + 1, b + 2, b, b + 2, b + 3);
    }
    const la = new THREE.BufferGeometry(); la.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); la.setAttribute('normal', new THREE.Float32BufferAttribute(nr, 3)); la.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); la.setIndex(ix);
    const k = new Kit(), H = kind ? 5.4 : 2.7; k.add(new THREE.CylinderGeometry(0.1, 0.26, H, 7, 1, true), TREE_MAT.than, { p: [0, H / 2, 0] }); for (const [bx, by, bz] of blobs) k.rod([[0, Math.min(H * 0.9, by - 1.1), 0], [bx * 0.9, by, bz * 0.9]], 0.06, 0x6b5a48); for (let i = 0; i < 5; i++) { const a = i * 1.257 + 0.4; k.rod([[0, 0.3, 0], [Math.cos(a) * 0.6, -0.05, Math.sin(a) * 0.6]], 0.07, 0x6b5a48); }

    const laX = new THREE.BufferGeometry(), p2 = p.slice(), i2 = []; for (let q = 0; q < p.length / 12; q += 2) { for (let a = 0; a < 3; a++) { const t = (p[q * 12 + a] + p[q * 12 + 6 + a]) / 2; for (let v = 0; v < 4; v++) p2[q * 12 + v * 3 + a] = t + (p[q * 12 + v * 3 + a] - t) * 1.38; } const b = q * 4; i2.push(b, b + 1, b + 2, b, b + 2, b + 3); }
    laX.setAttribute('position', new THREE.Float32BufferAttribute(p2, 3)); laX.setAttribute('normal', la.attributes.normal); laX.setAttribute('uv', la.attributes.uv); laX.setIndex(i2);
    return { la, laX, than: mergeGeometries([...k.b.values()].flatMap(b => b.list), false) };
});
const TREE_AT = [];
function tree(K, x, z, s) { TREE_AT.push([x, z, s || 1]); (K.trees || (K.trees = [])).push([x, z, (s || 1) * 1.25]); }
Kit.prototype.flushTrees = function (parent) { const L = this.trees; this.trees = null; plantTrees(parent, L); };
function plantTrees(parent, L) {
    const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), Y = new THREE.Vector3(0, 1, 0), P = new THREE.Vector3(), S = new THREE.Vector3(), c = new THREE.Color();
    TREES.forEach((T, kind) => {
        const list = L.filter(q => (Math.abs(Math.round(q[0] * 7 + q[1] * 3)) % 5 < 2) === !!kind); if (!list.length) return;
        for (const part of ['la', 'than']) {
            const m = new THREE.InstancedMesh(T[part], TREE_MAT[part], list.length), R = rng(9 + kind); m.castShadow = true; m.receiveShadow = true;
            list.forEach(([x, z, s], i) => { const k = 0.85 + R() * 0.35, v = 0.7 + R() * 0.55; m.setMatrixAt(i, M.compose(P.set(x, 0, z), Q.setFromAxisAngle(Y, R() * 6.283), S.set(s * k, s * (0.85 + R() * 0.4), s * k))); if (part === 'la') m.setColorAt(i, c.setRGB(v * (0.85 + R() * 0.45), v, v * 0.8)); });
            m.computeBoundingSphere(); parent.add(m); if (part === 'la') caneLod.push([m, T.la, T.la, T.laX]);
        }
    });
}
