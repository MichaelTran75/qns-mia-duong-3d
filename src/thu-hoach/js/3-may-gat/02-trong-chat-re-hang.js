const CH = (() => { const p = PATH.at(PATH.QC); return { x: p.x - 0.04, y: p.y + 0.015, nx: -p.ty, ny: p.tx, a: Math.atan2(p.ty, p.tx) }; })();
for (const s of [-1, 1]) rotor(H, [CH.x + CH.nx * 0.19 * s, CH.y + CH.ny * 0.19 * s, 0], 'z', -s * 13.5, P => {
    P.rod(MAT.dark, [0, 0, -0.45], [0, 0, 0.45], 0.115, 0.115, 28); P.rod(MAT.steel, [0, 0, -0.62], [0, 0, 0.62], 0.04, 0.04, 18);
    for (let i = 0; i < 4; i++) { const a = i / 4 * 6.283 + (s > 0 ? 0 : 0.785), c = Math.cos(a), k = Math.sin(a); P.box(MAT.dark, c * 0.125, k * 0.125, 0, 0.05, 0.05, 0.88, [0, 0, a], 0.008); P.box(MAT.worn, c * 0.165, k * 0.165, 0, 0.095, 0.008, 0.88, [0, 0, a], 0.003); P.bolts(MAT.steel, [-0.36, -0.18, 0, 0.18, 0.36].map(z => [c * 0.135 - k * 0.028, k * 0.135 + c * 0.028, z]), [-k, c, 0], 0.012); }
});
{
    const P = new Part();
    for (const s of [-1, 1]) { P.plate(MAT.frame, [[CH.x - 0.34, CH.y - 0.42], [CH.x + 0.3, CH.y - 0.5], [CH.x + 0.42, CH.y + 0.42], [CH.x - 0.34, CH.y + 0.5]], s * 0.53, 0.024, 0.005); }
    P.box(MAT.paint, CH.x + 0.02, CH.y, -0.66, 0.46, 0.78, 0.2, [0, 0, CH.a], 0.05); P.rod(MAT.dark, [CH.x + CH.nx * 0.19, CH.y + CH.ny * 0.19, -0.76], [CH.x + CH.nx * 0.19, CH.y + CH.ny * 0.19, -0.9], 0.1, 0.09, 24); P.rod(MAT.dark, [CH.x - CH.nx * 0.19, CH.y - CH.ny * 0.19, -0.76], [CH.x - CH.nx * 0.19, CH.y - CH.ny * 0.19, -0.9], 0.1, 0.09, 24);
    P.bolts(MAT.bolt, [...Array(10)].map((_, i) => { const a = i / 10 * 6.283; return [CH.x + Math.cos(a) * 0.19, CH.y + Math.sin(a) * 0.32, -0.76]; }), [0, 0, -1], 0.012); P.build(H);
    rotor(H, [CH.x, CH.y, 0.7], 'z', 13.5, P => { P.rod(MAT.dark, [0, 0, 0], [0, 0, 0.07], 0.27, 0.27, 40); P.rod(MAT.steel, [0, 0, 0.07], [0, 0, 0.1], 0.08, 0.08, 20); for (let i = 0; i < 6; i++) P.box(MAT.steel, Math.cos(i * 1.047) * 0.17, Math.sin(i * 1.047) * 0.17, 0.072, 0.1, 0.03, 0.012, [0, 0, i * 1.047]); });
}

