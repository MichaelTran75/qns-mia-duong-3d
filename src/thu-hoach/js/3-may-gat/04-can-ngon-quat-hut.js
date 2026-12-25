const TP = [TOPX, TOPH + 0.04, 0], BOOM = new THREE.Group(); H.add(BOOM);
{
    const P = new Part(), y = TP[1];
    for (const s of [-1, 1]) { P.tube(MAT.paintS, [[2.75, 2.0, s * 0.5], [3.4, 2.72, s * 0.46], [4.6, 2.98, s * 0.36], [5.35, y + 0.55, s * 0.3]], 0.04, 40, 14); P.tube(MAT.dark, [[2.78, 1.84, s * 0.5], [3.45, 2.5, s * 0.46], [4.62, 2.78, s * 0.36], [5.35, y + 0.4, s * 0.3]], 0.024, 40, 10); for (let i = 0; i < 2; i++) P.tube(MAT.rubber, [[2.75, 2.05, s * (0.45 - i * 0.03)], [3.42, 2.78, s * (0.42 - i * 0.03)], [4.6, 3.04, s * (0.33 - i * 0.03)], [5.5, y + 0.62, s * (0.22 - i * 0.03)]], 0.013, 36, 7); for (const x of [[3.4, 2.62, 0.46], [4.6, 2.88, 0.36]]) P.box(MAT.dark, x[0], x[1], s * x[2], 0.05, 0.3, 0.07, [0, 0, -0.3], 0.012); }
    P.ram([2.86, 1.95, 0], [3.95, 2.78, 0], 0.045); P.rod(MAT.paintS, [3.95, 2.84, -0.42], [3.95, 2.84, 0.42], 0.04); P.rod(MAT.paintS, [4.9, 2.93, -0.34], [4.9, 2.93, 0.34], 0.035);
    P.box(MAT.paintS, 5.45, y + 0.47, 0, 0.22, 0.26, 0.76, null, 0.03); P.box(MAT.paintS, 5.8, y + 0.52, 0, 0.62, 0.1, 0.36, null, 0.03);
    for (const s of [-1, 1]) { P.box(MAT.paintS, 5.88, y + 0.52, s * 0.42, 0.34, 0.08, 0.6, null, 0.02); P.rod(MAT.dark, [5.95, y + 0.55, s * 0.5], [5.95, y + 0.72, s * 0.5], 0.08, 0.07, 22); }
    P.rod(MAT.dark, [5.95, y + 0.55, 0], [5.95, y + 0.75, 0], 0.09, 0.08, 22); P.build(BOOM);
    for (const s of [-1, 1]) rotor(BOOM, [5.95, y, s * 0.5], 'y', s * 8, P => { P.rod(MAT.red, [0, 0.03, 0], [0, 0.48, 0], 0.075, 0.075, 24); for (const yy of [0.1, 0.27, 0.43]) for (let i = 0; i < 5; i++) { const a = i / 5 * 6.283 + yy; P.box(MAT.red, Math.cos(a) * 0.17, yy, Math.sin(a) * 0.17, 0.24, 0.028, 0.012, [0, -a, 0], 0.005); } });
    rotor(BOOM, [5.95, y, 0], 'y', 31, P => { P.rod(MAT.dark, [0, 0, 0], [0, 0.55, 0], 0.09, 0.07, 24); P.rod(MAT.steel, [0, 0, 0], [0, 0.014, 0], 0.27, 0.27, 40); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283; P.box(MAT.worn, Math.cos(a) * 0.29, 0, Math.sin(a) * 0.29, 0.13, 0.006, 0.05, [0, -a, 0], 0.002); P.box(MAT.worn, Math.cos(a) * 0.1, 0.24, Math.sin(a) * 0.1, 0.07, 0.36, 0.008, [0, -a, 0], 0.003); } });
}

