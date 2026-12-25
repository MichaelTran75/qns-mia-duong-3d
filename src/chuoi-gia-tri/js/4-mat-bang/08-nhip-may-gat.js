const CAB_PAINT = 0xfefdfb; LM(CAB_PAINT).userData.rieng = true;
const HAUL = { n: 12, acc: 2.6, scale: [4.8, 4], hang: [[1.5, 7.5], 12], lan: [-104.6, -111.4], ra: [4.5, 0.4], road: 8, khe: 5, field: 9, nhuong: [3, 4], queue: [-241 + VAO, -222 + VAO], off: 2.7, tail: 19, bogie: -4.6 };

const ROW = { z0: -162, gap: 13.6 }, CUT = { cx: -336 + VAO, cz: 8, h: 38, r: ROW.gap / 2, out: 8.7, xi: -272 + VAO, xo: -261 + VAO, xw: gxVao(-13.5) };

const GAT = { H: 27.3, v: 6.5, dwell: 2.2, lag: 8, lap: 4 * CUT.h + 2 * Math.PI * CUT.r, c0: 0.9, c1: 10.9, f0: 2.4, f1: 14.4 };

const gatS = (() => {
    const { v, H, dwell } = GAT, L = 2 * CUT.h, A = HAUL.acc, t1 = (L - v * v / (2 * A)) / v, t2 = t1 + v / A, t3 = t2 + dwell, D = H - t3, r0 = 1.5, r1 = 1, vm = (Math.PI * CUT.r - v * r1 / 2) / (D - r0 / 2 - r1 / 2), turn = D - r1;
    const half = u => u < t1 ? v * u : u < t2 ? L - A * (t2 - u) ** 2 / 2 : u < t3 ? L : (u -= t3) < r0 ? L + vm * u * u / r0 / 2 : u < turn ? L + vm * (u - r0 / 2) : L + vm * (u - r0 / 2) + (v - vm) * (u - turn) ** 2 / r1 / 2;
    return t => { const k = Math.floor(t / H); return (k + 1) * GAT.lap / 2 + half(t - k * H); };
})();

function gatPose(s, rr) {
    const { cx, cz, h, r } = CUT, arc = Math.PI * r; s = (s % GAT.lap + GAT.lap) % GAT.lap; const back = s >= 2 * h + arc, q = back ? s - 2 * h - arc : s, d = back ? -1 : 1;
    if (q < 2 * h) return [cx + d * (q - h), cz - d * rr, back ? Math.PI : 0]; const a = (q - 2 * h) / r; return [cx + d * (h + rr * Math.sin(a)), cz - d * rr * Math.cos(a), (back ? Math.PI : 0) - a];
}

