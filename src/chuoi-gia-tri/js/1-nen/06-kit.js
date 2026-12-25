const _m4 = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _v = new THREE.Vector3(), _s = new THREE.Vector3();
const fineMat = new THREE.LineBasicMaterial({ color: OUT, transparent: true, opacity: 0 });
const detailObjs = [];
function Kit() { this.b = new Map(); this.f = []; this.fs = []; this.sp = new Map(); this.live = []; this.pr = []; }

const liObjs = [];
function li(g) { const a = g.attributes.position.array; let to = 0, day = 0; for (let k = 0; k < 3; k++) { let m = 1e9, M = -1e9; for (let i = k; i < a.length; i += 3) { const v = a[i]; if (v < m) m = v; if (v > M) M = v; } const d = M - m; if (d >= 25) return false; if (d >= 1) to++; if (d >= 0.2) day++; } return !to || day < 2; }
Kit.prototype.add = function (geo, mat, tr) {
    tr = tr || {};
    const p = tr.p || [0, 0, 0], r = tr.r || [0, 0, 0], s = tr.s || [1, 1, 1];
    if (tr.q) _q.copy(tr.q); else { _e.set(r[0], r[1], r[2]); _q.setFromEuler(_e); }
    _m4.compose(_v.set(p[0], p[1], p[2]), _q, _s.set(s[0], s[1], s[2]));
    if (!this.mau) geo = gocThua(geo, s);
    const g = geo.clone().applyMatrix4(_m4);
    for (const k of ['uv', 'uv1', 'uv2']) if (g.attributes[k]) g.deleteAttribute(k);
    if (!g.index) { const n = g.attributes.position.count, ix = new (n > 65535 ? Uint32Array : Uint16Array)(n); for (let i = 0; i < n; i++) ix[i] = i; g.setIndex(new THREE.BufferAttribute(ix, 1)); }
    const lod = tr.lod ? 1 : !this.mau && li(g) ? 2 : 0, key = mat.uuid + (lod ? '|lod' + lod : '');
    let bk = this.b.get(key); if (!bk) { bk = { mat, lod, list: [] }; this.b.set(key, bk); }
    bk.list.push(g);
    return this;
};

Kit.prototype.rod = function (pts, r, c, o) {
    for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i], b = pts[i + 1], d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), L = d.length(); if (L < 1e-4) continue;
        this.add(G.bar, LM(c), Object.assign({ p: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], q: new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()), s: [r * 2, L, r * 2] }, o));
    }
    return this;
};
Kit.prototype.line = function (pts) { return this.fine(pts); };

Kit.prototype.fine = function (pts) {
    for (let i = 0; i < pts.length - 1; i++) this.fs.push(pts[i][0], pts[i][1], pts[i][2], pts[i + 1][0], pts[i + 1][1], pts[i + 1][2]);
    return this;
};

const TRANG = new THREE.Color(1, 1, 1);
function freeArray() { this.array = null; }
function slim(g) {
    const n = g.attributes.normal;
    if (n && n.array instanceof Float32Array) {
        const a = n.array, N = n.count, q = new Int8Array(N * 4);
        for (let i = 0; i < N; i++) for (let j = 0; j < 3; j++) q[i * 4 + j] = Math.round(Math.max(-1, Math.min(1, a[i * 3 + j])) * 127);
        g.setAttribute('normal', new THREE.BufferAttribute(q, 4, true));
    }
    g.computeBoundingSphere();
    for (const k in g.attributes) g.attributes[k].onUpload(freeArray);
    if (g.index) g.index.onUpload(freeArray);
    return g;
}
Kit.prototype.flush = function (parent) {
    const fam = new Map(); for (const b of this.b.values()) if (b.list.length) { const k = (b.mat.userData.fam || b.mat.uuid) + b.lod; if (!fam.has(k)) fam.set(k, []); fam.get(k).push(b); }
    for (const bs of fam.values()) {
        const lod = bs[0].lod, one = !bs[0].mat.userData.fam, k = !one && this.trang && /^(rib|k9)/.test(bs[0].mat.userData.fam) ? this.trang : 1;
        const mat = one ? bs[0].mat : famOf(bs[0].mat, k), list = one ? mat.vertexColors ? bs[0].list.map(g => tint(g, TRANG)) : bs[0].list : bs.flatMap(b => b.list.map(g => tint(g, k === 1 || sangTrung(b.mat.color) ? b.mat.color : b.mat.color.clone().multiplyScalar(1 / k))));
        const mesh = new THREE.Mesh(slim(list.length === 1 ? list[0] : mergeGeometries(list, false)), mat);
        mesh.castShadow = !SHEER.has(mesh.material); mesh.receiveShadow = true; parent.add(mesh);
        if (lod === 1) { mesh.visible = false; detailObjs.push(mesh); } else if (lod) liObjs.push(mesh);
    }
    if (this.fs.length) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.fs, 3)); this.f.push(g); }
    if (this.f.length) {
        const ls = new THREE.LineSegments(slim(mergeGeometries(this.f, false)), fineMat);
        ls.renderOrder = 4; ls.visible = false; parent.add(ls); detailObjs.push(ls);
    }
    if (this.pr.length) { const m = new THREE.Mesh(slim(mergeGeometries(this.pr, false)), PRINT.mat); m.castShadow = m.receiveShadow = true; parent.add(m); this.pr = []; }
    if (this.cane) this.flushCane(parent); if (this.trees) this.flushTrees(parent);
    this.flushLive(parent);
    this.b.clear(); this.f.length = 0; this.fs = [];
};

