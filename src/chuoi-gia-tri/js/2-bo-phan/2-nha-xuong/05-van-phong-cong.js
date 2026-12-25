const TILE = 0x97462f, RED = 0x9c3526, OCHRE = 0xc3a877, WOOD = 0x6b3a2a;
setKind('plaster', RED, OCHRE);

function hipRoof(K, x, y, z, w, d, rise, col, ow) {
    const a = w / 2 + (ow || 0), b = d / 2 + (ow || 0), r = Math.max(0, a - b), q = Math.max(0, b - a), A = [-a, 0, -b], B = [a, 0, -b], D = [a, 0, b], E = [-a, 0, b], P = [-r, rise, -q], Q = [r, rise, q], t = [], tri = (...v) => t.push(...v.flat());
    if (a >= b) { tri(E, D, Q); tri(E, Q, P); tri(B, A, P); tri(B, P, Q); tri(D, B, Q); tri(A, E, P); } else { tri(E, D, Q); tri(B, A, P); tri(D, B, P); tri(D, P, Q); tri(A, E, Q); tri(A, Q, P); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(t, 3)); g.computeVertexNormals(); K.add(g, rib(col, 0.42, 0.05), { p: [x, y, z] });
    bx(K, C.white, x, y - 0.1, z, a * 2, 0.2, b * 2, { edge: undefined });
    for (const [u, v] of [[A, P], [E, a >= b ? P : Q], [B, a >= b ? Q : P], [D, Q], [P, Q]]) tube(K, [x + u[0], y + u[1] + 0.05, z + u[2]], [x + v[0], y + v[1] + 0.05, z + v[2]], 0.15, col);
}

function millOffice(K, x, z, w, d) {
    const h = 7.8, f = z + d / 2, pw = w * 0.32; K.add(G.box, LM(C.white), { p: [x, h / 2, z], s: [w, h, d] }); bx(K, C.concrete, x, 0.35, z, w + 1.2, 0.7, d + 1.2, { edge: undefined }); hipRoof(K, x, h + 0.2, z, w, d, 3.0, TILE, 1.1);
    for (const s of [-1, 1]) for (const y of [2.3, 6.0]) for (let i = 0; i < 8; i++) { const px = x - w / 2 + w * (i + 0.5) / 8; if (s > 0 && Math.abs(px - x) < pw / 2) continue; bx(K, WOOD, px, y, z + s * (d / 2 + 0.05), w * 0.078, 1.9, 0.14); bx(K, C.glass, px, y, z + s * (d / 2 + 0.13), w * 0.066, 1.66, 0.05, { edge: false }); }
    for (const y of [4.0, 7.6]) bx(K, C.offwhite, x, y, z, w + 0.4, 0.24, d + 0.4);

    for (let i = 0; i <= 8; i++) { const px = x - w / 2 + w * i / 8; if (Math.abs(px - x) > pw / 2) K.add(G.cyl12, LM(C.white), { p: [px, 3.9, f + 1.0], s: [0.17, 7.6, 0.17] }); }
    for (const s of [-1, 1]) { const m = (w - pw) / 2, cx = x + s * (pw + m) / 2; bx(K, C.white, cx, 4.0, f + 0.6, m, 0.22, 1.2); bx(K, C.white, cx, 4.95, f + 1.05, m, 0.1, 0.14); for (let k = 0; k < 12; k++) bx(K, C.white, cx - m / 2 + m * (k + 0.5) / 12, 4.5, f + 1.05, 0.12, 0.9, 0.1); }

    K.add(G.box, LM(C.white), { p: [x, 4.2, f + 1.6], s: [pw, 8.4, 3.2] });
    { const s = new THREE.Shape(); s.moveTo(-pw / 2 - 0.4, 0); s.lineTo(pw / 2 + 0.4, 0); s.lineTo(0, 2.4); s.closePath(); K.add(new THREE.ExtrudeGeometry(s, { depth: 3.4, bevelEnabled: false }), LM(C.white), { p: [x, 8.4, f - 0.1] }); }
    for (const s of [-1, 1]) { const u = pw / 2 + 0.8; K.add(G.box, rib(TILE, 0.42, 0.05), { p: [x + s * u / 2, 9.72, f + 1.2], r: [0, 0, -s * Math.atan2(2.4, pw / 2 + 0.4)], s: [Math.hypot(u, 2.6), 0.2, 4.6] }); }
    bx(K, WOOD, x, 5.3, f + 3.25, pw * 0.8, 2.0, 0.14); for (let i = 0; i < 4; i++) bx(K, C.glass, x - pw * 0.3 + pw * 0.2 * i, 5.3, f + 3.34, pw * 0.17, 1.74, 0.05, { edge: false });
    bx(K, C.dark, x, 1.7, f + 3.22, pw * 0.56, 2.9, 0.12); bx(K, C.white, x, 3.7, f + 4.5, pw + 1.4, 0.36, 3.0, { edge: undefined }); for (const s of [-1, 1]) K.add(G.cyl12, LM(C.white), { p: [x + s * pw * 0.5, 1.8, f + 5.6], s: [0.24, 3.6, 0.24] });
    K.print(FACE, sign('ten-nha-may', g => { g.back('#f4f2ec'); g.text('NHÀ MÁY ĐƯỜNG AN KHÊ', 0, '#1f4f8f', 58); }), { p: [x, 7.4, f + 3.24], s: [pw * 0.98, pw * 0.245, 1] });
    K.add(new THREE.CylinderGeometry(0.62, 0.62, 0.08, 3), LM(BLUE), { p: [x, 9.3, f + 3.34], r: [Math.PI / 2, Math.PI, 0], edge: false });
}

