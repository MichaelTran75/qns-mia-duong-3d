const BIN = { hx: 2.35, hz: 1.02, y0: 1.12, y1: 2.72, top: 3.12 };
const PI = Math.PI, seq = (n, f) => Array.from({ length: n }, (_, i) => f(i));

function sheetGeo(nu, nv, f, flip) {
    const p = [], ix = []; for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) p.push(...f(i / nu, j / nv));
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = i * (nv + 1) + j, b = a + nv + 1; flip ? ix.push(a, a + 1, b, b, a + 1, b + 1) : ix.push(a, b, a + 1, b, b + 1, a + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); return g;
}
const skin2 = (P, mat, nu, nv, f) => P.geo(mat, sheetGeo(nu, nv, f)).geo(mat, sheetGeo(nu, nv, f, true));

const fender = (P, mat, cx, cy, r, a0, a1, z0, z1, lip) => skin2(P, mat, 40, 10, (u, v) => { const a = a0 + (a1 - a0) * u, k = Math.max(0, (v - 0.72) / 0.28), R = r - lip * k * k; return [cx + Math.cos(a) * R, cy + Math.sin(a) * R, z0 + (z1 - z0) * (v < 0.72 ? v / 0.72 * 0.93 : 0.93 + 0.07 * Math.sin(k * PI / 2))]; });

function corrugated(len, h, p, d) {
    const n = Math.round(len / p), pts = []; for (let i = 0; i < n; i++) { const x = -len / 2 + i * len / n, q = len / n; pts.push([x, 0], [x + q * 0.38, 0], [x + q * 0.5, d], [x + q * 0.88, d]); } pts.push([len / 2, 0]);
    const v = []; for (let i = 0; i < pts.length - 1; i++) { const [a, b] = pts[i], [c, e] = pts[i + 1]; v.push(a, 0, b, c, 0, e, c, h, e, a, 0, b, c, h, e, a, h, b); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.computeVertexNormals(); return g;
}
const lathe = (P, mat, pts, seg = 56) => P.geo(mat, new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0], p[1])), seg), [0, 0, 0], [PI / 2, 0, 0]);

