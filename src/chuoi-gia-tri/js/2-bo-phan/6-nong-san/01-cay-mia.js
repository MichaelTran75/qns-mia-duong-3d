const CANE = (() => {
    const pos = [], nor = [], col = [], ix = [], sp = [], sn = [], sc = [], si = [], ixF = [], siF = [], siX = [], px = [], nx2 = [], cx2 = [], ixX = [], R = rng(31), c = new THREE.Color(); let la = 0;
    for (let k = 0; k < 6; k++) {
        const a = k / 6 * 6.283 + R() * 0.7, r = 0.3 + R() * 0.75, H = 5.6 + R() * 2.2, X = Math.cos(a) * r, Z = Math.sin(a) * r, lx = Math.cos(a) * 0.7, lz = Math.sin(a) * 0.7, b0 = sp.length / 3, SEG = 5;
        for (let j = 0; j <= SEG; j++) for (const e of [0, 1]) { const t = (j + e * 0.86) / (SEG + 1), rr = 0.17 - 0.07 * t; for (let i = 0; i < 3; i++) { const q = i / 3 * 6.283; sp.push(X + lx * t * t + Math.cos(q) * rr, 0.2 + H * t, Z + lz * t * t + Math.sin(q) * rr); sn.push(Math.cos(q), 0, Math.sin(q)); const v = (e ? 0.62 : 1.06) * (0.8 + 0.3 * t); sc.push(v, v, v * 0.95); } }
        for (let j = 0; j < SEG * 2 + 1; j++) for (let i = 0; i < 3; i++) { const p = b0 + j * 3 + i, q = b0 + j * 3 + (i + 1) % 3; si.push(p, p + 3, q, q, p + 3, q + 3); }
        for (const [j, l] of [[0, 4], [4, 8], [8, SEG * 2 + 1], [0, SEG * 2 + 1]]) for (let i = 0; i < 3; i++) { const p = b0 + j * 3 + i, q = b0 + j * 3 + (i + 1) % 3, h = (l - j) * 3; (l - j > 4 ? siX : siF).push(p, p + h, q, q, p + h, q + h); }
        const leaf = (y, ang, L, W, rise, dry) => {
            const b = pos.length / 3, t0 = y / H, ox = X + lx * t0 * t0, oz = Z + lz * t0 * t0, ca = Math.cos(ang), sa = Math.sin(ang), S = 4; c.set(dry ? 0xd9b878 : 0xffffff);
            for (let j = 0; j <= S; j++) {
                const t = j / S, w = W * Math.pow(Math.sin(Math.PI * (0.12 + 0.88 * t)), 0.8), out = L * (t - 0.12 * t * t), h = 0.2 + y + L * (rise * t - (rise + 0.42) * t * t * (dry ? 1.5 : 1)), sl = rise - 2 * (rise + 0.42) * t;
                for (const s of [-1, 0, 1]) { pos.push(ox + ca * out - sa * w * s, h + (s ? w * 0.42 : 0), oz + sa * out + ca * w * s); const nx = -sl * ca + sa * s * 0.5, nz = -sl * sa - ca * s * 0.5, n = Math.hypot(nx, 1, nz); nor.push(nx / n, 1 / n, nz / n); const v = (s ? 1 : 1.35) * (0.62 + 0.5 * t) * (dry ? 0.85 : 1); col.push(c.r * v, c.g * v, c.b * v); }
                if (j) for (let s = 0; s < 2; s++) { const p = b + j * 3 + s; ix.push(p - 3, p, p - 2, p - 2, p, p + 1); if (j % 2 === 0) ixF.push(p - 6, p, p - 5, p - 5, p, p + 1); }
            }
            if (++la % 4 === 1) for (let j = 0, b2 = px.length / 3; j <= S; j += 2) {
                for (const s of [0, 2]) { const q = (b + j * 3 + s) * 3, m = (b + j * 3 + 1) * 3; for (let i = 0; i < 3; i++) { px.push(pos[m + i] + (pos[q + i] - pos[m + i]) * (i === 1 ? 1 : 3.4)); nx2.push(nor[q + i]); cx2.push((col[q + i] + col[m + i]) / 2); } }
                if (j) { const p = b2 + j; ixX.push(p - 2, p, p - 1, p - 1, p, p + 1); }
            }
        };
        for (let i = 0; i < 6; i++) leaf(H * (0.70 + i * 0.058), a + i * 2.4 + R() * 0.5, 2.5 + R() * 1.7, 0.15 + R() * 0.06, 1.3 + R() * 0.7, false);
        for (let i = 0; i < 2; i++) leaf(H * (0.32 + i * 0.2), a + i * 2.9 + R(), 1.6 + R(), 0.1, 0.35, true);
    }
    const mk = (p, n, c, i) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.setIndex(i); return g; };

    const fp = [], fn = [], fc = [], fi = []; for (let i = 0; i < 26; i++) { const a = i * 2.4, y = 7.4 + i * 0.075, L = 0.62 * (1 - i / 30) + 0.12, b = fp.length / 3; for (const [u, w] of [[0, 0.05], [1, 0.012]]) for (const s of [-1, 1]) { fp.push(Math.cos(a) * L * u - Math.sin(a) * w * s, y + u * 0.42, Math.sin(a) * L * u + Math.cos(a) * w * s); fn.push(0, 1, 0); fc.push(1, 1, 1); } fi.push(b, b + 2, b + 1, b + 1, b + 2, b + 3); }
    const far = (g, i) => { const h = new THREE.BufferGeometry(); for (const k in g.attributes) h.setAttribute(k, g.attributes[k]); h.setIndex(i); return h; };
    const gs = mk(sp, sn, sc, si), gl = mk(pos, nor, col, ix); return { gs, gl, gf: mk(fp, fn, fc, fi), gsF: far(gs, siF), glF: far(gl, ixF), gsX: far(gs, siX), glX: mk(px, nx2, cx2, ixX) };
})();
const CANE_MAT = { gs: () => LM(C.caneStalk, { vertexColors: true }), gl: () => LM(C.leaf, { vertexColors: true, side: THREE.DoubleSide }), gf: () => LM(0xd8cdbd, { side: THREE.DoubleSide }) };
setKind('plant', 0xd8cdbd);
const caneLod = [];
function caneClump(K, x, z, s, ry) { (K.cane || (K.cane = [])).push([x, z, s, ry || 0]); return K; }

