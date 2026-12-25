const DUMP = { up: 1.6, top: 9.4, down: 13.4, flat: 18.4, stay: 19.6, tilt: 0.82, slide: 5.6, belt: 1.25, end: 41 };
const ease = (a, b, t) => { const u = Math.min(1, Math.max(0, (t - a) / (b - a))); return u * u * (3 - 2 * u); };
const dumpTilt = u => DUMP.tilt * (ease(DUMP.up, DUMP.top, u) - ease(DUMP.down, DUMP.flat, u));

const BED = { x0: -7.2, x1: 3.2, y: 1.72, w: 1.5, stop: 7.15 };

const STALKS = (() => {
    const R = rng(23), out = [], nz = 11, ny = 13;
    for (let k = 0; k < 3; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nz; i++) {
        const L = 3.5 + R() * 0.9, z = ((i + 0.5) / nz * 2 - 1) * (BED.w - 0.1) + (R() - 0.5) * 0.12, crown = 1 - 0.13 * Math.pow(z / BED.w, 2);
        const x = Math.min(BED.x1 - 0.1 - L / 2, Math.max(BED.x0 + 0.02 + L / 2, BED.x0 + 1.9 + k * 3.3 + (R() - 0.5) * 1.3));
        out.push({ x, y: BED.y + 0.12 + (j + 0.5) / ny * 3.75 * crown + (R() - 0.5) * 0.1, z, L, r: 0.115 + R() * 0.045, pit: (R() - 0.5) * 0.09, yaw: (R() - 0.5) * 0.1, tone: Math.floor(R() * 5), h: j / ny });
    }
    return out;
})();
const STALK_TONE = [C.caneStalk, C.caneStalkD, C.stubble, 0x8f8455, 0xb5a873];

function stalkMatrix(a, i, x, y, z, pit, yaw, L, r) {
    const cp = Math.cos(pit), sp = Math.sin(pit), cy = Math.cos(yaw), sy = Math.sin(yaw), k = i * 16;
    a[k] = sp * cy * r; a[k + 1] = -cp * r; a[k + 2] = sp * sy * r; a[k + 3] = 0;
    a[k + 4] = cp * cy * L; a[k + 5] = sp * L; a[k + 6] = cp * sy * L; a[k + 7] = 0;
    a[k + 8] = -sy * r; a[k + 9] = 0; a[k + 10] = cy * r; a[k + 11] = 0;
    a[k + 12] = x; a[k + 13] = y; a[k + 14] = z; a[k + 15] = 1;
}
let stalkGeo = null, stalkTone = null;
function stalkMesh(shared) {
    if (!stalkGeo) { stalkGeo = slim(new THREE.CylinderGeometry(1, 1, 1, 6, 1)); stalkTone = new THREE.InstancedBufferAttribute(new Float32Array(STALKS.length * 3), 3); const c = new THREE.Color(); STALKS.forEach((s, i) => { c.setHex(STALK_TONE[s.tone]).toArray(stalkTone.array, i * 3); }); }
    const m = new THREE.InstancedMesh(stalkGeo, LM(0xffffff), STALKS.length); m.instanceColor = stalkTone; if (shared) m.instanceMatrix = shared;
    m.castShadow = m.receiveShadow = true; m.frustumCulled = false; return m;
}

const RISE = { len: Math.hypot(12.2, 6.2), cos: 12.2 / Math.hypot(12.2, 6.2), sin: 6.2 / Math.hypot(12.2, 6.2) };
const TUMBLE = (() => {
    const R = rng(61), A = 1.75, GR = 15, xr = YARD.xc - YARD.xh, y0 = 0.16;
    const list = STALKS.map(s => {
        const X = s.x + BED.stop, t0 = DUMP.slide + (1 - s.h) * 0.35 + R() * 0.4 + (s.x - BED.x0) * 0.05, d = s.x - BED.x0 + 0.1 + R() * 0.3, t1 = t0 + Math.sqrt(2 * d / A), th = dumpTilt(t1), c = Math.cos(th), n = Math.sin(th), v = A * (t1 - t0);
        const lx = -(X - d), Y = s.y + y0;
        return { s, t0, t1, th, x: lx * c + Y * n, y: -lx * n + Y * c, vy: -v * n, A, xe: xr + (R() - 0.5) * 1.5, ze: -s.z * 1.5 + (R() - 0.5) * 7.2, yaw: (R() - 0.5) * 0.9, drop: -0.9 - R() * 0.5, roll: (R() - 0.5) * 0.24, trim: 0.28 + R() * 0.3 };
    });
    const pileH = new Map();
    for (const q of [...list].sort((a, b) => a.t1 - b.t1)) {
        const est = q.t1 + 0.55, cell = Math.floor((q.ze - DUMP.belt * est) / 0.5); let h = 0; for (const e of [-1, 0, 1]) h = Math.max(h, (pileH.get(cell + e) || 0) - (e ? 0.12 : 0));
        q.h = h; pileH.set(cell, h + 0.115); q.ye = YARD.yb + 0.3 + h;
        const D = Math.max(0.15, q.y - q.ye); q.t2 = q.t1 + (q.vy + Math.sqrt(q.vy * q.vy + 2 * GR * D)) / GR; q.g = GR;
    }
    return list;
})();

function tumble(a, u, dir) {
    const th = dumpTilt(u), c = Math.cos(th), n = Math.sin(th); let busy = 0;
    TUMBLE.forEach((q, i) => {
        const s = q.s;
        if (u < q.t1) {
            const d = u > q.t0 ? 0.5 * q.A * (u - q.t0) * (u - q.t0) : 0, lx = -(s.x + BED.stop - d), Y = s.y + 0.16; busy = 1;
            return stalkMatrix(a, i, lx * c + Y * n, -lx * n + Y * c, -s.z, -s.pit - th, -s.yaw, s.L, s.r);
        }
        const over = q.t2 - q.t1;
        if (u < q.t2) {
            const w = u - q.t1, k = w / over, dive = q.drop * Math.sin(Math.min(1, k * 1.25) * Math.PI) * 0.55; busy = 1;
            return stalkMatrix(a, i, q.x + (q.xe - q.x) * k, q.y + q.vy * w - 0.5 * q.g * w * w, -s.z + (dir * q.ze + s.z) * k * k, (-s.pit - q.th) * (1 - k) + q.roll * k + dive, -s.yaw * (1 - k) + q.yaw * k, s.L, s.r);
        }
        const p = q.ze + DUMP.belt * (u - q.t2), e = p - YARD.flat, lev = 1 - (1 - q.trim) * ease(YARD.flat - 5.4, YARD.flat - 2.3, p);
        const k = Math.min(1, Math.max(0.0001, (RISE.len - e) / 1.2)), up = e > 0; if (k > 0.001) busy = 1;
        stalkMatrix(a, i, q.xe, q.ye - q.h * (1 - lev) + (up ? e * RISE.sin : 0), dir * (up ? YARD.flat + e * RISE.cos : p), q.roll * lev, q.yaw, s.L * k, s.r * k);
    });
    return busy;
}