function millGate(K, x, z, w) {
    const bxX = x - w / 2 - 5.7; K.add(G.box, LM(RED), { p: [bxX, 1.7, z], s: [10, 3.4, 1.0] }); bx(K, C.concrete, bxX, 0.25, z, 10.6, 0.5, 1.7, { edge: undefined }); bx(K, C.concrete, bxX, 3.46, z, 10.3, 0.14, 1.2);
    K.print(FACE, sign('bang-cong', g => { g.back('#9c3526'); g.text('NHÀ MÁY ĐƯỜNG AN KHÊ', -18, '#f3d77c', 50); g.text('CÔNG TY CỔ PHẦN ĐƯỜNG QUẢNG NGÃI', 34, '#f5ead0', 26); }), { p: [bxX, 1.9, z + 0.52], s: [9.2, 2.3, 1] });
    for (const s of [-1, 1]) { K.add(G.box, LM(RED), { p: [x + s * w / 2, 2.4, z], s: [1.3, 4.8, 1.3] }); bx(K, C.concrete, x + s * w / 2, 4.9, z, 1.7, 0.3, 1.7); }
    const n = Math.round(w / 0.5), q = (w - 1.4) / n; for (let i = 0; i < n; i++) { const a = x - w / 2 + 0.7 + q * i, b = a + q; K.rod([[a, 0.2, z], [a, 1.9, z]], 0.035, C.silver); K.rod([[a, 0.3, z], [b, 1.75, z]], 0.02, C.silver, NEAR); K.rod([[a, 1.75, z], [b, 0.3, z]], 0.02, C.silver, NEAR); }
    for (const y of [0.3, 1.75]) K.rod([[x - w / 2, y, z], [x + w / 2, y, z]], 0.035, C.silver);
}

function wallFence(K, a, b, h, col) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / 4)), ry = -Math.atan2(b[1] - a[1], b[0] - a[0]), P = t => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], [mx, mz] = P(0.5);
    K.add(G.box, LM(col), { p: [mx, h / 2, mz], r: [0, ry, 0], s: [L, h, 0.22] }); bx(K, C.concrete, mx, h + 0.06, mz, L, 0.14, 0.42, { r: [0, ry, 0] }); bx(K, C.concrete, mx, 0.2, mz, L, 0.4, 0.36, { r: [0, ry, 0] });
    for (let i = 0; i <= n; i++) { const [x, z] = P(i / n); bx(K, col, x, h / 2 + 0.1, z, 0.46, h + 0.2, 0.46, { r: [0, ry, 0] }); }
}
