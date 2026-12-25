const LIVE = [];
const midObjs = [];
const TPL = {}, TPL_FN = {};
const TPL_THAT = new Set(['caneTruck', 'caneGate', 'truckWheel', 'truckWheelLo']);
function tplParts(name) {
    if (TPL[name]) return TPL[name];
    const k = new Kit(), nhom = new Map(); k.mau = !TPL_THAT.has(name); TPL_FN[name](k);
    for (const { mat, list, lod } of k.b.values()) { const f = !mat.userData.rieng && mat.userData.fam, nho = lod === 2, key = (f || mat.uuid) + nho; let n = nhom.get(key); if (!n) nhom.set(key, n = { mat: f ? famOf(mat) : mat, list: [], nho }); for (const g of list) n.list.push(f ? tint(g, mat.color) : g); }
    return TPL[name] = [...nhom.values()].sort((a, b) => a.nho - b.nho).map(({ mat, list, nho }) => ({ mat, nho, g: slim(list.length === 1 ? list[0] : mergeGeometries(list, false)) }));
}
function instances(parent, name, n, o) {
    let shared = null; const set = tplParts(name).map(({ g, mat, nho }) => {
        const m = new THREE.InstancedMesh(g, mat, n); if (shared) m.instanceMatrix = shared; else { shared = m.instanceMatrix; shared.setUsage(THREE.DynamicDrawUsage); }
        m.userData.live = true; m.castShadow = !(o && (o.lod || o.mid)); m.receiveShadow = true; m.frustumCulled = !(o && o.loose); parent.add(m);
        if (o && o.lod) { m.visible = false; detailObjs.push(m); } else if (o && o.mid) midObjs.push(m); else if (nho) liObjs.push(m);
        return m;
    });
    return { set, a: shared.array, up: () => { shared.needsUpdate = true; }, on: () => parent.visible && set[0].visible };
}

function spin(K, name, p, axis, s, sp, o) {
    if (!o && Math.max(...(Array.isArray(s) ? s : [s])) < 1.25) o = { mid: true };
    const key = name + (o ? o.lod ? '|lod' : '|mid' : ''); let l = K.sp.get(key); if (!l) K.sp.set(key, l = { name, o, list: [] });
    l.list.push({ p, axis: axis || [0, 1, 0], s: Array.isArray(s) ? s : [s, s, s], sp, ph: (l.list.length * 1.7) % 6.283 }); return K;
}
Kit.prototype.flushLive = function (parent) {
    for (const { name, o, list } of this.sp.values()) {
        const n = list.length, I = instances(parent, name, n, o), a = I.a, B = new Float32Array(n * 6), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), Y = new THREE.Vector3(0, 1, 0);
        list.forEach((q, i) => { Q.setFromUnitVectors(Y, new THREE.Vector3(...q.axis).normalize()); M.compose(new THREE.Vector3(...q.p), Q, new THREE.Vector3(...q.s)); M.toArray(a, i * 16); B.set([a[i * 16], a[i * 16 + 1], a[i * 16 + 2], a[i * 16 + 8], a[i * 16 + 9], a[i * 16 + 10]], i * 6); });
        const step = (dt, t) => {
            for (let i = 0; i < n; i++) {
                const q = list[i], g = q.ph + q.sp * t, c = Math.cos(g), s = Math.sin(g), k = i * 16, b = i * 6;
                for (let j = 0; j < 3; j++) { a[k + j] = B[b + j] * c - B[b + 3 + j] * s; a[k + 8 + j] = B[b + j] * s + B[b + 3 + j] * c; }
            }
            I.up();
        };
        step(0, 0); LIVE.push({ on: I.on, step });
    }
    for (const f of this.live) f(parent);
    this.sp.clear(); this.live.length = 0;
};