const FAN = { x: -2.42, y: 2.98, r: 0.76, yaw: -0.25 };
{
    const P = new Part(), Q = (r0, y0, r1, y1, mat, seg = 56) => P.geo(mat, new THREE.LatheGeometry([new THREE.Vector2(r0, y0), new THREE.Vector2(r1, y1)], seg), [FAN.x, 0, 0]);
    const shell2 = MAT.plastic;

    for (const s of [-1, 1]) { P.plate(MAT.paint, [[-1.72, 1.35], [-1.72, 2.42], [-3.06, 2.42], [-3.06, 1.85], [-2.7, 1.3]], s * 0.56, 0.016, 0.005); P.bolts(MAT.bolt, [[-1.85, 2.3], [-2.2, 2.3], [-2.6, 2.3], [-2.95, 2.3], [-1.85, 1.6], [-2.95, 2.0]].map(p => [p[0], p[1], s * 0.57]), [0, 0, s], 0.012); }
    P.box(MAT.paint, -1.7, 2.18, 0, 0.02, 0.5, 1.1); P.box(MAT.hose, -3.07, 2.05, 0, 0.012, 0.5, 1.08, null, 0.004);
    Q(0.62, 2.38, 0.79, 2.62, MAT.paint); Q(0.79, 2.62, 0.79, 2.86, shell2); Q(0.79, 2.84, 0.86, 2.84, MAT.frame); Q(0.86, 2.84, 0.86, 2.92, MAT.frame); Q(0.86, 2.92, 0.79, 2.92, MAT.frame);
    P.bolts(MAT.steel, [...Array(26)].map((_, i) => [FAN.x + Math.cos(i / 26 * 6.283) * 0.825, 2.92, Math.sin(i / 26 * 6.283) * 0.825]), [0, 1, 0], 0.011);
    for (let i = 0; i < 3; i++) { const a = i / 3 * 6.283 + 0.5; P.rod(MAT.dark, [FAN.x, 2.78, 0], [FAN.x + Math.cos(a) * 0.78, 2.7, Math.sin(a) * 0.78], 0.045, 0.035); } P.rod(MAT.dark, [FAN.x, 2.62, 0], [FAN.x, 2.9, 0], 0.12, 0.12, 26); P.geo(MAT.dark, new THREE.SphereGeometry(0.12, 22, 12), [FAN.x, 2.62, 0], null, [1, 1.3, 1]);
    P.build(H);
    rotor(H, [FAN.x, FAN.y, 0], 'y', 21, P => {
        P.rod(MAT.dark, [0, -0.09, 0], [0, 0.1, 0], 0.17, 0.17, 30); P.geo(MAT.dark, new THREE.SphereGeometry(0.17, 24, 10, 0, 6.283, 0, 1.571), [0, 0.1, 0], null, [1, 0.5, 1]);
        for (let i = 0; i < 4; i++) { const a = i / 4 * 6.283; P.at([0, 0, 0], [0, -a, 0], P => { const g = new THREE.BoxGeometry(0.58, 0.012, 0.26, 12, 1, 4), p = g.attributes.position; for (let j = 0; j < p.count; j++) { const x = p.getX(j) + 0.29, z = p.getZ(j), tw = lerp(0.62, 0.32, x / 0.58), y = p.getY(j) + 0.25 * z * z; p.setXYZ(j, x + 0.15, y * Math.cos(tw) - z * Math.sin(tw), y * Math.sin(tw) + z * Math.cos(tw)); } g.computeVertexNormals(); P.geo(MAT.worn, g); P.bolts(MAT.steel, [[0.2, 0.02, 0], [0.26, 0.02, 0]], [0, 1, 0.5], 0.012); }); }
    });

    const g = new THREE.Group(); g.position.set(FAN.x, 2.93, 0); g.rotation.y = FAN.yaw; H.add(g);
    const nx = 26, na = 40, p = [], ix = [], Lh = [];
    for (let i = 0; i <= nx; i++) { const t = i / nx, a = t * 1.98, R = 0.80, cx = -(R - R * Math.cos(a)), cy = 0.1 + R * Math.sin(a) * 0.95, r = lerp(0.79, 0.62, smooth(t)), k = lerp(1, 0.78, t); for (let j = 0; j <= na; j++) { const b = j / na * 6.28318, u = Math.cos(b) * r * k, w = Math.sin(b) * r; p.push(cx + u * Math.cos(a), cy + u * Math.sin(a) * 0.95 - (i === 0 ? 0.1 : 0), w); } }
    for (let i = 0; i < nx; i++) for (let j = 0; j < na; j++) { const a = i * (na + 1) + j; ix.push(a, a + na + 1, a + 1, a + 1, a + na + 1, a + na + 2); }
    const hg = new THREE.BufferGeometry(); hg.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); hg.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); hg.setIndex(ix); hg.computeVertexNormals();
    const D = new Part(); D.geo(shell2, hg);
    for (const i of [7, 14, 21, 26]) { const l = []; for (let j = 0; j < na; j += 2) { const k = (i * (na + 1) + j) * 3, c = new THREE.Vector3(p[k], p[k + 1], p[k + 2]); l.push(c); } D.geo(shell2, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(l, true), 60, i === 26 ? 0.02 : 0.013, 7, true)); }
    for (const s of [-1, 1]) D.tube(MAT.steel, [[0.82, 0.02, s * 0.12], [0.55, 0.62, s * 0.12], [-0.05, 1.06, s * 0.12]], 0.014, 20, 8);
    D.build(g);
    const m = new Part(); m.rod(MAT.dark, [FAN.x + 0.9, 2.78, 0.2], [FAN.x + 0.9, 3.0, 0.2], 0.07, 0.07, 20); m.box(MAT.frame, FAN.x + 0.86, 2.72, 0.2, 0.2, 0.06, 0.2, null, 0.01); m.hose(MAT.rubber, [FAN.x + 0.92, 2.8, 0.24], [-0.95, 2.2, 0.55], 0.16, 0.016); m.hose(MAT.rubber, [FAN.x, 2.6, 0.7], [-1.0, 2.15, 0.6], 0.1, 0.02); m.build(H);
}
