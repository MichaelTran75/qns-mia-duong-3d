const osc = () => ({ y: null, v: 0 }), nhun = (o, to, hz, z, dt) => { if (o.y === null) { o.y = to; return to; } const w = hz * 6.28318, n = Math.max(1, Math.ceil(dt * 240)), h = dt / n; for (let i = 0; i < n; i++) { o.v += (w * w * (to - o.y) - 2 * z * w * o.v) * h; o.y += o.v * h; } return o.y; };

const _c0 = new THREE.Vector3(), nghieng = (g, c, dy, roll, pitch, yaw = 0) => { g.rotation.set(roll, yaw, pitch); _c0.set(...c).applyEuler(g.rotation); g.position.set(c[0] - _c0.x, c[1] - _c0.y + dy, c[2] - _c0.z); };
const vet = (x, z, l) => (groundY(x - l, z - 0.1) + groundY(x, z - 0.1) + groundY(x + l, z - 0.1) + groundY(x - l, z + 0.1) + groundY(x, z + 0.1) + groundY(x + l, z + 0.1)) / 6;
for (const t of trains) { t.b = Array.from({ length: 12 }, osc); t.v = 0; t.px = t.off; t.ga = 0; }
const mg = { b: Array.from({ length: 12 }, osc), k: 1 };
let frG = -1e9;

