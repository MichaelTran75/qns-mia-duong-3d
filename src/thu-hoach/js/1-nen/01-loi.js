import * as THREE from 'https://esm.sh/three@0.170.0';
import { RoundedBoxGeometry } from 'https://esm.sh/three@0.170.0/examples/jsm/geometries/RoundedBoxGeometry.js';

const V = 1.0;
const ROW = 1.5;
const CUT = 2.6, TOPX = 5.95, TOPH = 2.2;
const KF = 1.7;
const RIDGE = 0.07;
const TZ = -4.5, TX = -5.72;
const SUN = new THREE.Vector3(-0.46, 0.62, -0.66).normalize();

const rng = seed => { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const hash = (k, j) => { const s = Math.sin(k * 127.1 + j * 311.7) * 43758.5453; return s - Math.floor(s); };
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lerp = (a, b, t) => a + (b - a) * t, smooth = t => { t = clamp(t); return t * t * (3 - 2 * t); };
const v3 = a => a.isVector3 ? a : new THREE.Vector3(a[0], a[1], a[2]);
const UP = new THREE.Vector3(0, 1, 0);

function mergeGeos(list) {
    let nv = 0, ni = 0;
    for (const g of list) { nv += g.attributes.position.count; ni += g.index ? g.index.count : g.attributes.position.count; }
    const P = new Float32Array(nv * 3), N = new Float32Array(nv * 3), U = new Float32Array(nv * 2), I = nv > 65535 ? new Uint32Array(ni) : new Uint16Array(ni);
    let v = 0, k = 0;
    for (const g of list) {
        const n = g.attributes.position.count;
        P.set(g.attributes.position.array, v * 3); N.set(g.attributes.normal.array, v * 3); if (g.attributes.uv) U.set(g.attributes.uv.array, v * 2);
        if (g.index) { const a = g.index.array; for (let i = 0; i < a.length; i++) I[k++] = a[i] + v; } else for (let i = 0; i < n; i++) I[k++] = i + v;
        v += n;
    }
    const o = new THREE.BufferGeometry();
    o.setAttribute('position', new THREE.BufferAttribute(P, 3)); o.setAttribute('normal', new THREE.BufferAttribute(N, 3)); o.setAttribute('uv', new THREE.BufferAttribute(U, 2)); o.setIndex(new THREE.BufferAttribute(I, 1));
    return o;
}

const O_DAT = [];
function chiaO(inst, L, lam, X0, pad = 1.2, W = 8, D = 9) {
    const o = new Map(); for (const a of inst) { const x = ((a[0] % L) + L) % L, z = a.length > 8 ? a[8] : 0, k = Math.floor(x / W) + '|' + Math.floor(z / D); let q = o.get(k); if (!q) o.set(k, q = { l: [], x0: 1e9, x1: -1e9, z0: 1e9, z1: -1e9 }); q.l.push(a.slice(0, 8)); q.x0 = Math.min(q.x0, x); q.x1 = Math.max(q.x1, x); q.z0 = Math.min(q.z0, z); q.z1 = Math.max(q.z1, z); }
    for (const q of o.values()) { const m = lam(q.l), c = m.geometry.boundingSphere = new THREE.Sphere(); m.frustumCulled = true; const xa = m.userData.xa; if (xa) xa[0].boundingSphere = c; O_DAT.push({ c, m, g: m.geometry, xa, L, X0, x: (q.x0 + q.x1) / 2, h: (q.x1 - q.x0) / 2 + pad, z: (q.z0 + q.z1) / 2, d: (q.z1 - q.z0) / 2 + pad }); }
}
function doiO(S, P) {
    for (const o of O_DAT) { let x = (o.x - S - o.X0) % o.L; if (x < 0) x += o.L; const vat = x < o.h || x > o.L - o.h, h = vat ? o.L / 2 + o.h : o.h;
        o.c.center.set(vat ? o.X0 + o.L / 2 : o.X0 + x, 1.3, o.z); o.c.radius = Math.hypot(h, o.d, 1.6);
        if (o.xa) o.m.geometry = Math.hypot(Math.max(0, Math.abs(P.x - o.c.center.x) - h), P.y - 1, Math.max(0, Math.abs(P.z - o.z) - o.d)) > o.xa[1] ? o.xa[0] : o.g; }
}

const _geo = new Map();
const cached = (k, f) => { let g = _geo.get(k); if (!g) _geo.set(k, g = f()); return g; };
const R3 = x => Math.round(x * 1000) / 1000;

const cylGeo = (r0, r1, h, seg = 20, bev = 0.12) => cached(`c${R3(r0)}|${R3(r1)}|${R3(h)}|${seg}|${bev}`, () => {
    const b = Math.min(bev * Math.max(r0, r1), h * 0.3, 0.02), pts = [[0, 0], [Math.max(0, r0 - b), 0], [r0, b], [r1, h - b], [Math.max(0, r1 - b), h], [0, h]].map(p => new THREE.Vector2(p[0], p[1]));
    const out = []; for (let i = 0; i < pts.length - 1; i++) if (pts[i].distanceTo(pts[i + 1]) > 1e-6) out.push(new THREE.LatheGeometry([pts[i], pts[i + 1]], seg));
    return mergeGeos(out);
});
const boxGeo = (w, h, d, r) => cached(`b${R3(w)}|${R3(h)}|${R3(d)}|${R3(r)}`, () => r < 0.0035 ? new THREE.BoxGeometry(w, h, d) : new RoundedBoxGeometry(w, h, d, r > 0.024 ? 3 : 1, Math.min(r, w * 0.49, h * 0.49, d * 0.49)));

class Part {
    constructor() { this.m = new Map(); this.M = new THREE.Matrix4(); this.stack = []; this.base = null; }
    at(p, r, fn) {
        const m = new THREE.Matrix4().compose(v3(p), new THREE.Quaternion().setFromEuler(new THREE.Euler(...(r || [0, 0, 0]))), new THREE.Vector3(1, 1, 1));
        const old = this.base; this.base = old ? old.clone().multiply(m) : m; fn(this); this.base = old; return this;
    }
    geo(mat, g, p = [0, 0, 0], r = null, s = null) {
        const q = r ? (r.isQuaternion ? r : new THREE.Quaternion().setFromEuler(new THREE.Euler(r[0], r[1], r[2]))) : new THREE.Quaternion();
        const m = new THREE.Matrix4().compose(v3(p), q, s ? v3(s) : new THREE.Vector3(1, 1, 1)); if (this.base) m.premultiply(this.base);
        const c = g.clone().applyMatrix4(m);
        if (m.determinant() < 0) { if (!c.index) c.setIndex([...Array(c.attributes.position.count).keys()]); const a = c.index.array; for (let i = 0; i < a.length; i += 3) { const t = a[i]; a[i] = a[i + 1]; a[i + 1] = t; } }
        if (!this.m.has(mat)) this.m.set(mat, []); this.m.get(mat).push(c); return this;
    }
    box(mat, x, y, z, w, h, d, r = null, bev = 0.012) { return this.geo(mat, boxGeo(w, h, d, bev), [x, y, z], r); }
    rod(mat, a, b, r0, r1 = r0, seg = 16) {
        a = v3(a); b = v3(b); const d = b.clone().sub(a), L = d.length(); if (L < 1e-5) return this;
        return this.geo(mat, cylGeo(r0, r1, L, seg), a, new THREE.Quaternion().setFromUnitVectors(UP, d.divideScalar(L)));
    }
    tube(mat, pts, r, seg = 24, rad = 8) { return this.geo(mat, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(v3), false, 'centripetal'), seg, r, rad)); }
    hose(mat, a, b, sag, r = 0.016) { a = v3(a); b = v3(b); const m = a.clone().add(b).multiplyScalar(0.5); m.y -= sag; return this.tube(mat, [a, a.clone().lerp(m, 0.55).add(new THREE.Vector3(0, -sag * 0.25, 0)), m, b.clone().lerp(m, 0.55).add(new THREE.Vector3(0, -sag * 0.25, 0)), b], r, 20, 7); }

    plate(mat, pts, z, t, bev = 0.008, holes = []) {
        const sh = new THREE.Shape(pts.map(p => new THREE.Vector2(p[0], p[1])));
        for (const h of holes) { if (h.r) { const c = new THREE.Path(); c.absarc(h.x, h.y, h.r, 0, 6.2832, true); sh.holes.push(c); } else sh.holes.push(new THREE.Path(h.map(p => new THREE.Vector2(p[0], p[1])))); }
        return this.geo(mat, new THREE.ExtrudeGeometry(sh, { depth: Math.max(0.001, t - 2 * bev), bevelEnabled: bev > 0, bevelSize: bev, bevelThickness: bev, bevelSegments: 2, curveSegments: 20 }).translate(0, 0, -t / 2 + bev), [0, 0, z]);
    }
    bolts(mat, list, n = [0, 0, 1], r = 0.014) { const q = new THREE.Quaternion().setFromUnitVectors(UP, v3(n).clone().normalize()); const g = cylGeo(r, r, r * 1.1, 6, 0.15), w = cylGeo(r * 1.5, r * 1.5, r * 0.3, 14, 0.2); for (const p of list) { this.geo(mat, w, p, q); this.geo(mat, g, p, q); } return this; }

    ram(a, b, r = 0.045, k = 0.56) {
        a = v3(a); b = v3(b); const at = t => a.clone().lerp(b, t);
        this.rod(MAT.dark, a, at(k), r, r, 20); this.rod(MAT.dark, at(k - 0.02), at(k + 0.02), r * 1.18, r * 1.18, 20); this.rod(MAT.chrome, at(k), b, r * 0.52, r * 0.52, 16);
        for (const p of [a, b]) this.geo(MAT.steel, cylGeo(r * 0.95, r * 0.95, r * 2.6, 18), p.clone().add(new THREE.Vector3(0, 0, -r * 1.3)), [Math.PI / 2, 0, 0]);
        this.hose(MAT.rubber, at(0.06).add(new THREE.Vector3(0, r, 0)), at(k - 0.05).add(new THREE.Vector3(0, r, 0)), -r * 0.9, 0.011); return this;
    }
    build(parent, o = {}) {
        const g = new THREE.Group();
        for (const [mat, l] of this.m) { const mesh = new THREE.Mesh(mergeGeos(l), mat); mesh.castShadow = o.cast !== false && !mat.userData.noCast; mesh.receiveShadow = true; g.add(mesh); }
        if (o.p) g.position.set(...o.p); if (o.r) g.rotation.set(...o.r); if (parent) parent.add(g); return g;
    }
}