const ROUND = 36, ROUND_BIG = 72;
const G = {
    box: new THREE.BoxGeometry(1, 1, 1),
    bar: (() => { const g = new THREE.BoxGeometry(1, 1, 1); const p = [], n = [], o = g.attributes; for (const v of [0, 1, 2, 3, 4, 5, 6, 7, 16, 17, 18, 19, 20, 21, 22, 23]) { p.push(o.position.getX(v), o.position.getY(v), o.position.getZ(v)); n.push(o.normal.getX(v), o.normal.getY(v), o.normal.getZ(v)); } const h = new THREE.BufferGeometry(); h.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); h.setAttribute("normal", new THREE.Float32BufferAttribute(n, 3)); h.setIndex([0, 4, 8, 12].flatMap(b => [b, b + 2, b + 1, b + 2, b + 3, b + 1])); return h; })(),
    cyl: new THREE.CylinderGeometry(1, 1, 1, ROUND, 1),
    cyl12: new THREE.CylinderGeometry(1, 1, 1, 20, 1),
    cyl8: new THREE.CylinderGeometry(1, 1, 1, 8, 1),
    cyl5: new THREE.CylinderGeometry(1, 1, 1, 5, 1),
    ong5: new THREE.CylinderGeometry(1, 1, 1, 5, 1, true),
    cone: new THREE.ConeGeometry(1, 1, ROUND, 1),
    cone8: new THREE.ConeGeometry(1, 1, 8, 1),
    sph: new THREE.SphereGeometry(1, ROUND, 20),
    dome: new THREE.SphereGeometry(1, ROUND, 10, 0, 6.2832, 0, Math.PI / 2),
    rock: new THREE.DodecahedronGeometry(1, 0),
    crumb: new THREE.TetrahedronGeometry(1, 0),
    torus: new THREE.TorusGeometry(1, 0.06, 8, ROUND)
};

const GOC = new Map(), GOC_R = [0.35, 0.9, 2];
{
    const tru = n => new THREE.CylinderGeometry(1, 1, 1, n, 1), cau = (a, b) => new THREE.SphereGeometry(1, a, b), vom = (a, b) => new THREE.SphereGeometry(1, a, b, 0, 6.2832, 0, Math.PI / 2), non = n => new THREE.ConeGeometry(1, 1, n, 1), vanh = (a, b) => new THREE.TorusGeometry(1, 0.06, a, b);
    GOC.set(G.cyl, [tru(8), tru(12), tru(20)]).set(G.cyl12, [tru(8), tru(12), G.cyl12]).set(G.sph, [cau(8, 6), cau(12, 8), cau(20, 12)]).set(G.dome, [vom(8, 3), vom(12, 4), vom(20, 6)]).set(G.cone, [non(8), non(12), non(20)]).set(G.torus, [vanh(4, 12), vanh(5, 18), vanh(6, 26)]);
}
function gocThua(geo, s) { const l = GOC.get(geo); if (!l) return geo; const r = Math.max(Math.abs(s[0]), Math.abs(s[2]), geo === G.cyl || geo === G.cyl12 || geo === G.cone ? 0 : Math.abs(s[1])); for (let i = 0; i < 3; i++) if (r < GOC_R[i]) return l[i]; return geo; }
const rad = d => d * Math.PI / 180;
const mergeAll = list => mergeGeometries(list.map(g => g.index ? g.toNonIndexed() : g), false);

function rng(seed) { let s = seed || 1; return () => (s = (s * 1103515245 + 12345) & 0x7fffffff, s / 0x7fffffff); }

function noise2(x, y) {
    const h = (i, j) => { const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return s - Math.floor(s); };
    const i = Math.floor(x), j = Math.floor(y); let u = x - i, v = y - j; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v);
    return (h(i, j) * (1 - u) + h(i + 1, j) * u) * (1 - v) + (h(i, j + 1) * (1 - u) + h(i + 1, j + 1) * u) * v;
}

function cutRects(rect, holes) {
    let out = [rect];
    for (const [a, b, c, d] of holes || []) out = out.flatMap(([x0, x1, z0, z1]) => {
        if (a >= x1 || b <= x0 || c >= z1 || d <= z0) return [[x0, x1, z0, z1]];
        const l = Math.max(a, x0), r = Math.min(b, x1), k = [];
        if (l > x0) k.push([x0, l, z0, z1]); if (r < x1) k.push([r, x1, z0, z1]);
        if (c > z0) k.push([l, r, z0, c]); if (d < z1) k.push([l, r, d, z1]);
        return k;
    });
    return out;
}

function quad(K, c, p0, p1, p2, p3) {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([...p0, ...p1, ...p2, ...p0, ...p2, ...p3], 3)); g.computeVertexNormals();
    K.add(g, LM(c, { side: THREE.DoubleSide }), { edge: false }); K.line([p0, p1, p2, p3, p0]);
}

function turned(K, x, z, ry, fn) { placed(K, new THREE.Matrix4().makeRotationY(ry).setPosition(x, 0, z), fn); }

function placed(K, m, fn) {
    const k = new Kit(), v = new THREE.Vector3(); k.mau = K.mau; fn(k); for (const g of k.pr) K.pr.push(g.applyMatrix4(m));
    for (const [key, bk] of k.b) { let t = K.b.get(key); if (!t) K.b.set(key, t = { mat: bk.mat, lod: bk.lod, list: [] }); for (const g of bk.list) t.list.push(g.applyMatrix4(m)); }
    for (const g of k.f) K.f.push(g.applyMatrix4(m));
    for (let i = 0; i < k.fs.length; i += 3) { v.set(k.fs[i], k.fs[i + 1], k.fs[i + 2]).applyMatrix4(m); K.fs.push(v.x, v.y, v.z); }
}
