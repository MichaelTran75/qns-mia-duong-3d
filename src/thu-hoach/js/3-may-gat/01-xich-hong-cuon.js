const H = new THREE.Group(); scene.add(H);
const spin = [];
const qAtX = x => { let a = -1, b = PATH.QC; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; PATH.at(m).x > x ? a = m : b = m; } return a; };
const rotor = (parent, p, ax, w, fn, r = null, ground = false) => { const g = new THREE.Group(), P = new Part(); g.position.set(...p); if (r) g.rotation.set(...r); fn(P); const m = P.build(g); parent.add(g); spin.push({ o: m, ax, w, s: ground }); return m; };

function screw(P, mat, L, r0, r1, turns, fin, body = mat) {
    P.geo(body, cylGeo(r0, r1, L, 28, 0.1));
    const n = Math.round(turns * 30), p = [], ix = [], uv = [];
    for (let i = 0; i <= n; i++) { const t = i / n, a = t * turns * 6.28318, r = lerp(r0, r1, t) - 0.004, y = 0.03 + t * (L - 0.06), f = fin * Math.min(1, t * 8, (1 - t) * 8); for (const [rr, dy] of [[r, -0.008], [r + f, -0.005], [r + f, 0.005], [r, 0.008]]) { p.push(Math.cos(a) * rr, y + dy, Math.sin(a) * rr); uv.push(t, 0); } if (i < n) for (let k = 0; k < 3; k++) { const b = i * 4 + k; ix.push(b, b + 4, b + 1, b + 1, b + 4, b + 5); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); const f = g.toNonIndexed(); f.computeVertexNormals();
    const back = f.clone(); { const a = back.attributes.position.array, m = back.attributes.normal.array; for (let i = 0; i < a.length; i += 9) for (let k = 0; k < 3; k++) { let t = a[i + 3 + k]; a[i + 3 + k] = a[i + 6 + k]; a[i + 6 + k] = t; } for (let i = 0; i < m.length; i++) m[i] *= -1; }
    P.geo(mat, f); P.geo(mat, back);
}

const TRK = { x0: -1.78, x1: 1.08, y: 0.33, r: 0.33, z: 0.86, w: 0.44 };
const trackLoop = (() => { const L = TRK.x1 - TRK.x0, A = Math.PI * TRK.r, T = 2 * L + 2 * A; return { T, at(s) { s = ((s % T) + T) % T; if (s < L) return [TRK.x0 + s, TRK.y - TRK.r, 0]; s -= L; if (s < A) { const a = s / TRK.r; return [TRK.x1 + Math.sin(a) * TRK.r, TRK.y - Math.cos(a) * TRK.r, a]; } s -= A; if (s < L) { const sag = 0.035 * Math.sin(s / L * Math.PI * 2) ** 2; return [TRK.x1 - s, TRK.y + TRK.r - sag, Math.PI]; } s -= L; const a = s / TRK.r; return [TRK.x0 - Math.sin(a) * TRK.r, TRK.y + Math.cos(a) * TRK.r, Math.PI + a]; } }; })();
const SHOE = 50, shoeP = trackLoop.T / SHOE; let shoes;
{
    const P = new Part(); P.box(MAT.track, 0, -0.022, 0, shoeP * 0.93, 0.024, TRK.w, null, 0.006);
    for (const x of [-0.055, 0, 0.055]) P.box(MAT.track, x, -0.045, 0, 0.012, 0.04, TRK.w * 0.98, null, 0.004);
    for (const z of [-0.075, 0.075]) P.box(MAT.track, 0, 0.018, z, shoeP * 1.02, 0.055, 0.03, null, 0.008);
    P.rod(MAT.track, [shoeP / 2, 0.02, -0.11], [shoeP / 2, 0.02, 0.11], 0.017, 0.017, 10); P.bolts(MAT.track, [[-0.03, -0.008, 0.14], [0.03, -0.008, 0.14], [-0.03, -0.008, -0.14], [0.03, -0.008, -0.14]], [0, 1, 0], 0.011);
    const g = mergeGeos(P.m.get(MAT.track)); shoes = new THREE.InstancedMesh(g, MAT.track, SHOE * 2); shoes.castShadow = shoes.receiveShadow = true; shoes.frustumCulled = false; H.add(shoes);
    const F = new Part();
    for (const s of [-1, 1]) {
        const z = s * TRK.z;
        F.box(MAT.frame, -0.35, 0.34, z, 2.5, 0.2, 0.2, null, 0.03); F.box(MAT.frame, -0.35, 0.47, z, 1.9, 0.07, 0.26, null, 0.02);
        for (let i = 0; i < 7; i++) { const x = -1.42 + i * 0.355; F.rod(MAT.dark, [x, 0.135, z - 0.12], [x, 0.135, z + 0.12], 0.115, 0.115, 22); F.rod(MAT.steel, [x, 0.135, z - 0.15], [x, 0.135, z + 0.15], 0.045, 0.045, 14); F.box(MAT.frame, x, 0.24, z + s * 0.14, 0.12, 0.13, 0.03); F.bolts(MAT.steel, [[x - 0.035, 0.27, z + s * 0.158], [x + 0.035, 0.27, z + s * 0.158]], [0, 0, s], 0.01); }
        for (const x of [-0.95, 0.1]) { F.rod(MAT.dark, [x, 0.56, z - 0.1], [x, 0.56, z + 0.1], 0.06, 0.06, 18); }
        F.box(MAT.frame, -0.35, 0.72, z - s * 0.2, 0.5, 0.42, 0.16, null, 0.03); F.box(MAT.frame, 0.7, 0.68, z - s * 0.2, 0.22, 0.4, 0.16, null, 0.03); F.box(MAT.frame, -1.3, 0.72, z - s * 0.2, 0.22, 0.45, 0.16, null, 0.03);
        F.ram([0.85, 0.36, z + s * 0.02], [0.3, 0.36, z + s * 0.02], 0.04);
    }
    F.build(H);
    for (const s of [-1, 1]) {
        rotor(H, [TRK.x0, TRK.y, s * TRK.z], 'z', -1 / TRK.r, P => { P.rod(MAT.dark, [0, 0, -0.05], [0, 0, 0.05], 0.25, 0.25, 30); for (let i = 0; i < 13; i++) { const a = i / 13 * 6.283; P.box(MAT.track, Math.cos(a) * 0.27, Math.sin(a) * 0.27, 0, 0.06, 0.05, 0.05, [0, 0, a], 0.01); } P.rod(MAT.dark, [0, 0, -0.17], [0, 0, 0.17], 0.15, 0.15, 26); P.bolts(MAT.steel, [...Array(12)].map((_, i) => [Math.cos(i * 0.5236) * 0.12, Math.sin(i * 0.5236) * 0.12, s * 0.17]), [0, 0, s], 0.012); }, null, true);
        rotor(H, [TRK.x1, TRK.y, s * TRK.z], 'z', -1 / TRK.r, P => { P.rod(MAT.dark, [0, 0, -0.09], [0, 0, 0.09], 0.27, 0.27, 32); P.rod(MAT.frame, [0, 0, -0.14], [0, 0, 0.14], 0.1, 0.1, 24); for (let i = 0; i < 5; i++) P.rod(MAT.frame, [Math.cos(i * 1.2566) * 0.18, Math.sin(i * 1.2566) * 0.18, -0.093], [Math.cos(i * 1.2566) * 0.18, Math.sin(i * 1.2566) * 0.18, 0.093], 0.045, 0.045, 14); }, null, true);
    }
}
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _p = new THREE.Vector3(), _e = new THREE.Euler(), _s1 = new THREE.Vector3(1, 1, 1);

function moveTracks(S) { for (let k = 0; k < 2; k++) for (let i = 0; i < SHOE; i++) { let [x, y, a] = trackLoop.at(i * shoeP - S); if (y > 0.58) y += 0.009 * Math.sin((x - TRK.x0) * 1.098) * (Math.sin(S * 11 + k * 2 + x * 3) + 0.5 * Math.sin(S * 29 + x * 5)); shoes.setMatrixAt(k * SHOE + i, _m.compose(_p.set(x, y, (k ? 1 : -1) * TRK.z), _q.setFromEuler(_e.set(0, 0, a)), _s1)); } shoes.instanceMatrix.needsUpdate = true; }

const wallPts = (up, dn) => { const a = [], b = []; for (let x = 2.35; x >= -1.75; x -= 0.41) { const p = PATH.at(qAtX(x)); a.push([x, p.y + up]); b.push([x, p.y - dn]); } return [...a, ...b.reverse()]; };
{
    const P = new Part(), b0 = wallPts(0.40, 0.33);

    const mep = [[2.86, 0.96], [2.80, 0.74], [2.62, 0.56], [2.47, 0.44], [2.36, 0.34], [2.305, 0.25], [2.285, 0.17], [2.285, 0.045]], w = [[2.66, 1.0], ...b0.slice(1, -1), ...mep.slice().reverse()];
    for (const s of [-1, 1]) {
        P.plate(MAT.frame, w, s * 0.50, 0.018, 0.004); P.tube(MAT.frame, mep.slice(1).map(p => [p[0], p[1], s * 0.503]), 0.014, 40, 8);
        for (const x of [1.9, 1.1, 0.3, -0.5, -1.2]) { const p = PATH.at(qAtX(x)); P.box(MAT.frame, x, p.y + 0.02, s * 0.535, 0.07, 0.72, 0.05, [0, 0, -0.36], 0.01); }
    }

    for (let x = 1.7; x > -1.3; x -= 0.72) { const p = PATH.at(qAtX(x)), a = Math.atan2(-p.ty, -p.tx); P.box(MAT.frame, x - 0.1, p.y - 0.32, 0, 0.3, 0.012, 0.98, [0, 0, a + Math.PI], 0.004); }
    P.box(MAT.frame, -0.35, 0.86, 0.56, 3.6, 0.16, 0.1, null, 0.02); P.box(MAT.frame, -0.35, 0.86, -0.56, 3.6, 0.16, 0.1, null, 0.02);
    P.build(H);

    const roller = (q, side, r, fins, col) => {
        const p = PATH.at(q), nx = -p.ty, ny = p.tx, d = side * (0.085 + r), c = [p.x + nx * d, p.y + ny * d, 0];
        rotor(H, c, 'z', -side * KF / r, P => {
            P.rod(MAT.dark, [0, 0, -0.46], [0, 0, 0.46], r * 0.72, r * 0.72, 22); P.rod(MAT.steel, [0, 0, -0.56], [0, 0, 0.56], 0.028, 0.028, 14);
            for (let i = 0; i < fins; i++) { const a = i / fins * 6.283; for (let k = -2; k <= 2; k++) P.box(MAT.worn, Math.cos(a + k * 0.06) * r * 0.88, Math.sin(a + k * 0.06) * r * 0.88, k * 0.18, r * 0.34, 0.012, 0.165, [0, 0, a + k * 0.06 + 0.25], 0.004); }
        }, null, true);
        const M2 = new Part(); for (const s of [-1, 1]) { M2.rod(MAT.dark, [c[0], c[1], s * 0.512], [c[0], c[1], s * 0.60], 0.075, 0.075, 20); M2.rod(MAT.steel, [c[0], c[1], s * 0.60], [c[0], c[1], s * 0.66], 0.045, 0.045, 18); M2.bolts(MAT.steel, [0, 1, 2, 3].map(i => [c[0] + Math.cos(i * 1.571 + 0.78) * 0.058, c[1] + Math.sin(i * 1.571 + 0.78) * 0.058, s * 0.60]), [0, 0, s], 0.009); }
        for (const s of [-1, 1]) { M2.hose(MAT.rubber, [c[0], c[1] + 0.03, s * 0.65], [c[0] - 0.36, c[1] + 0.2, s * 0.61], 0.05, 0.012); M2.hose(MAT.rubber, [c[0] - 0.03, c[1] + 0.02, s * 0.66], [c[0] - 0.4, c[1] + 0.17, s * 0.63], 0.04, 0.012); } M2.build(H);
    };
    const q0 = qAtX(2.12), q1 = PATH.QC - 0.36; for (let i = 0; i < 11; i++) roller(lerp(q0, q1, i / 10), i % 2 ? 1 : -1, i === 0 ? 0.095 : 0.115, 6);

    const tilt = -0.2, MAM = { x: 2.62, y: 0.115, z: 0.315, r: 0.28 };
    const DAO = [[0.165, -0.042], [0.298, -0.042], [0.324, -0.034], [0.333, -0.012], [0.333, 0.012], [0.324, 0.034], [0.298, 0.042], [0.165, 0.042]];
    const dao = (() => {
        const duoi = DAO.map(p => [p[0], -0.008, p[1]]), day = DAO.map(p => [p[0], -0.0055, p[1]]), tren = DAO.map(p => [Math.min(p[0], 0.319), 0, clamp(p[1], -0.029, 0.029)]), n = DAO.length, th = [], vat = [];
        const mat4 = (o, a, b, c, d) => o.push(a, b, c, a, c, d);
        for (let i = 0; i < n; i++) { const j = (i + 1) % n; if (i < n - 1) mat4(vat, day[i], tren[i], tren[j], day[j]); else mat4(th, day[i], tren[i], tren[j], day[j]); mat4(th, duoi[i], day[i], day[j], duoi[j]); if (i > 0 && i < n - 1) { th.push(tren[0], tren[i + 1], tren[i]); th.push(duoi[0], duoi[i], duoi[i + 1]); } }
        return [th, vat].map(l => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(l.flat(), 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(l.length * 2), 2)); g.computeVertexNormals(); return g; });
    })();
    for (const s of [-1, 1]) {
        const g = new THREE.Group(); g.position.set(MAM.x, MAM.y, s * MAM.z); g.rotation.set(0, 0, tilt); H.add(g);
        const leg = new Part();
        leg.rod(MAT.dark, [0, 0.50, 0], [0, 0.66, 0], 0.112, 0.125, 28); leg.rod(MAT.dark, [0, 0.655, 0], [0, 0.69, 0], 0.158, 0.158, 32); leg.rod(MAT.steel, [0, 0.485, 0], [0, 0.505, 0], 0.1, 0.1, 28);
        leg.bolts(MAT.steel, [...Array(8)].map((_, i) => [Math.cos(i * 0.785 + 0.39) * 0.14, 0.655, Math.sin(i * 0.785 + 0.39) * 0.14]), [0, -1, 0], 0.01); leg.build(g);
        rotor(g, [0, 0, 0], 'y', s * 27, P => {
            P.rod(MAT.steel, [0, 0, 0], [0, 0.016, 0], MAM.r, MAM.r, 56); P.rod(MAT.dark, [0, 0.016, 0], [0, 0.034, 0], 0.15, 0.146, 36); P.rod(MAT.dark, [0, 0.034, 0], [0, 0.085, 0], 0.118, 0.085, 32); P.rod(MAT.dark, [0, 0.08, 0], [0, 0.49, 0], 0.08, 0.08, 28);
            P.bolts(MAT.steel, [...Array(8)].map((_, i) => [Math.cos(i * 0.785) * 0.133, 0.034, Math.sin(i * 0.785) * 0.133]), [0, 1, 0], 0.0095);
            for (let i = 0; i < 5; i++) {
                const a = (i + (s > 0 ? 0 : 0.5)) / 5 * 6.28318;
                P.at([0, 0, 0], [0, -a, 0], P => {
                    P.geo(MAT.worn, dao[0]); P.geo(MAT.steel, dao[1]); P.box(MAT.dark, 0.222, 0.0195, 0, 0.088, 0.007, 0.07, null, 0.003);
                    P.bolts(MAT.steel, [[0.2, 0.023, 0], [0.245, 0.023, 0]], [0, 1, 0], 0.0105); P.bolts(MAT.dark, [[0.2, -0.008, 0], [0.245, -0.008, 0]], [0, -1, 0], 0.0105);
                });
                P.at([0, 0, 0], [0, -a - 0.628, 0], P => { P.box(MAT.worn, 0.098, 0.255, 0, 0.046, 0.33, 0.014, null, 0.005); P.box(MAT.worn, 0.108, 0.062, 0, 0.05, 0.06, 0.014, null, 0.005); });
            }
        });
    }
    const B = new Part(); B.at([MAM.x, MAM.y, 0], [0, 0, tilt], B => {
        B.box(MAT.paintS, 0, 0.785, 0, 0.27, 0.19, 0.976, null, 0.035); B.box(MAT.dark, 0, 0.893, 0, 0.2, 0.034, 0.74, null, 0.012); B.bolts(MAT.steel, [-0.32, -0.16, 0, 0.16, 0.32].flatMap(z => [[-0.08, 0.91, z], [0.08, 0.91, z]]), [0, 1, 0], 0.0095);
        B.rod(MAT.dark, [0, 0.905, 0.2], [0, 0.935, 0.2], 0.1, 0.1, 26); B.rod(MAT.dark, [0, 0.93, 0.2], [0, 1.13, 0.2], 0.078, 0.07, 24); B.box(MAT.steel, -0.075, 1.06, 0.2, 0.05, 0.07, 0.1, null, 0.008);
        for (const s of [-1, 1]) B.bolts(MAT.steel, [[-0.07, 0.74], [0.07, 0.74], [-0.07, 0.83], [0.07, 0.83]].map(p => [p[0], p[1], s * 0.509]), [0, 0, s], 0.012);
    });
    for (const k of [0, 1]) { const y = 1.48 + k * 0.07; B.hose(MAT.rubber, [2.735, 1.165 - k * 0.012, 0.18 + k * 0.045], [2.45, y, 0.575], 0.05, 0.013); B.rod(MAT.steel, [2.45, y, 0.56], [2.45, y, 0.592], 0.02, 0.02, 12); }
    B.build(H);
}
