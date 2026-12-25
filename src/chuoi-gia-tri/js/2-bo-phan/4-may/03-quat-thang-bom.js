function wallFan(K, x, y, z, n, r) {
    const [nx, nz] = n, S = (a, b, c) => nx ? [c, b, a] : [a, b, c], at = (u, v, o) => [x + nx * o + (nx ? 0 : u), y + v, z + nz * o + (nx ? u : 0)];
    K.add(G.box, LM(C.steelD), { p: at(0, 0, 0.1), s: S(r * 2.5, r * 2.5, 0.2) }); K.add(G.cyl, LM(C.dark), { p: at(0, 0, 0.16), r: nx ? [0, 0, Math.PI / 2] : [Math.PI / 2, 0, 0], s: [r * 1.06, 0.12, r * 1.06], edge: false });
    spin(K, 'fan5', at(0, 0, 0.36), [nx, 0, nz], r, 6 + (Math.abs(x + z) % 3));
    const ringP = q => { const p = []; for (let i = 0; i <= 28; i++) { const a = i / 28 * 6.28319; p.push(at(Math.cos(a) * q, Math.sin(a) * q, 0.56)); } return p; };
    K.line(ringP(r * 1.08)); for (const t of [0.4, 0.62, 0.84]) K.fine(ringP(r * t)); for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI; K.fine([at(Math.cos(a) * r * 1.08, Math.sin(a) * r * 1.08, 0.56), at(-Math.cos(a) * r * 1.08, -Math.sin(a) * r * 1.08, 0.56)]); }
    for (const s of [-1, 1]) K.add(G.box, LM(C.silver), { p: at(s * r * 1.27, 0, 0.36), s: S(0.08, r * 2.5, 0.7), edge: 'fine' });
    K.add(G.box, LM(C.roofD), { p: at(0, r * 1.35, 0.55), s: S(r * 2.8, 0.1, 1.15), edge: 'fine' });
}

function roofVent(K, x, y, z, s) {
    s = s || 0.8; bx(K, C.concreteD, x, y + 0.12, z, s * 1.9, 0.24, s * 1.9); tube(K, [x, y + 0.2, z], [x, y + s * 0.8, z], s * 0.62, C.steel); tube(K, [x, y + s * 0.74, z], [x, y + s * 0.84, z], s * 0.74, C.steelD);
    spin(K, 'vent', [x, y + s * 1.42, z], null, s, 2.2 + ((Math.abs(x * 7 + z * 3)) % 1.9));
}

function zigStair(K, x, z, h) {
    const run = 6.4, n = Math.max(2, Math.round(h / 3.4)), fh = h / n, z0 = z - 0.95;
    for (const s of [-1, 1]) for (const d of [-1, 1]) { tube(K, [x + s * (run / 2 + 1.5), 0.1, z0 + d * 0.8 - 0.75], [x + s * (run / 2 + 1.5), h + 0.9, z0 + d * 0.8 - 0.75], 0.11, C.steelD); bx(K, C.concreteD, x + s * (run / 2 + 1.5), 0.24, z0 + d * 0.8 - 0.75, 0.6, 0.3, 0.6); }
    for (let i = 0; i < n; i++) {
        const s = i % 2 ? -1 : 1, y0 = i * fh + 0.16, y1 = (i + 1) * fh + 0.16, zz = z0 - (i % 2 ? 1.5 : 0), xa = x - s * run / 2, xb = x + s * run / 2, m = Math.round(fh / 0.32);
        for (const d of [-0.62, 0.62]) { rod(K, [xa, y0, zz + d], [xb, y1, zz + d], 0.08, C.steelD); K.line([[xa, y0 + 1, zz + d], [xb, y1 + 1, zz + d]]); K.fine([[xa, y0 + 0.5, zz + d], [xb, y1 + 0.5, zz + d]]); for (let k = 0; k <= 5; k++) { const t = k / 5; K.fine([[xa + (xb - xa) * t, y0 + (y1 - y0) * t, zz + d], [xa + (xb - xa) * t, y0 + (y1 - y0) * t + 1, zz + d]]); } }
        for (let k = 0; k < m; k++) { const t = (k + 0.5) / m; bx(K, C.steel, xa + (xb - xa) * t, y0 + (y1 - y0) * (k + 1) / m, zz, run / m * 0.95, 0.05, 1.2); }
        bx(K, C.steel, xb + s * 0.9, y1, z0 - 0.75, 1.8, 0.1, 2.9); railing(K, [[xb + s * 1.75, y1, z0 - 2.15], [xb + s * 1.75, y1, z0 + 0.6]], 1, 2); K.fine([[xb, y1 + 0.06, z0 - 0.75], [xb + s * 1.8, y1 + 0.06, z0 - 0.75]]);
    }
}

function spiralStair(K, x, z, r, h, a0) {
    const n = Math.round(h / 0.34), sweep = Math.min(5.4, h * 0.62 / r * 1.55), P = (i, R, dy) => { const a = a0 + sweep * i / n; return [x + Math.cos(a) * R, 0.4 + (h - 0.4) * i / n + (dy || 0), z + Math.sin(a) * R]; }, rail = [], mid = [], foot = [];
    for (let i = 0; i <= n; i++) { const a = a0 + sweep * i / n; bx(K, C.steel, ...P(i, r + 0.52), 0.95, 0.06, 0.36, { r: [0, -a, 0] }); rail.push(P(i, r + 0.98, 1)); mid.push(P(i, r + 0.98, 0.5)); foot.push(P(i, r + 0.98)); if (i % 4 === 0) { K.fine([P(i, r + 0.98), P(i, r + 0.98, 1)]); tube(K, P(i, r, -0.55), P(i, r + 0.9, -0.05), 0.045, C.steelD); } }
    K.line(rail); K.fine(mid); K.line(foot);
    const a = a0 + sweep; bx(K, C.steelD, x + Math.cos(a) * (r + 0.4), h + 0.05, z + Math.sin(a) * (r + 0.4), 1.7, 0.1, 1.5, { r: [0, -a, 0] });
}

