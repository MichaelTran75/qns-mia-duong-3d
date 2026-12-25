const LOOP = { x: gxVao(-21) - 12, r: 12.8 };

const haulY = (x, z) => x < -255 + VAO ? 0.16 + 0.04 * (1 - ease(44, 51, z)) + (x < CUT.xw + 6 ? 0.18 * (ease(40, 46, z) - ease(52, 58, z)) : 0) : 0.16;
const doan = { shift: 0 };

const khungXe = (x, z, a) => ({ x, z, c: Math.cos(a), s: -Math.sin(a), h: [7.3, 1.75] });
const khungHo = (p, q) => { let m = -1e9; const dx = q.x - p.x, dz = q.z - p.z; for (const [ux, uz] of [[p.c, p.s], [-p.s, p.c], [q.c, q.s], [-q.s, q.c]]) { const r = b => b.h[0] * Math.abs(b.c * ux + b.s * uz) + b.h[1] * Math.abs(-b.s * ux + b.c * uz); m = Math.max(m, Math.abs(dx * ux + dz * uz) - r(p) - r(q)); } return m; };
function haulFleet(parent) {
    const n = HAUL.n, NW = AXLE.length * 2, routes = YARD.zb.map((z, k) => haulPlan(z, 1 - k)), T = n * GAT.H, PAINT = [0x2f6fa6, 0xe4e0d6, 0x3f6f92, 0xb5493a, 0xe4e0d6, 0x4c78a8, 0x2f7a74, 0xe4e0d6, 0x2f6fa6, 0x5d6f7a, 0xe4e0d6, 0xb5493a];
    const body = instances(parent, 'caneTruck', n, { loose: true }), gate = instances(parent, 'caneGate', n, { loose: true }), wheel = instances(parent, 'truckWheel', n * NW, { loose: true });
    const cab = body.set.find(m => m.material === LM(CAB_PAINT)), col = new THREE.Color(); PAINT.forEach((c, i) => cab.setColorAt(i, col.setHex(c)));
    const lk = new Kit(); TPL_FN.caneTruck(lk); lk.b.clear(); const edges = new THREE.Group(); lk.flush(edges);
    const loadM = stalkMesh(); STALKS.forEach((s, i) => stalkMatrix(loadM.instanceMatrix.array, i, s.x, s.y, s.z, s.pit, s.yaw, s.L, s.r));
    const cars = PAINT.slice(0, n).map((c, i) => {
        const g = new THREE.Group(), load = i ? stalkMesh(loadM.instanceMatrix) : loadM; g.add(load);
        for (const o of edges.children) { const l = new THREE.LineSegments(o.geometry, o.material); l.renderOrder = 4; l.visible = o.visible; l.frustumCulled = false; g.add(l); if (o.material === fineMat) detailObjs.push(l); }
        parent.add(g); return { g, load, bay: 1 - i % 2, p: new Float64Array(5), u: -1 };
    });
    const M = new THREE.Matrix4(), MB = new THREE.Matrix4(), W = new THREE.Matrix4(), qr = new THREE.Quaternion(), Q = new THREE.Quaternion(), E = new THREE.Euler(), Zv = new THREE.Vector3(0, 0, 1), Yv = new THREE.Vector3(0, 1, 0), P = new THREE.Vector3(), ONE = new THREE.Vector3(1, 1, 1), qt = new THREE.Quaternion();
    const step = (dt, time) => {
        const t = doan.t = time + doan.shift + 58; for (const b of bays) if (b) b.u = -1;
        cars.forEach((c, i) => {
            const rt = routes[c.bay], tau = ((t - i * T / n) % T + T) % T, [x, z, a, odo, st] = haulAt(rt, tau, c.p), u = tau - rt.tags.do, th = u > 0 && u < DUMP.stay ? dumpTilt(u) : 0, bay = bays[c.bay]; c.u = u;
            if (bay && u >= 0 && u < T / (n / 2)) bay.u = u;
            Q.setFromAxisAngle(Yv, a); P.set(x, haulY(x, z), z);
            if (th) { const dx = x - YARD.xh, co = Math.cos(th), si = Math.sin(th); P.set(YARD.xh + dx * co + 0.16 * si, -dx * si + 0.16 * co, z); Q.premultiply(qt.setFromAxisAngle(Zv, -th)); }
            M.compose(P, Q, ONE); MB.copy(M);

            if (!th) { const f = (x < -255 + VAO ? 1 : 0.22) * Math.min(1, Math.abs(odo - (c.o1 || odo)) / Math.max(dt || 1, 1e-3) / 3), kf = c.fill >= 1 ? 0.7 : 1; c.f = (c.f || 0) + (f - (c.f || 0)) * Math.min(1, (dt || 0) * 4); const e = c.f * kf; P.y += 0.028 * e * (Math.sin(odo * 1.31 + i) * 0.6 + Math.sin(odo * 2.9) * 0.4) + 0.004 * Math.sin(t * 61 + i); Q.multiply(qr.setFromEuler(E.set(0.013 * e * Math.sin(odo * 0.77 + i * 2) + 0.0006 * Math.sin(t * 73), 0, 0.006 * e * Math.sin(odo * 1.7)))); MB.compose(P, Q, ONE); } c.o1 = odo;
            c.g.position.copy(P); c.g.quaternion.copy(Q); MB.toArray(body.a, i * 16);
            const fill = Math.min(1, Math.max(0, (tau - GAT.f0) / (GAT.f1 - GAT.f0))), full = fill >= 1; c.fill = fill; c.load.visible = fill > 0 && u < DUMP.slide - 0.3; c.load.count = full ? STALKS.length : Math.floor(fill * STALKS.length);
            const push = ease(DUMP.slide - 0.6, DUMP.slide + 1.2, u) - ease(9.5, 11.5, u), swing = u > 0 && u < DUMP.stay ? -(th + 0.62 * push) : 0;
            W.compose(P.set(BED.x0, BED.y + 3.58, 0), qt.setFromAxisAngle(Zv, swing), ONE).premultiply(MB).toArray(gate.a, i * 16);
            for (let k = 0; k < NW; k++) { E.set(0, k < 4 ? st * (k < 2 ? 1 : 0.75) : 0, -odo / WR, 'YXZ'); W.compose(P.set(AXLE[k >> 1], WR, k & 1 ? 1.42 : -1.42), Q.setFromEuler(E), ONE).premultiply(M).toArray(wheel.a, (i * NW + k) * 16); }
        });
        body.up(); gate.up(); wheel.up(); if (doan.gat) doan.gat(t);
    };

    doan.gap = () => {
        const box = khungXe, sep = khungHo, A = new Float64Array(5); let best = [1e9];
        for (let t = 0; t < T; t += 0.1) { const B = cars.map((c, i) => { const o = haulAt(routes[c.bay], ((t - i * T / n) % T + T) % T, A); return box(o[0], o[1], o[2]); }), g = gatPose(gatS(t), CUT.r), q = box(g[0] + 2.3 * Math.cos(g[2]), g[1] - 2.3 * Math.sin(g[2]), g[2]); q.h = [8.5, 2.1]; B.push(q); for (let i = 0; i <= n; i++) for (let j = 0; j < i; j++) { const m = sep(B[i], B[j]); if (m < best[0]) best = [m, t, i, j, B[i].x, B[i].z, B[j].x, B[j].z]; } }
        return best;
    };

    doan.gapYen = () => {
        const A = new Float64Array(5); let best = [1e9]; const L = (doan.yen || []).filter(q => q[0] < -60);
        for (let t = 0; t < T; t += 0.15) for (const k of [0, 1]) { const o = haulAt(routes[k], t, A); if (o[0] < -160) continue; const p = khungXe(o[0], o[1], o[2]); L.forEach((q, j) => { if (Math.abs(q[0] - o[0]) > 20 || Math.abs(q[1] - o[1]) > 20) return; const m = khungHo(p, khungXe(q[0], q[1], q[2])); if (m < best[0]) best = [m, k, t, o[0], o[1], j, q[0], q[1]]; }); }
        return best;
    };
    doan.T = T; doan.routes = routes; doan.cars = cars; doan.n = n;
    LIVE.unshift({ on: () => parent.visible, step });
    step(0, 0);
}

