function bx(K, c, x, y, z, w, h, d, o) { return K.add(G.box, LM(c), Object.assign({ p: [x, y, z], s: [w, h, d], edge: 'fine' }, o)); }

function tube(K, a, b, r, c, o) {
    const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), L = d.length(); if (L < 1e-4) return;
    K.add(r > 0.16 ? G.cyl12 : r > 0.12 ? G.cyl8 : G.ong5, LM(c), Object.assign({ p: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], q: new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()), s: [r, L, r], edge: false }, o));
}

function insulator(K, x, y0, y1, z, r, c) {
    tube(K, [x, y0, z], [x, y1, z], r * 0.45, C.steelD);
    const n = Math.max(3, Math.round((y1 - y0) / 0.32));
    for (let i = 0; i < n; i++) K.add(G.cyl12, LM(c || C.offwhite), { p: [x, y0 + (y1 - y0) * (i + 0.5) / n, z], s: [r, 0.13, r], edge: false });
}

function roofSeams(K, x, z, w, run, y, rise) {
    for (let px = x - w / 2 + 3.1; px < x + w / 2 - 1; px += 3.1) for (const s of [-1, 1]) K.fine([[px, y + rise + 0.02, z], [px, y + 0.02, z + s * run]]);
    for (const t of [0.36, 0.7]) for (const s of [-1, 1]) K.fine([[x - w / 2, y + rise * (1 - t) + 0.03, z + s * run * t], [x + w / 2, y + rise * (1 - t) + 0.03, z + s * run * t]]);
}

function roadEdge(K, pts, y) {
    for (const [x, z] of pts) { bx(K, C.sugar, x, y + 0.42, z, 0.2, 0.84, 0.2); bx(K, C.cRed, x, y + 0.66, z, 0.215, 0.18, 0.215, { edge: false }); }
}
function ring(x, y, z, r, n) { if (n >= 16) n = r > 7.5 ? ROUND_BIG : ROUND;     const p = []; for (let i = 0; i <= n; i++) { const a = i / n * 6.28319; p.push([x + Math.cos(a) * r, y, z + Math.sin(a) * r]); } return p; }