function pump(K, x, z, ry, c) {
    const co = Math.cos(ry || 0), si = Math.sin(ry || 0), P = (u, y, v) => [x + co * u + si * v, y, z - si * u + co * v], ax = [co, 0, -si];
    bx(K, C.concreteD, x, 0.3, z, 3.4, 0.34, 1.3, { r: [0, ry || 0, 0], edge: undefined }); bx(K, C.steelD, x, 0.53, z, 3.0, 0.12, 0.9, { r: [0, ry || 0, 0] });
    tube(K, P(-1.45, 1.05, 0), P(-0.35, 1.05, 0), 0.42, c || C.cBlue); for (let k = 0; k < 10; k++) { const a = k / 10 * 6.283; tube(K, P(-1.35, 1.05 + Math.sin(a) * 0.45, Math.cos(a) * 0.45), P(-0.45, 1.05 + Math.sin(a) * 0.45, Math.cos(a) * 0.45), 0.035, C.steelD, { lod: true }); }
    bx(K, C.silver, ...P(-0.9, 1.5, 0), 0.45, 0.26, 0.4, { r: [0, ry || 0, 0] }); spin(K, 'fan5', P(-1.52, 1.05, 0), ax, 0.38, 9, { lod: true });
    spin(K, 'coupling', P(-0.08, 1.05, 0), ax, [0.24, 0.36, 0.24], 7); tube(K, P(-0.4, 1.05, 0), P(0.5, 1.05, 0), 0.08, C.silver);
    tube(K, P(0.45, 1.05, 0), P(0.95, 1.05, 0), 0.55, C.steel); tube(K, P(0.95, 1.05, 0), P(1.7, 1.05, 0), 0.22, C.silver); flange(K, P(1.7, 1.05, 0), ax, 0.34); tube(K, P(0.7, 1.05, 0.36), P(0.7, 2.5, 0.36), 0.18, C.silver); flange(K, P(0.7, 2.5, 0.36), [0, 1, 0], 0.3);
}

const SCROLL = (() => { const s = new THREE.Shape(); for (let i = 0; i <= 40; i++) { const a = i / 40 * 6.28319, r = 1 + 0.42 * i / 40, m = i ? 'lineTo' : 'moveTo'; s[m](Math.cos(a) * r, Math.sin(a) * r); } s.lineTo(1.42, 1.25); s.lineTo(0.9, 1.25); s.closePath(); const h = new THREE.Path(); h.absarc(0, 0, 0.62, 0, 6.28319, true); s.holes.push(h); return new THREE.ExtrudeGeometry(s, { depth: 1, bevelEnabled: false, curveSegments: 40 }).translate(0, 0, -0.5); })();
function idFan(K, x, z, r, tx, tz) {
    const y = r * 1.5 + 0.7; bx(K, C.concreteD, x, 0.4, z + 0.2, r * 3, 0.5, 4.6, { edge: undefined });
    K.add(SCROLL, LM(C.steel), { p: [x, y, z], s: [r, r, 1.3], ang: 40 }); K.add(G.cyl, LM(C.dark), { p: [x, y, z + 0.5], r: [Math.PI / 2, 0, 0], s: [r * 0.98, 0.1, r * 0.98], edge: false });
    spin(K, 'impeller', [x, y, z - 0.15], [0, 0, -1], r * 0.6, 6.5);
    const c = []; for (let i = 0; i <= 28; i++) { const a = i / 28 * 6.283; c.push([x + Math.cos(a) * r * 0.62, y + Math.sin(a) * r * 0.62, z - 0.67]); } K.line(c); for (const t of [-0.4, 0, 0.4]) K.fine([[x - r * 0.6, y + t * r, z - 0.68], [x + r * 0.6, y + t * r, z - 0.68]]);
    for (const s of [-1, 1]) bx(K, C.steelD, x + s * r * 0.8, y * 0.42, z, 0.3, y * 0.72, 1.5);
    tube(K, [x, y, z + 0.6], [x, y, z + 2.2], 0.14, C.silver); spin(K, 'coupling', [x, y, z + 1.0], [0, 0, 1], [0.4, 0.5, 0.4], 6.5); bx(K, C.steelD, x, y * 0.45, z + 2.0, 1.0, y * 0.62, 1.4); tube(K, [x, y, z + 1.4], [x, y, z + 2.7], 0.62, C.cBlue); K.fine(ring(x, y + 0.63, z + 2, 0.3, 12));
    const px = x + r * 1.16, py = y + r * 1.25; tube(K, [px, py - 0.1, z], [px, py + 1.1, z], r * 0.3, C.steelD); K.add(G.sph, LM(C.steelD), { p: [px, py + 1.1, z], s: [r * 0.31, r * 0.31, r * 0.31], edge: false }); tube(K, [px, py + 1.1, z], [tx, py + 1.1, tz], r * 0.3, C.steelD); flange(K, [(px + tx) / 2, py + 1.1, (z + tz) / 2], [tx - px, 0, tz - z], r * 0.42);
}
