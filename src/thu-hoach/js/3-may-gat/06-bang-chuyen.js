const EL = { x: -3.0, yaw: 2.0944, v: 2.0, pitch: 0.42, w: 0.80, gap: 0.30 };
const E = new THREE.Group(); E.position.set(EL.x, 0, 0); E.rotation.y = EL.yaw; H.add(E);
const BELT = (() => {
    const crv = new THREE.CatmullRomCurve3([[-0.12, 0.50], [0.10, 0.52], [0.34, 0.66], [0.7, 0.99], [1.9, 2.10], [3.1, 3.21], [3.5, 3.52], [3.95, 3.70], [5.0, 3.96]].map(p => new THREE.Vector3(p[0], p[1], 0)), false, 'centripetal'); crv.arcLengthDivisions = 600;
    const L = crv.getLength(), n = 200, pt = crv.getSpacedPoints(n), top = s => { const f = clamp(s / L, 0, 0.99999) * n, i = Math.floor(f), t = f - i, a = pt[i], b = pt[i + 1], dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy); return { x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t), c: dx / l, s: dy / l }; };
    const r = EL.gap / 2, A = Math.PI * r, T = 2 * L + 2 * A;
    const loop = s => { s = ((s % T) + T) % T; if (s < L) { const p = top(s); return [p.x, p.y, Math.atan2(p.s, p.c)]; } s -= L; if (s < A) { const p = top(L), a = Math.atan2(p.s, p.c), f = s / r, cx = p.x + p.s * r, cy = p.y - p.c * r; return [cx + Math.cos(a + 1.5708 - f) * r, cy + Math.sin(a + 1.5708 - f) * r, a - f]; } s -= A; if (s < L) { const p = top(L - s); return [p.x + p.s * EL.gap, p.y - p.c * EL.gap, Math.atan2(p.s, p.c) + Math.PI]; } s -= L; const p = top(0), a = Math.atan2(p.s, p.c), f = s / r, cx = p.x + p.s * r, cy = p.y - p.c * r; return [cx - Math.cos(a + 1.5708 - f) * r, cy - Math.sin(a + 1.5708 - f) * r, a + Math.PI - f]; };
    return { L, T, top, loop };
})();
const NF = Math.round(BELT.T / EL.pitch), FP = BELT.T / NF; let flights, links;
{
    const P = new Part(), W = EL.w / 2, N = 22;

    const floorTex = canvasTex(256, 256, (x, w) => { x.fillStyle = '#fff'; x.fillRect(0, 0, w, w); x.globalCompositeOperation = 'destination-out'; for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) { x.beginPath(); x.ellipse(i * 32 + (j % 2 ? 16 : 0) + 8, j * 32 + 16, 6, 11, 0, 0, 7); x.fill(); } }, false); floorTex.wrapS = floorTex.wrapT = THREE.RepeatWrapping;
    MAT.floor = new THREE.MeshStandardMaterial({ map: floorTex, color: 0x8f8a80, metalness: 0.85, roughness: 0.38, alphaTest: 0.5, side: THREE.DoubleSide });
    for (let i = 0; i < N; i++) { const a = BELT.top(BELT.L * i / N), b = BELT.top(BELT.L * (i + 1) / N), l = Math.hypot(b.x - a.x, b.y - a.y), g = new THREE.PlaneGeometry(l, W * 2); { const u = g.attributes.uv; for (let k = 0; k < u.count; k++) u.setXY(k, u.getX(k) * l * 3, u.getY(k) * W * 6); } P.geo(MAT.floor, g.rotateX(-Math.PI / 2), [(a.x + b.x) / 2 + a.s * 0.02, (a.y + b.y) / 2 - a.c * 0.02, 0], [0, 0, Math.atan2(b.y - a.y, b.x - a.x)]); }

    const band = (o0, o1, s0, s1, z, t) => { const p = [], n = 26; for (let i = 0; i <= n; i++) { const q = BELT.top(lerp(s0, s1, i / n)); p.push([q.x - q.s * o1, q.y + q.c * o1]); } for (let i = n; i >= 0; i--) { const q = BELT.top(lerp(s0, s1, i / n)); p.push([q.x - q.s * o0, q.y + q.c * o0]); } P.plate(MAT.paintS, p, z, t, 0.003); };
    for (const s of [-1, 1]) {
        band(-0.05, 0.27, 0.35, BELT.L, s * (W + 0.03), 0.012); band(-0.40, -0.30, 0.45, BELT.L - 0.15, s * (W + 0.03), 0.05);
        for (const o of [0.275, -0.05, -0.29, -0.41]) { const pts = []; for (let i = 0; i <= 14; i++) { const q = BELT.top(lerp(0.4, BELT.L - (o < -0.2 ? 0.15 : 0), i / 14)); pts.push([q.x - q.s * o, q.y + q.c * o, s * (W + 0.045)]); } P.tube(o > 0 ? MAT.dark : MAT.paintS, pts, o > 0 ? 0.02 : 0.013, 60, 8); }
        for (let i = 1; i < 12; i++) { const q = BELT.top(BELT.L * i / 12), a = Math.atan2(q.s, q.c); P.box(MAT.paintS, q.x + q.s * 0.08, q.y - q.c * 0.08, s * (W + 0.052), 0.05, 0.68, 0.028, [0, 0, a], 0.008); P.bolts(MAT.steel, [[q.x - q.s * 0.2, q.y + q.c * 0.2, s * (W + 0.066)], [q.x + q.s * 0.34, q.y - q.c * 0.34, s * (W + 0.066)]], [0, 0, s], 0.012); }
        for (let i = 1; i < 11; i++) { const q = BELT.top(BELT.L * (i + 0.12) / 12), r = BELT.top(BELT.L * (i + 0.88) / 12); P.rod(MAT.dark, [q.x + q.s * 0.07, q.y - q.c * 0.07, s * (W + 0.05)], [r.x + r.s * 0.28, r.y - r.c * 0.28, s * (W + 0.05)], 0.014, 0.014, 8); }
        for (let i = 0; i < 2; i++) { const pts = []; for (let k = 0; k <= 16; k++) { const q = BELT.top(lerp(0.5, BELT.L - 0.1, k / 16)); pts.push([q.x + q.s * (0.45 + i * 0.035), q.y - q.c * (0.45 + i * 0.035), s * (W + 0.02)]); } P.tube(MAT.rubber, pts, 0.014, 60, 7); }
        P.ram([0.05, 1.62, s * 0.34], [1.45, 1.52, s * 0.42], 0.05, 0.6);
        P.geo(MAT.hazard, new THREE.PlaneGeometry(0.9, 0.11), [4.45, 3.98, s * (W + 0.039)], [0, s > 0 ? 0 : Math.PI, s * 0.24]);
    }
    for (const t of [0.24, 0.42, 0.6, 0.78]) { const q = BELT.top(BELT.L * t); P.rod(MAT.dark, [q.x + q.s * 0.36, q.y - q.c * 0.36, -W], [q.x + q.s * 0.36, q.y - q.c * 0.36, W], 0.022, 0.022, 10); }

    P.geo(MAT.paintS, new THREE.LatheGeometry([[0.30, 0.42], [0.52, 0.56], [0.66, 0.98], [0.69, 1.0], [0.70, 1.05]].map(p => new THREE.Vector2(p[0], p[1])), 40, 0.75, 4.78), [0, 0, 0], [0, 1.5708, 0]);
    P.box(MAT.frame, 0.05, 0.40, 0, 0.8, 0.05, 0.9, null, 0.015);
    P.box(MAT.frame, 0.02, 1.52, 0, 0.2, 0.16, 0.86, null, 0.03); for (const s of [-1, 1]) P.rod(MAT.frame, [0.0, 1.5, s * 0.38], [0.62, 1.1, s * (W + 0.05)], 0.04, 0.04);

    const q = BELT.top(BELT.L); for (const s of [-1, 1]) { P.rod(MAT.dark, [q.x + 0.04, q.y - 0.15, s * (W + 0.03)], [q.x + 0.04, q.y - 0.15, s * (W + 0.19)], 0.09, 0.08, 24); P.bolts(MAT.steel, [0, 1, 2, 3, 4].map(i => [q.x + 0.04 + Math.cos(i * 1.2566) * 0.065, q.y - 0.15 + Math.sin(i * 1.2566) * 0.065, s * (W + 0.19)]), [0, 0, s], 0.01); }
    P.box(MAT.paintS, 5.36, 4.12, 0, 0.62, 0.014, W * 2 + 0.1, [0, 0, -0.55], 0.004); P.box(MAT.dark, 5.2, 4.24, 0, 0.05, 0.05, W * 2 + 0.12, [0, 0, -0.55], 0.012); P.ram([4.62, 4.36, W + 0.1], [5.28, 4.2, W + 0.1], 0.026);
    P.build(E);
    const X = 4.52, Y = 4.12, F = new Part(); F.geo(MAT.paintS, new THREE.LatheGeometry([[0.36, 0], [0.46, 0.16], [0.46, 0.42], [0.48, 0.43], [0.48, 0.47], [0.44, 0.48]].map(p => new THREE.Vector2(p[0], p[1])), 40), [X, Y, 0], [0, 0, 0.22]);
    F.build(E);
    rotor(E, [X - 0.08, Y + 0.36, 0], 'y', 24, P => { P.rod(MAT.dark, [0, -0.05, 0], [0, 0.07, 0], 0.09, 0.09, 22); for (let i = 0; i < 3; i++) P.at([0, 0, 0], [0, i * 2.094, 0], P => P.box(MAT.worn, 0.24, 0, 0, 0.32, 0.01, 0.13, [0.45, 0, 0], 0.003)); }, [0, 0, 0.22]);
    const hd = new Part(); { const nx = 14, na = 28, p = [], ix = []; for (let i = 0; i <= nx; i++) { const t = i / nx, a = t * 1.75, R = 0.5, r = 0.47 * lerp(1, 0.82, t); for (let j = 0; j <= na; j++) { const b = j / na * 6.28318, u = Math.cos(b) * r, w = Math.sin(b) * r; p.push(R - R * Math.cos(a) - u * Math.cos(a) * 1, R * Math.sin(a) + u * Math.sin(a), w); } } for (let i = 0; i < nx; i++) for (let j = 0; j < na; j++) { const a = i * (na + 1) + j; ix.push(a, a + 1, a + na + 1, a + 1, a + na + 2, a + na + 1); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.setIndex(ix); g.computeVertexNormals(); hd.geo(MAT.plastic, g, [X - 0.12, Y + 0.46, 0], [0, 0, 0.15]); } hd.build(E);

    const f = new Part(); f.box(MAT.worn, 0, 0.085, 0, 0.014, 0.17, EL.w - 0.05, null, 0.004); f.box(MAT.worn, 0.03, 0.008, 0, 0.06, 0.012, EL.w - 0.05, null, 0.003); for (const z of [-0.3, 0, 0.3]) f.box(MAT.worn, 0.025, 0.05, z, 0.05, 0.08, 0.01, null, 0.003);
    flights = new THREE.InstancedMesh(mergeGeos(f.m.get(MAT.worn)), MAT.worn, NF); flights.castShadow = flights.receiveShadow = true; flights.frustumCulled = false; E.add(flights);
    const l = new Part(); l.box(MAT.dark, 0, 0, -0.012, 0.062, 0.03, 0.007, null, 0.002); l.box(MAT.dark, 0, 0, 0.012, 0.062, 0.03, 0.007, null, 0.002); l.rod(MAT.dark, [0.026, 0, -0.018], [0.026, 0, 0.018], 0.011, 0.011, 8);
    links = new THREE.InstancedMesh(mergeGeos(l.m.get(MAT.dark)), MAT.dark, NF * 8 * 2); links.receiveShadow = true; links.frustumCulled = false; E.add(links);
}
function moveBelt(tau) {
    const s0 = tau * EL.v;
    for (let i = 0; i < NF; i++) { const [x, y, a] = BELT.loop(i * FP + s0); flights.setMatrixAt(i, _m.compose(_p.set(x, y, 0), _q.setFromEuler(_e.set(0, 0, a)), _s1)); for (let k = 0; k < 8; k++) { const [u, v, b] = BELT.loop(i * FP + s0 + k * FP / 8); _q.setFromEuler(_e.set(0, 0, b)); links.setMatrixAt(i * 16 + k * 2, _m.compose(_p.set(u, v, -0.375), _q, _s1)); links.setMatrixAt(i * 16 + k * 2 + 1, _m.compose(_p.set(u, v, 0.375), _q, _s1)); } }
    flights.instanceMatrix.needsUpdate = links.instanceMatrix.needsUpdate = true;
}