const AXLE = [5.5, 3.85, -3.0, -4.55, -6.1], WR = 0.74, NHOM = 0xa9b0b2, BAT = 0x33383a; setKind('metal', NHOM); setKind('rubber', BAT);
TPL_FN.caneTruck = k => {
    const F = BED.y - 0.17, len = BED.x1 - BED.x0, mx = (BED.x0 + BED.x1) / 2, W = 1.62, XANH = 0x4c78a8;
    for (const z of [-0.55, 0.55]) k.add(G.box, LM(C.steelD), { p: [-0.2, 1.16, z], s: [13.8, 0.4, 0.22] }); for (let i = 0; i < 9; i++) bx(k, C.steelD, -6.6 + i * 1.3, 1.2, 0, 0.18, 0.3, 1.2);
    k.add(G.box, LM(C.steelD), { p: [mx, F, 0], s: [len, 0.22, 2 * W] });
    vehicleCab(k, 5.15, 1.2, 3.5, 2.95, 3.25, CAB_PAINT); profilePart(k, [[3.5, 4.55], [6.0, 4.55], [5.2, 5.35], [3.5, 5.55]], 2.5, CAB_PAINT); bx(k, C.steelD, 5.0, 0.86, 0, 3.3, 0.5, 2.5);
    for (const s of [-1, 1]) {
        k.add(G.box, LM(NHOM), { p: [mx, F + 0.68, s * W], s: [len, 1.2, 0.08] }); for (let j = 0; j < 5; j++) bx(k, NHOM, mx, F + 0.2 + j * 0.24, s * (W + 0.05), len, 0.09, 0.06, { edge: false }); bx(k, XANH, mx, F + 0.68, s * (W + 0.09), len, 0.16, 0.04, { edge: false });
        for (let i = 0; i <= 5; i++) bx(k, C.steel, BED.x0 + i * len / 5, F + 1.9, s * (W + 0.03), 0.16, 3.7, 0.2); for (let i = 0; i < 20; i++) if (i % 4) bx(k, C.steel, BED.x0 + i * len / 20, F + 2.5, s * W, 0.05, 2.4, 0.05, { edge: false });
        for (let j = 0; j < 6; j++) bx(k, C.steel, mx, F + 1.5 + j * 0.4, s * W, len, 0.06, 0.06, { edge: false });
        k.add(G.cyl8, LM(BAT), { p: [mx, F + 3.78, s * (W + 0.02)], r: [0, 0, Math.PI / 2], s: [0.15, len + 0.1, 0.15] });
        for (const [a, b] of [[-7.0, -2.1], [3.1, 6.3]]) bx(k, C.steelD, (a + b) / 2, 1.58, s * 1.42, b - a, 0.07, 0.62);
        k.add(G.cyl12, LM(C.silver), { p: [0.9, 0.98, s * 1.2], r: [0, 0, Math.PI / 2], s: [0.36, 1.7, 0.36], edge: 'fine' }); bx(k, C.steelD, -1.0, 0.95, s * 1.25, 1.5, 0.6, 0.5); bx(k, C.cYel, 0, 0.62, s * 1.5, 4.6, 0.07, 0.07, { edge: false }); bx(k, C.cRed, BED.x0 - 0.1, 1.25, s * 1.2, 0.12, 0.24, 0.42);
    }
    k.add(G.box, LM(NHOM), { p: [BED.x1, F + 1.75, 0], s: [0.12, 3.4, 2 * W] }); for (const z of [-0.9, 0, 0.9]) bx(k, C.steelD, BED.x1 + 0.1, F + 1.9, z, 0.12, 3.8, 0.14); bx(k, C.steelD, BED.x0, F + 3.75, 0, 0.14, 0.16, 2 * W);
    bx(k, C.steelD, -7.1, 0.75, 0, 0.16, 0.26, 2.9);
    k.add(G.cyl12, LM(C.steelD), { p: [2.3, 1.0, -1.2], r: [0, 0, Math.PI / 2], s: [0.2, 0.9, 0.2], edge: 'fine' }); tube(k, [2.3, 0.98, -1.2], [2.35, 0.95, -1.84], 0.075, C.steelD);
};
TPL_FN.caneGate = k => { const H = 3.6; for (const z of [-1.5, -0.75, 0, 0.75, 1.5]) bx(k, C.steelD, 0, -H / 2, z, 0.12, H, 0.12); for (let j = 0; j < 9; j++) bx(k, C.steel, 0, -0.1 - j * (H - 0.2) / 8, 0, 0.08, 0.08, 3.1); };
TPL_FN.truckWheelLo = k => {
    const lop = new THREE.CylinderGeometry(WR, WR, 0.52, 16, 1).rotateX(Math.PI / 2); k.add(lop, LM(C.tyre), { edge: false }); for (const s of [-1, 1]) k.add(new THREE.CircleGeometry(WR * 0.62, 16).rotateY(s < 0 ? Math.PI : 0).translate(0, 0, s * 0.265), LM(C.silver), { edge: false }).add(G.cyl8, LM(C.steelD), { p: [0, 0, s * 0.27], r: [Math.PI / 2, 0, 0], s: [WR * 0.2, 0.1, WR * 0.2], edge: false });
};
TPL_FN.truckWheel = k => {
    const w = 0.56, R = WR; k.add(new THREE.LatheGeometry([[0.62, -0.5], [0.93, -0.5], [1, -0.36], [1, 0.36], [0.93, 0.5], [0.62, 0.5]].map(([r, y]) => new THREE.Vector2(r * R, y * w)), 30).rotateX(Math.PI / 2), LM(C.tyre), { edge: false });
    for (const s of [-1, 1]) { k.add(new THREE.CylinderGeometry(R * 0.62, R * 0.5, w * 0.2, 18, 1).rotateX(s * Math.PI / 2), LM(C.silver), { p: [0, 0, s * w * 0.36], edge: false }); k.add(G.cyl8, LM(C.steelD), { p: [0, 0, s * w * 0.5], r: [Math.PI / 2, 0, 0], s: [R * 0.2, w * 0.24, R * 0.2], edge: false }); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; k.add(G.cyl5, LM(C.dark), { p: [Math.cos(a) * R * 0.42, Math.sin(a) * R * 0.42, s * w * 0.462], r: [Math.PI / 2, 0, 0], s: [R * 0.075, 0.03, R * 0.075], edge: false }); } }
};