let loadGeo = null;
function loadShell() {
    if (loadGeo) return loadGeo; const list = [], c = new THREE.Color(), M = new THREE.Matrix4(), a = new Float32Array(16), side = 1.05;
    STALKS.forEach((s, i) => { const top = s.h > 0.84, out = Math.abs(s.z) > side, tail = s.x - s.L / 2 < BED.x0 + 0.75; if (!top && !out && !tail) return; stalkMatrix(a, 0, s.x, s.y, s.z, s.pit, s.yaw, s.L, s.r); const g = new THREE.CylinderGeometry(1, 1, 1, 5, 1, !tail || top); for (const k of ['uv']) g.deleteAttribute(k); list.push(tint(g.applyMatrix4(M.fromArray(a)), c.setHex(STALK_TONE[s.tone]))); });
    const core = new THREE.BoxGeometry(BED.x1 - BED.x0 - 0.9, 3.0, 2.1).translate((BED.x0 + BED.x1) / 2, BED.y + 1.6, 0); core.deleteAttribute('uv'); list.push(tint(core, c.setHex(0x4a4024)));
    return loadGeo = slim(mergeGeometries(list, false));
}

let loadGeoX = null;
function loadShellX() { if (loadGeoX) return loadGeoX; const g = new THREE.BoxGeometry(BED.x1 - BED.x0 - 0.3, 3.7, 2.8).translate((BED.x0 + BED.x1) / 2, BED.y + 1.95, 0); g.deleteAttribute('uv'); return loadGeoX = slim(tint(g, new THREE.Color(0x8d8a4c))); }

