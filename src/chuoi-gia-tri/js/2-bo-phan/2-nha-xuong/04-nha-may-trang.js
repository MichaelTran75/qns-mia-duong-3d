const WHT = 0xecebe5, ROOF_L = 0xbfc2bf, STRIP = 0x66757f, BLUE = 0x2c6da6, MAI_LO = 0x6f8099, TEAL = 0x4aa0b0;
setKind('gloss', WHT, STRIP, BLUE, TEAL);
const clad = (c, soot = 0.3) => rib(c, 0.7, 0.07, soot);

function prism(K, mat, pts, x, y, z, L) {
    const s = new THREE.Shape(); pts.forEach((p, i) => i ? s.lineTo(p[0], p[1]) : s.moveTo(p[0], p[1])); s.closePath();
    K.add(new THREE.ExtrudeGeometry(s, { depth: L, bevelEnabled: false }).translate(0, 0, -L / 2).rotateY(-Math.PI / 2), mat, { p: [x, y, z] });
}

function louver(K, x, y, z, w, h, s) { bx(K, C.steelD, x, y, z + s * 0.04, w, h, 0.12); const n = Math.max(3, Math.round(h / 0.3)); for (let i = 0; i < n; i++) bx(K, C.silver, x, y - h / 2 + h * (i + 0.5) / n, z + s * 0.14, w * 0.92, 0.05, 0.22, { r: [s * 0.7, 0, 0], lod: true, edge: false }); }
function louverX(K, x, y, z, w, h, s) { bx(K, C.steelD, x + s * 0.04, y, z, 0.12, h, w); for (let i = 0; i < 4; i++) bx(K, C.silver, x + s * 0.14, y - h / 2 + h * (i + 0.5) / 4, z, 0.22, 0.05, w * 0.92, { r: [0, 0, -s * 0.7], lod: true, edge: false }); }

function slot(K, x, y0, y1, z, w, s) { bx(K, STRIP, x, (y0 + y1) / 2, z + s * 0.05, w, y1 - y0, 0.12); for (let y = y0 + 1.1; y < y1; y += 1.1) K.fine([[x - w / 2, y, z + s * 0.12], [x + w / 2, y, z + s * 0.12]]); }

function lowWindows(K, x0, x1, y, z, n, s, col) { for (let i = 0; i < n; i++) { const x = x0 + (x1 - x0) * (i + 0.5) / n, w = (x1 - x0) / n * 0.62; bx(K, col || BLUE, x, y, z + s * 0.05, w, 1.5, 0.12); for (const e of [-1, 1]) bx(K, C.glass, x + e * w * 0.235, y, z + s * 0.12, w * 0.42, 1.26, 0.05, { edge: false }); } }

function longHall(K, x, z, L, w, h, o) {
    o = o || {}; const rh = o.rise || w * 0.17, roof = rib(o.roof || ROOF_L, 0.62, o.rust == null ? 0.14 : o.rust, o.soot == null ? 0.3 : o.soot), vach = clad(o.wall || WHT, o.soot > 0.5 ? 0.6 : 0.3), p = Math.atan2(rh, w / 2);
    prism(K, vach, [[-w / 2, 0], [w / 2, 0], [w / 2, h], [0, h + rh], [-w / 2, h]], x, 0, z, L);
    prism(K, roof, [[-w / 2 - 0.7, -0.05], [-w / 2 - 0.7, -0.24], [0, rh + 0.03], [w / 2 + 0.7, -0.24], [w / 2 + 0.7, -0.05], [0, rh + 0.22]], x, h, z, L + 1.2);
    bx(K, C.concrete, x, 0.4, z, L + 0.3, 0.8, w + 0.3, { edge: undefined });
    if (o.tron) bx(K, C.silver, x, h + rh + 0.26, z, L + 1.2, 0.16, 1.1); else { bx(K, o.wall || WHT, x, h + rh + 0.55, z, L * 0.84, 1.1, 1.9); prism(K, roof, [[-1.6, 0], [1.6, 0], [0, 0.6]], x, h + rh + 1.1, z, L * 0.87); }
    for (const s of [-1, 1]) {
        const m = Math.round(L / 2.6), n = Math.max(3, Math.round(L / 5));
        if (!o.tron) for (let k = 0; k < m; k++) louver(K, x - L * 0.4 + L * 0.8 * k / (m - 1), h + rh + 0.6, z + s * 0.95, 1.6, 0.7, s);
        for (let i = 0; i < n; i++) { const px = x - L / 2 + L * (i + 0.5) / n; if (!o.tron) bx(K, STRIP, px, h + rh * 0.5 + 0.2, z + s * w * 0.25, 1.1, 0.06, w * 0.28, { r: [s * p, 0, 0] }); if (!o.slats) slot(K, px - L / n * 0.4, h * 0.48, h - 0.9, z + s * w / 2, 0.55, s); }
        if (o.slats) for (let k = 0; k < 5; k++) bx(K, C.concrete, x, h * 0.4 + k * h * 0.11, z + s * (w / 2 + 0.45), L * 0.96, 0.12, 1.3, { r: [s * 0.75, 0, 0] });
        else lowWindows(K, x - L / 2 + 0.8, x + L / 2 - 0.8, 2.6, z + s * w / 2, n, s);
        bx(K, C.silver, x, h - 0.1, z + s * (w / 2 + 0.66), L + 1.2, 0.26, 0.3);
        const g = x + s * L / 2; bx(K, STRIP, g + s * 0.05, h * 0.31, z, 0.14, h * 0.62, w * 0.34); for (let k = 1; k < 8; k++) K.fine([[g + s * 0.14, h * 0.62 * k / 8, z - w * 0.17], [g + s * 0.14, h * 0.62 * k / 8, z + w * 0.17]]); louverX(K, g, h + rh * 0.25, z, w * 0.2, 1.1, s);
    }
}