for (const s of [-1, 1]) {
    const P = new Part(), z = s * 0.74;
    const nose = [[4.98, 0.03], [4.72, 0.26], [4.36, 0.5], [3.42, 1.3], [3.02, 1.46], [2.9, 1.3], [2.88, 0.34], [3.1, 0.12], [4.5, -0.01]];
    P.plate(MAT.paint, nose, z + s * 0.12, 0.014, 0.004, [{ x: 3.35, y: 0.75, r: 0.12 }]);
    P.plate(MAT.paint, [[4.86, 0.05], [4.3, 0.42], [3.3, 1.0], [2.92, 1.0], [2.9, 0.4], [3.2, 0.16], [4.5, 0.02]], z - s * 0.1, 0.012, 0.004);
    P.box(MAT.worn, 3.95, -0.015, z, 1.7, 0.022, 0.24, [0, 0, -0.01], 0.008); P.box(MAT.worn, 4.86, 0.07, z, 0.3, 0.05, 0.15, [0, 0, -0.75], 0.02); P.box(MAT.frame, 3.35, 0.12, z, 0.7, 0.05, 0.2, null, 0.015);
    P.box(MAT.frame, 2.96, 1.05, z, 0.12, 0.95, 0.24, null, 0.02);
    P.rod(MAT.frame, [3.42, 1.02, z], [2.72, 1.12, z * 0.86], 0.045, 0.045); P.rod(MAT.frame, [3.3, 0.5, z], [2.72, 0.62, z * 0.86], 0.045, 0.045);
    P.ram([2.75, 1.62, z * 0.98], [3.32, 0.98, z], 0.04);
    for (const [a, b] of [[[3.42, 1.02, z], 1], [[3.3, 0.5, z], 1], [[2.72, 1.12, z * 0.86], 1], [[2.72, 0.62, z * 0.86], 1]]) P.rod(MAT.bolt, [a[0], a[1], a[2] - 0.07], [a[0], a[1], a[2] + 0.07], 0.06, 0.06, 18);
    P.bolts(MAT.bolt, [[3.1, 0.3], [3.1, 0.6], [3.1, 0.95], [3.4, 1.15], [3.8, 0.82], [4.2, 0.48]].map(p => [p[0], p[1], z + s * 0.13]), [0, 0, s], 0.013);

    for (const [b, t, r, w] of [[[4.62, 0.24, z - s * 0.02], [3.22, 1.86, z - s * 0.06], 0.085, 1], [[4.30, 0.2, z + s * 0.2], [3.0, 1.62, z + s * 0.24], 0.075, -1]]) {
        const A = v3(b), D = v3(t).sub(A), L = D.length(), g = new THREE.Group(); g.position.copy(A); g.quaternion.setFromUnitVectors(UP, D.normalize()); H.add(g);
        rotor(g, [0, 0, 0], 'y', s * w * 7.5, P => screw(P, MAT.worn, L, r * 0.55, r, 5.5, 0.05, MAT.red));
        const M2 = new Part(); M2.rod(MAT.dark, [0, L, 0], [0, L + 0.13, 0], 0.075, 0.06, 20); M2.rod(MAT.steel, [0, -0.06, 0], [0, 0.0, 0], 0.03, 0.045, 14); M2.build(g);
        const e = v3(t); P.box(MAT.dark, e.x - 0.16, e.y - 0.06, e.z, 0.36, 0.07, 0.09, [0, 0, 0.5], 0.015); P.hose(MAT.rubber, [e.x - 0.05, e.y + 0.12, e.z], [2.6, 1.95, z * 0.8], 0.12, 0.014); P.hose(MAT.rubber, [e.x - 0.08, e.y + 0.1, e.z + 0.03], [2.58, 1.88, z * 0.8], 0.15, 0.014);
    }
    P.box(MAT.frame, 2.95, 1.52, z * 0.95, 0.5, 0.1, 0.16, null, 0.02); P.build(H);
}
const knock = (x, y, r, w, fins) => rotor(H, [x, y, 0], 'z', -w, P => { P.rod(MAT.red, [0, 0, -0.6], [0, 0, 0.6], r * 0.7, r * 0.7, 26); P.rod(MAT.steel, [0, 0, -0.68], [0, 0, 0.68], 0.03, 0.03); for (let i = 0; i < fins; i++) { const a = i / fins * 6.283; P.box(MAT.worn, Math.cos(a) * r * 0.86, Math.sin(a) * r * 0.86, 0, r * 0.36, 0.012, 1.16, [0, 0, a], 0.004); for (let k = -5; k <= 5; k++) P.box(MAT.worn, Math.cos(a) * r * 0.97, Math.sin(a) * r * 0.97, k * 0.105, r * 0.2, 0.03, 0.02, [0, 0, a], 0.004); } });
knock(3.88, 1.40, 0.165, 6.5, 6); knock(3.30, 0.88, 0.15, 7.5, 6);
{ const P = new Part(); for (const s of [-1, 1]) { P.rod(MAT.frame, [3.88, 1.40, s * 0.655], [2.75, 1.78, s * 0.655], 0.045, 0.045); P.rod(MAT.dark, [3.88, 1.4, s * 0.62], [3.88, 1.4, s * 0.72], 0.075, 0.075, 20); P.rod(MAT.dark, [3.3, 0.88, s * 0.6], [3.3, 0.88, s * 0.645], 0.07, 0.07, 20); } P.ram([2.85, 2.05, -0.655], [3.55, 1.52, -0.655], 0.032); P.build(H); }