function parkedTrucks(parent, at) {
    const R = seeded(311), nhom = [[], [], []]; doan.yen = at; for (const q of at) nhom[q[0] > -118 ? 2 : q[1] > -80 ? 0 : 1].push(q); for (const l of nhom) if (l.length) parkedGroup(parent, l, R);
}
function parkedGroup(parent, at, R) {
    const M = new THREE.Matrix4(), n = at.length, body = instances(parent, 'caneTruck', n), gate = instances(parent, 'caneGate', n), wheel = instances(parent, 'truckWheelLo', n * AXLE.length * 2, { mid: true }), col = new THREE.Color(), cab = body.set.find(m => m.material === LM(CAB_PAINT)), T = new THREE.Matrix4(), full = at.filter(q => q[4] !== 0);
    const load = new THREE.InstancedMesh(loadShell(), famOf(LM(0xffffff)), full.length); load.castShadow = load.receiveShadow = true; load.userData.live = true; parent.add(load); caneLod.push([load, loadShell(), loadShell(), loadShellX()]); let j = 0;
    at.forEach(([x, z, a, y, day], i) => {
        M.makeRotationY(a).setPosition(x, y == null ? 0.16 : y, z); M.toArray(body.a, i * 16); T.makeTranslation(BED.x0, BED.y + 3.58, 0).premultiply(M).toArray(gate.a, i * 16); cab.setColorAt(i, col.setHex([0x2f6fa6, 0xe4e0d6, 0x3f6f92, 0xe4e0d6, 0x4c78a8, 0xb5493a, 0xe4e0d6, 0x2f7a74][Math.floor(R() * 8)]));
        AXLE.forEach((u, q) => { for (const s of [0, 1]) T.makeTranslation(u, WR, s ? 1.42 : -1.42).premultiply(M).toArray(wheel.a, (i * AXLE.length * 2 + q * 2 + s) * 16); }); if (day !== 0) load.setMatrixAt(j++, M);
    });
    for (const q of [body, gate, wheel]) q.up();
}