rib(MAI_LO, 0.62, 0.1).userData.fam = null; rib(MAI_LO, 0.62, 0.1).vertexColors = true;
const THEP_LO = 0x8e979f;
function boilerTower(K, x, z, w, d, h) {
    const nx = 3, nz = 2, X = i => x - w / 2 + w * i / nx, Zz = j => z - d / 2 + d * j / nz, lv = Math.round(h / 5), Y = k => h * k / lv;
    for (let i = 0; i <= nx; i++) for (let j = 0; j <= nz; j++) { bx(K, THEP_LO, X(i), h / 2, Zz(j), 0.62, h, 0.62, { edge: undefined }); bx(K, C.concrete, X(i), 0.4, Zz(j), 1.5, 0.8, 1.5); }
    for (let k = 1; k <= lv; k++) {
        for (let j = 0; j <= nz; j++) bx(K, THEP_LO, x, Y(k), Zz(j), w, 0.46, 0.34); for (let i = 0; i <= nx; i++) bx(K, THEP_LO, X(i), Y(k), z, 0.34, 0.46, d);
        if (k < lv) {
            for (const s of [-1, 1]) { bx(K, C.steelD, x, Y(k) + 0.28, z + s * (d / 2 + 0.2), w + 1.6, 0.1, 1.9); bx(K, C.steelD, x + s * (w / 2 + 0.1), Y(k) + 0.28, z, 1.8, 0.1, d); }
            const a = w / 2 + 0.9, b = d / 2 + 1.1, y = Y(k) + 0.32; railing(K, [[x - a, y, z - b], [x + a, y, z - b], [x + a, y, z + b], [x - a, y, z + b], [x - a, y, z - b]], 1, 4);
        }
        for (const s of [-1, 1]) {
            for (let i = 0; i < nx; i++) if ((i + k) % 2) { tube(K, [X(i), Y(k - 1), z + s * d / 2], [X(i + 1), Y(k), z + s * d / 2], 0.13, THEP_LO); tube(K, [X(i + 1), Y(k - 1), z + s * d / 2], [X(i), Y(k), z + s * d / 2], 0.13, THEP_LO); }
            for (let j = 0; j < nz; j++) if ((j + k) % 2) { tube(K, [x + s * w / 2, Y(k - 1), Zz(j)], [x + s * w / 2, Y(k), Zz(j + 1)], 0.13, THEP_LO); tube(K, [x + s * w / 2, Y(k - 1), Zz(j + 1)], [x + s * w / 2, Y(k), Zz(j)], 0.13, THEP_LO); }
        }
    }
    const fw = w * 0.42, fd = d * 0.6, fx = x - w * 0.17, ex = x + w * 0.27;
    K.add(G.box, rib(C.silver, 0.5, 0.05), { p: [fx, h * 0.5 + 1, z], s: [fw, h * 0.74, fd] }); K.add(new THREE.CylinderGeometry(0.72, 0.32, 1, 4, 1).rotateY(Math.PI / 4), LM(C.steel), { p: [fx, h * 0.09, z], s: [fw * 0.94, h * 0.1, fd * 0.94] });
    for (let k = 0; k < 9; k++) bx(K, C.steelD, fx, h * 0.17 + k * h * 0.083, z, fw + 0.36, 0.26, fd + 0.36);
    K.add(G.box, rib(C.offwhite, 0.5, 0.05), { p: [ex, h * 0.46, z], s: [w * 0.26, h * 0.56, d * 0.46] }); bx(K, C.steel, (fx + ex) / 2, h * 0.79, z, ex - fx, h * 0.09, d * 0.36);
    tube(K, [x - w * 0.42, h * 0.93, z], [x + w * 0.3, h * 0.93, z], 1.25, C.silver); for (const q of [-0.42, 0.3]) K.add(G.sph, LM(C.silver), { p: [x + w * q, h * 0.93, z], s: [0.6, 1.25, 1.25], edge: false });
    for (const s of [-1, 1]) for (let k = 0; k < 4; k++) { const px = fx - fw * 0.36 + fw * 0.24 * k, pz = z + s * (fd / 2 + 0.6); tube(K, [px, h * 0.16, pz], [px, h * 0.86, pz], 0.2, k % 2 ? C.offwhite : C.silver); tube(K, [px, h * 0.86, pz], [px, h * 0.93, z], 0.2, C.silver); }
    prism(K, rib(MAI_LO, 0.62, 0.1), [[-d / 2 - 1.8, -0.45], [-d / 2 - 1.8, -0.7], [0, d * 0.15 - 0.26], [d / 2 + 1.8, -0.7], [d / 2 + 1.8, -0.45], [0, d * 0.15]], x, h + 0.9, z, w + 3);
    for (const s of [-1, 1]) { K.add(G.box, rib(MAI_LO, 0.62, 0.1), { p: [x, h - 0.55, z + s * (d / 2 + 1.7)], s: [w + 3, 2.0, 0.14] }); K.add(G.box, rib(MAI_LO, 0.62, 0.1), { p: [x + s * (w / 2 + 1.45), h - 0.55, z], s: [0.14, 2.0, d + 3.4] }); }
    turned(K, x + w / 2 + 1.2, z, -Math.PI / 2, k => zigStair(k, 0, 0, h - 5));
}