const rung = (t, a, k = 0) => a * (Math.sin(t * 73 + k) * 0.5 + Math.sin(t * 101 + k * 2.3) * 0.33 + Math.sin(t * 131 + k * 4.1) * 0.25);
function nhunXe(tr, dt, i) {
    const X = TX + tr.off, y = tr.wheels.map(w => vet(X + w.x, TZ + w.z, w.R * 0.16)), id = f => tr.wheels.map((w, k) => f(w) ? k : -1).filter(k => k >= 0), side = l => l.sort((a, b) => tr.wheels[a].z - tr.wheels[b].z);
    const vNow = dt > 0 ? (tr.off - tr.px) / dt : tr.v, a = dt > 0 ? (vNow - tr.v) / Math.max(dt, 0.008) : 0; tr.px = tr.off; tr.v += (vNow - tr.v) * (1 - Math.exp(-dt * 6)); tr.ga += (clamp(Math.abs(tr.v) * 0.25 + Math.max(0, a) * 0.6) - tr.ga) * (1 - Math.exp(-dt * 3));
    const [r0, r1] = tr.ir || (tr.ir = side(id(w => w.x > 4 && w.x < 6))), [f0, f1] = tr.if || (tr.if = side(id(w => w.x > 6))), B = tr.b, L = tr.level || 0;

    const yr = nhun(B[0], (y[r0] + y[r1]) / 2 + 0.86 - 0.048, 2.5, 0.17, dt), yf = nhun(B[1], (y[f0] + y[f1]) / 2 + 0.6 - 0.034, 3.1, 0.17, dt), ro = nhun(B[2], (y[r0] - y[r1]) / 1.84, 1.9, 0.13, dt), rf = nhun(B[3], (y[f0] - y[f1]) / 1.72, 4, 0.3, dt), t = tau + i * 0.37, e = 1 + 1.6 * tr.ga;
    const pit = Math.atan2((yf - 0.58) - (yr - 0.83), 2.5) + tr.ga * 0.006; nghieng(tr.K, [4.75, 0.83, 0], yr - 0.83 + rung(t, 0.0011 * e), ro + rung(t, 0.0009 * e, 2), pit + rung(t, 0.0005 * e, 5)); tr.X.rotation.set(rung(t, 0.007 * e, 1), 0, rung(t, 0.006 * e, 3));

    const wh = tr.iw || (tr.iw = id(w => w.x < 4)), ws = wh.map((k, n) => nhun(B[4 + n], y[k] + 0.58 - 0.022 - 0.028 * L, 5, 0.3, dt)), hz = 2.7 - 0.9 * L, mean = (ws[0] + ws[1] + ws[2] + ws[3]) / 4; let sl = 0, sr = 0; wh.forEach((k, n) => { if (tr.wheels[k].z < 0) sl += ws[n] / 2; else sr += ws[n] / 2; });
    const yb = nhun(B[8], mean - 0.035 * L, hz, 0.11, dt), rb = nhun(B[9], (sl - sr) / 1.72, 1.55 - 0.45 * L, 0.1, dt), hook = yr - 0.83 + (3.95 - 4.75) * pit; nghieng(tr.M, [-0.275, 0.56, 0], yb - 0.56, rb, Math.atan2(hook - (yb - 0.56), 4.225));
    const lai = 0.028 * Math.sin(tau * 0.43 + i) + 0.012 * Math.sin(tau * 1.31);
    tr.wheels.forEach((w, k) => { const f = k === f0 || k === f1, r = k === r0 || k === r1, n = wh.indexOf(k), rl = f ? rf : r ? ro : 0; w.g.position.y = f ? yf - rf * w.z : r ? yr - ro * w.z : ws[n]; w.g.rotation.set(rl, f ? lai : 0, -((S + tr.off) / (w.R - 0.012)) % 6.28318); });
}
function nhunMay(dt) {
    const xs = [-1.55, -0.9, -0.25, 0.4, 1.0], h = s => xs.map(x => groundY(x, s * TRK.z)), l = h(-1), r = h(1), B = mg.b, m = a => a.reduce((p, q) => p + q, 0) / 5, sl = a => a.reduce((p, q, i) => p + q * (xs[i] + 0.26), 0) / 4.2, on = 0.55 + 0.45 * spd, e = on * (state === 'run' ? 1 : 0.7);
    const y = nhun(B[0], (m(l) + m(r)) / 2 + 0.066, 2.4, 0.24, dt), ro = nhun(B[1], (m(l) - m(r)) / 1.72, 1.7, 0.2, dt), pi = nhun(B[2], (sl(l) + sl(r)) / 2 - 0.004 * (1 - spd), 2.1, 0.22, dt), vy = rung(tau, 0.0019 * e);
    nghieng(H, [-0.35, 0.3, 0], y + vy, ro + rung(tau, 0.0011 * e, 2), pi + rung(tau, 0.0007 * e, 4));

    const cy = nhun(B[3], y, 3.4, 0.14, dt) - y, cr = nhun(B[4], ro, 2.6, 0.12, dt) - ro, cp = nhun(B[5], pi, 2.8, 0.12, dt) - pi; CAB.position.y = 2.05 + clamp(cy, -0.012, 0.012) - vy * 0.6; CAB.rotation.set(clamp(cr, -0.012, 0.012) + rung(tau, 0.0008 * e, 7), 0, clamp(cp, -0.012, 0.012) + rung(tau, 0.0006 * e, 9));
    const by = nhun(B[6], pi, 1.35, 0.07, dt) - pi, bz = nhun(B[7], ro, 1.1, 0.08, dt) - ro; nghieng(BOOM, [2.75, 1.95, 0], 0, bz * 0.6, by * 1.3 + rung(tau, 0.0011 * e, 6), bz * 0.35);
    const ax = nhun(B[8], ro + cr, 1.7, 0.035, dt), az = nhun(B[9], pi + cp, 1.55, 0.035, dt); ANT.rotation.set((ax - ro) * 3.4 + rung(tau, 0.011 * e, 3), 0, (az - pi) * 3.4 + 0.05 * spd + rung(tau, 0.009 * e, 8)); PIPE.rotation.set(rung(tau, 0.0042 * e, 1), 0, rung(tau, 0.0036 * e, 5));
    E.rotation.order = 'YXZ'; E.rotation.z = (nhun(B[10], pi, 1.6, 0.09, dt) - pi) * 0.5 + rung(tau, 0.0008 * e, 11); mg.k = e;
}
function nhunHet(dt) {

    trains.forEach((t, i) => { const x = TX + t.off; (i ? DATU.uAx2 : DATU.uAx).value.set(x + 7.25, x + 4.75, x + 0.4, x - 0.95); if (t.off < 16) frG = Math.max(frG, S + x + 7.25); }); DATU.uFr.value = clamp(frG - S, -60, 60);
    trains.forEach((t, i) => { if (Math.abs(t.off) < 58) nhunXe(t, dt, i); }); nhunMay(dt);
}