Kit.prototype.flushCane = function (parent) {
    const A = this.cane; this.cane = null; if (!A || !A.length) return; const O = new Map(); A.forEach((q, i) => { const k = Math.floor(q[0] / 70) + '|' + Math.floor(q[1] / 70); if (!O.has(k)) O.set(k, []); O.get(k).push([...q, i]); });
    const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), Y = new THREE.Vector3(0, 1, 0), P = new THREE.Vector3(), S = new THREE.Vector3(), R = rng(5), c = new THREE.Color(), T = A.map(() => [R(), R(), R()]);
    for (const L of O.values()) for (const [k, list] of [['gs', L], ['gl', L], ['gf', L.filter(q => q[4] * 7 % 10 < 3)]]) { if (!list.length) continue;
        const m = new THREE.InstancedMesh(CANE[k], CANE_MAT[k](), list.length); m.castShadow = k !== 'gf'; m.receiveShadow = true;
        list.forEach(([x, z, s, ry, j], i) => { const [r0, r1, r2] = T[j]; m.setMatrixAt(i, M.compose(P.set(x, 0, z), Q.setFromAxisAngle(Y, ry), S.set(s, s * (0.9 + r0 * 0.24), s))); const v = 0.78 + r1 * 0.44; if (k === 'gl') m.setColorAt(i, c.setRGB(v * (0.92 + r2 * 0.3), v, v * 0.85)); });
        m.computeBoundingSphere(); m.boundingSphere.radius += 6; if (CANE[k + 'F']) { caneLod.push([m, CANE[k], CANE[k + 'F'], CANE[k + 'X']]); m.geometry = CANE[k + 'X']; } parent.add(m);
    }
};