function drift(K, A, B, side, sp, items, o) {
    o = o || {}; const L = Math.hypot(B[0] - A[0], B[1] - A[1], B[2] - A[2]), by = new Map(), inn = o.inn == null ? 1.2 : o.inn, out = o.out == null ? 0.8 : o.out;
    for (const q of items) { let l = by.get(q.name); if (!l) by.set(q.name, l = []); l.push(q); }
    K.live.push(parent => {
        for (const [name, list] of by) {
            const n = list.length, I = instances(parent, name, n, { lod: o.lod, mid: !o.lod && name !== 'stick' && name !== 'stickD' && name !== 'baleBox' }), a = I.a, B9 = new Float32Array(n * 9), M = new THREE.Matrix4();
            list.forEach((q, i) => { M.makeRotationFromEuler(new THREE.Euler(q.r[0], q.r[1], q.r[2])).scale(new THREE.Vector3(...q.s)); const e = M.elements; B9.set([e[0], e[1], e[2], e[4], e[5], e[6], e[8], e[9], e[10]], i * 9); a[i * 16 + 15] = 1; });
            const step = (dt, t) => {
                const d = o.beat ? o.beat(t) : sp * t / L;
                for (let i = 0; i < n; i++) {
                    const q = list[i], u = ((q.u + d) % 1 + 1) % 1, e = Math.max(0.001, Math.min(1, u * L / inn, (1 - u) * L / out)), k = i * 16, b = i * 9;
                    for (let c = 0; c < 3; c++) for (let j = 0; j < 3; j++) a[k + c * 4 + j] = B9[b + c * 3 + j] * e;
                    a[k + 12] = A[0] + (B[0] - A[0]) * u + side[0] * q.side; a[k + 13] = A[1] + (B[1] - A[1]) * u + q.up; a[k + 14] = A[2] + (B[2] - A[2]) * u + side[1] * q.side;
                }
                I.up();
            };
            step(0, 0); LIVE.push({ on: I.on, step });
        }
    });
}

function pour(K, p, y1, v, name, n, spread, size, seed) {
    const h = p[1] - y1, T = Math.sqrt(2 * h / 30), R = rng(seed || 91), list = [];
    for (let i = 0; i < n; i++) list.push({ u: R(), dx: (R() - 0.5) * spread, dz: (R() - 0.5) * spread, s: size * (0.6 + R() * 0.8), r: R() * 6.28 });
    K.live.push(parent => {
        const I = instances(parent, name, n, { loose: true, mid: true }), a = I.a, M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), P = new THREE.Vector3(), S = new THREE.Vector3();
        const step = (dt, t) => {
            for (let i = 0; i < n; i++) {
                const q = list[i], u = (q.u + t / T) % 1, w = 0.6 + u * 0.7;
                M.compose(P.set(p[0] + q.dx * w + v[0] * u * T, p[1] - h * u * u, p[2] + q.dz * w + v[1] * u * T), Q.setFromEuler(E.set(q.r + u * 5, q.r, u * 4)), S.setScalar(q.s)); M.toArray(a, i * 16);
            }
            I.up();
        };
        step(0, 0); LIVE.push({ on: I.on, step });
    });
}

function beltItems(load, len, w, a, pitch, seed) {
    const R = rng(seed), out = [], P = (name, up, r, s, spr, u) => out.push({ name, u: u == null ? R() : u, side: (R() - 0.5) * w * (spr == null ? 0.5 : spr), up, r, s });
    if (load === 'carton' || load === 'crateB') { const n = Math.max(2, Math.round(len / 3.4)); for (let i = 0; i < n; i++) P(load, 0.94, [0, -a, 0], [1.9, 1.1, 1.3], 0, i / n); return out; }
    if (load === 'bag') { const n = Math.max(2, Math.round(len / 3.1)); for (let i = 0; i < n; i++) P('bag', 0.72, [0, -a + (R() - 0.5) * 0.08, 0], [2.2, 0.9, 1.4], 0, i / n); return out; }
    const n = Math.round(len * ({ sugar: 13, bagasse: 12, cane: 10 })[load] * w / 3.2);
    for (let i = 0; i < n; i++) {
        if (load === 'cane') P(i % 3 ? 'stick' : 'stickD', 0.42 + R() * 0.42, [0, -a + (R() - 0.5) * 0.7, Math.PI / 2 + pitch], [0.14, 1.6 + R() * 1.6, 0.14]);
        else if (load === 'bagasse') P(i % 2 ? 'shred' : 'shredD', 0.4 + R() * 0.34, [R() * 0.6, R() * 6, R() * 0.6], [0.8 + R() * 0.6, 0.14, 0.26]);
        else { const s = 0.2 + R() * 0.26; P(i % 3 ? 'grain' : 'grainD', 0.38 + R() * 0.2, [R() * 3, R() * 3, 0], [s, s * 0.7, s], 0.42); }
    }
    return out;
}