const carcass = (R, w, rr) => { const h = R - rr; return [[rr * 0.99, 0.4], [rr + h * 0.12, 0.46], [rr + h * 0.38, 0.525], [rr + h * 0.62, 0.525], [R * 0.915, 0.492], [R * 0.94, 0.41], [R * 0.95, 0.2]].map(p => [p[0], p[1] * w]); };
function lugGeo(R, w, rr, s, st, a0) {
    const C = carcass(R, w, rr), path = [[0.012 * w, R * 0.952, R * 0.998], [0.14 * w, R * 0.95, R * 1.0], [0.28 * w, R * 0.945, R * 0.998], [0.40 * w, R * 0.935, R * 0.99], [0.475 * w, R * 0.915, R * 0.968], [0.505 * w, R * 0.885, R * 0.925], [0.522 * w, R * 0.85, R * 0.868]], v = [], N = path.length;
    const ring = path.map(([z, r0, r1], i) => { const u = i / (N - 1), a = a0 + st * (-0.62 + 1.5 * Math.pow(u, 0.85)), k = i === 0 ? 0.75 : i > 4 ? 0.85 : 1, b = R * 0.046 * k / r0, t = R * 0.029 * k / r1, dz = i > 3 ? (i - 3) * 0.006 : 0, P = (r, a, z) => [Math.cos(a) * r, Math.sin(a) * r, s * z]; return [P(r0 - 0.012, a - b, z), P(r1, a - t, z + dz), P(r1, a + t, z + dz), P(r0 - 0.012, a + b, z)]; });
    const quad = (a, b, c, d) => s < 0 ? v.push(...a, ...b, ...c, ...a, ...c, ...d) : v.push(...a, ...c, ...b, ...a, ...d, ...c);
    for (let i = 0; i < N - 1; i++) for (let k = 0; k < 3; k++) quad(ring[i][k + 1], ring[i][k], ring[i + 1][k], ring[i + 1][k + 1]);
    quad(ring[0][0], ring[0][1], ring[0][2], ring[0][3]); quad(ring[N - 1][3], ring[N - 1][2], ring[N - 1][1], ring[N - 1][0]);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.computeVertexNormals(); return g;
}
function tyre(P, Q, R, w, rr, lugs, big) {
    const h = R - rr, C = carcass(R, w, rr);
    lathe(P, MAT.tyre, [...C.map(p => [p[0], -p[1]]), [R * 0.953, 0], ...C.slice().reverse()], 72);
    for (const s of [-1, 1]) for (const [k, z, t] of [[0.16, 0.477, 0.006], [0.2, 0.488, 0.004], [0.56, 0.529, 0.007], [0.62, 0.527, 0.004]]) P.geo(MAT.tyre, new THREE.TorusGeometry(rr + h * k, t, 5, 64), [0, 0, s * w * z]);
    for (let i = 0; i < lugs; i++) for (const s of [-1, 1]) Q.geo(MAT.tyre, lugGeo(R, w, rr, s, PI / lugs, (i + (s > 0 ? 0.5 : 0)) / lugs * 2 * PI));

    const chu = new THREE.LatheGeometry([[rr + h * 0.25, w * 0.4975], [rr + h * 0.5, w * 0.5295]].map(p => new THREE.Vector2(p[0], p[1])), 72); P.geo(MAT.chu[R > 0.7 ? 0 : R > 0.59 ? 1 : 2], chu, [0, 0, 0.004], [PI / 2, 0, 0]);

    const Rn = rng(Math.round(R * 1000)); for (let i = 0; i < (big ? 26 : 18); i++) { const a = Rn() * 6.283, z = (Rn() - 0.5) * w * 0.8, L = 0.07 + Rn() * 0.13; Q.at([Math.cos(a) * R * 0.957, Math.sin(a) * R * 0.957, z], [0, 0, a - PI / 2], q => q.geo(MAT.rom, sheetGeo(5, 1, (u, v) => [(u - 0.5) * L, 0.006 + 0.022 * Math.pow(Math.abs(u - 0.4), 1.5) * (1 + Rn()), (v - 0.5) * (0.008 + 0.014 * Math.sin(PI * (0.1 + u * 0.85)))]), [0, 0, 0], [0, (Rn() - 0.5) * 2.4, 0])); }

    lathe(P, MAT.rim, [[rr * 1.075, w * 0.45], [rr * 1.06, w * 0.475], [rr * 1.0, w * 0.47], [rr * 0.965, w * 0.42], [rr * 0.93, w * 0.28], [rr * 0.88, w * 0.2], [rr * 0.87, -w * 0.16], [rr * 0.93, -w * 0.28], [rr * 0.965, -w * 0.42], [rr * 1.0, -w * 0.47], [rr * 1.075, -w * 0.45]], 44);
    const n = big ? 8 : 6, zd = w * 0.06; P.plate(MAT.rim, seq(48, i => [Math.cos(i * PI / 24) * rr * 0.885, Math.sin(i * PI / 24) * rr * 0.885]), zd, 0.016, 0, seq(n, i => { const a = (i + 0.5) / n * 2 * PI; return { x: Math.cos(a) * rr * 0.69, y: Math.sin(a) * rr * 0.69, r: rr * (big ? 0.1 : 0.12) }; }));
    lathe(P, MAT.rim, [[rr * 0.52, zd + 0.006], [rr * 0.48, zd + 0.035], [rr * 0.34, zd + 0.04]], 40);
    P.rod(MAT.dark, [0, 0, -0.12], [0, 0, zd + 0.05], rr * 0.3, rr * 0.3, 32); P.rod(MAT.dark, [0, 0, zd + 0.05], [0, 0, zd + (big ? 0.13 : 0.1)], rr * 0.24, rr * 0.2, 32); P.rod(MAT.steel, [0, 0, zd + 0.1], [0, 0, zd + (big ? 0.145 : 0.112)], rr * 0.07, rr * 0.06, 6);
    P.bolts(MAT.tiny, seq(big ? 10 : 8, i => { const a = i / (big ? 10 : 8) * 2 * PI; return [Math.cos(a) * rr * 0.41, Math.sin(a) * rr * 0.41, zd + 0.042]; }), [0, 0, 1], big ? 0.017 : 0.012); P.bolts(MAT.tiny, seq(6, i => [Math.cos(i * PI / 3) * rr * 0.155, Math.sin(i * PI / 3) * rr * 0.155, zd + (big ? 0.128 : 0.098)]), [0, 0, 1], 0.007);
    P.rod(MAT.brass, [0, rr * 0.9, zd + 0.01], [0, rr * 0.86, zd + 0.07], 0.006, 0.005, 8);
}
const KEO = new THREE.MeshStandardMaterial({ color: 0x11161a, roughness: 0.55, metalness: 0.2 });
