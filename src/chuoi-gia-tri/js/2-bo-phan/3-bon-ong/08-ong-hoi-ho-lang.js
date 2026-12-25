function ongHoi(K, pts, y, n, r, col, xa) {
    const buoc = r * 2.6, P = pts.map(p => new THREE.Vector2(p[0], p[1])), huong = P.slice(1).map((p, i) => p.clone().sub(P[i]).normalize());
    const lech = (i, off) => { const a = huong[Math.max(0, i - 1)], b = huong[Math.min(huong.length - 1, i)], na = [-a.y, a.x], nb = [-b.y, b.x], q = [na[0] + nb[0], na[1] + nb[1]], L = q[0] * na[0] + q[1] * na[1]; return [P[i].x + q[0] / L * off, y, P[i].y + q[1] / L * off]; };
    for (let k = 0; k < n; k++) {
        const off = (k - (n - 1) / 2) * buoc, R = r * (k % 2 ? 0.8 : 1), c = k % 3 === 1 ? C.offwhite : col, d = P.map((_, i) => lech(i, off));
        d.forEach((p, i) => { K.add(G.sph, LM(c), { p, s: [R, R, R], edge: false }); if (!i) return; const o = d[i - 1]; tube(K, o, p, R, c); const h = huong[i - 1], L = Math.hypot(p[0] - o[0], p[2] - o[2]); for (let t = 3; t < L - 1; t += 6) flange(K, [o[0] + h.x * t, y, o[2] + h.y * t], [h.x, 0, h.y], R + 0.1); });
        if (xa) { tube(K, d[0], [d[0][0], 0.2, d[0][2]], R, c); flange(K, [d[0][0], 1.1, d[0][2]], [0, 1, 0], R + 0.12); }
    }
    const nua = n * buoc / 2 + 0.3, cao = y - r - 0.15;
    huong.forEach((h, i) => { const L = P[i].distanceTo(P[i + 1]), m = Math.max(1, Math.round(L / 11)), a = -Math.atan2(h.y, h.x); for (let k = 0; k < m; k++) { const t = L * (k + 0.5) / m, x = P[i].x + h.x * t, z = P[i].y + h.y * t, D = s => [x - h.y * nua * s, z + h.x * nua * s]; K.add(G.box, LM(C.steelD), { p: [x, cao, z], r: [0, a, 0], s: [0.34, 0.3, nua * 2 + 0.3] }); for (const s of [-1, 1]) { const [u, v] = D(s); bx(K, C.steelD, u, cao / 2, v, 0.28, cao, 0.28); bx(K, C.concreteD, u, 0.26, v, 0.9, 0.3, 0.9); } if (n > 2) tube(K, [D(-1)[0], 0.6, D(-1)[1]], [D(1)[0], cao - 0.2, D(1)[1]], 0.06, C.steelD); } });
}

const HO_LANG = [
    [[116, 85], [150, 82], [178, 83], [185, 95], [190, 130], [195, 186], [180, 196], [155, 199], [143, 172], [128, 140], [116, 110]],
    [[197, 86], [216, 82], [231, 84], [238, 104], [242, 140], [246, 194], [225, 199], [203, 197], [199, 160], [196, 120]],
    [[160, 206], [182, 203], [215, 204], [247, 202], [249, 230], [246, 236], [180, 236], [168, 226]]
].map(q => q.map(([x, z]) => [115 + (x - 115) * 0.88, 84 + (z - 84) * 0.86]));
function hoLang(K, parent) {
    const X0 = 113, Z0 = 80, W = 122, H = 137, k = 8, cv = document.createElement('canvas'), R = seeded(909), rgba = (m, a) => 'rgba(' + m + ',' + a.toFixed(2) + ')'; cv.width = W * k; cv.height = H * k;
    const c = cv.getContext('2d'); c.scale(k * 0.88, k * 0.86); c.translate(-(115 - (115 - X0) / 0.88), -(84 - (84 - Z0) / 0.86));
    c.fillStyle = '#2b333b'; c.fillRect(100, 70, 170, 180);
    for (let i = 0; i < 240; i++) { c.fillStyle = rgba(i % 2 ? '70,82,94' : '20,26,32', 0.09); c.beginPath(); c.ellipse(110 + R() * 145, 80 + R() * 160, 4 + R() * 16, 2 + R() * 6, R() * 3, 0, 7); c.fill(); }

    const duong = (q, xo) => { const p = new Path2D(); q.forEach((a, i) => { const b = q[(i + 1) % q.length], n = Math.max(2, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 1.6)); for (let j = 0; j < n; j++) { const t = j / n, x = a[0] + (b[0] - a[0]) * t + (R() - 0.5) * xo, y = a[1] + (b[1] - a[1]) * t + (R() - 0.5) * xo; i || j ? p.lineTo(x, y) : p.moveTo(x, y); } }); p.closePath(); return p; };
    const bot = (q, mau, goc, xo, day) => {
        const p = duong(q, xo), xs = q.map(a => a[0]), zs = q.map(a => a[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), z0 = Math.min(...zs), z1 = Math.max(...zs), n = (x1 - x0) * (z1 - z0) * day; c.save(); c.fillStyle = mau; c.globalAlpha = 0.4; for (const e of [0.7, 1.2, 1.9]) c.fill(duong(q, xo * e)); c.globalAlpha = 0.75; c.fill(p); c.globalAlpha = 1; c.clip(duong(q, xo * 1.5));
        for (let i = 0; i < n; i++) { const x = x0 + R() * (x1 - x0), y = z0 + R() * (z1 - z0), L = 3 + R() * 15, a = goc + (R() - 0.5) * 0.34; c.strokeStyle = R() < 0.42 ? rgba('58,64,70', 0.1 + R() * 0.26) : rgba('222,217,206', 0.10 + R() * 0.28); c.lineWidth = 0.1 + R() * R() * 0.9; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + Math.cos(a) * L * 0.5 + R() - 0.5, y + Math.sin(a) * L * 0.5 + R() - 0.5, x + Math.cos(a) * L, y + Math.sin(a) * L); c.stroke(); }
        for (let i = 0; i < n * 0.5; i++) { c.fillStyle = rgba(i % 3 ? '44,50,56' : '205,200,190', 0.1 + R() * 0.22); c.beginPath(); c.ellipse(x0 + R() * (x1 - x0), z0 + R() * (z1 - z0), 0.6 + R() * 3, 0.1 + R() * 0.3, goc + (R() - 0.5) * 0.2, 0, 7); c.fill(); } c.restore();
        c.strokeStyle = 'rgba(214,209,198,.5)'; c.lineWidth = 0.16; c.stroke(p);
    };
    const bun = q => { const p = duong(q, 1.6); c.fillStyle = '#553a3a'; c.fill(p); c.save(); c.clip(p); for (let i = 0; i < 260; i++) { c.strokeStyle = R() < 0.5 ? 'rgba(62,38,40,.45)' : 'rgba(122,92,88,.3)'; c.lineWidth = 0.2 + R() * 0.5; const a = q[Math.floor(R() * q.length)], x = a[0] + (R() - 0.5) * 24, y = a[1] + (R() - 0.5) * 60; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 1.5, y + 8 + R() * 12); c.stroke(); } c.restore(); };
    bun([[172, 82], [186, 82], [197, 190], [184, 196], [180, 150], [183, 110]]); bun([[114, 104], [124, 112], [140, 150], [144, 178], [130, 152], [114, 124]]);
    bot([[116, 84], [176, 83], [178, 104], [175, 125], [178, 150], [180, 164], [166, 170], [160, 190], [152, 196], [144, 170], [142, 150], [132, 125], [118, 104]], '#8f908f', 1.25, 2.6, 0.44);
    bot([[166, 84], [172, 84], [178, 104], [172, 100], [177, 130], [174, 150], [180, 160], [168, 164], [166, 130]], '#bdb8ad', 1.5, 2.4, 0.26);
    bot([[224, 94], [229, 97], [236, 128], [236, 150], [224, 160], [216, 173], [210, 158], [213, 130], [219, 108]], '#b9b4a9', 1.62, 2.2, 0.62); bot([[215, 104], [213, 122], [206, 156], [200, 146], [203, 122], [209, 110]], '#b3aea4', 1.75, 1.4, 0.57);
    bot([[234, 158], [236, 162], [234, 178], [230, 172]], '#b9b4a9', 1.7, 1, 0.66); bot([[202, 158], [207, 172], [202, 190], [200, 176]], '#b5b0a6', 1.4, 1.2, 0.57);
    bun([[180, 204], [196, 203], [208, 214], [224, 240], [212, 240], [196, 218]]); bot([[202, 203], [228, 201], [240, 208], [246, 226], [242, 240], [226, 240], [212, 216]], '#a9a69f', 0.9, 2.2, 0.66); bot([[176, 206], [196, 214], [210, 236], [186, 238], [180, 222], [170, 214]], '#9b9a95', 0.8, 2.4, 0.66);
    const tex = traCanvas(new THREE.CanvasTexture(cv)); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    const g = mergeGeometries(HO_LANG.map(q => { const s = new THREE.ShapeGeometry(new THREE.Shape(q.map(p => new THREE.Vector2(p[0], -p[1])))).rotateX(-Math.PI / 2), P = s.attributes.position, V = s.attributes.uv; for (let i = 0; i < P.count; i++) V.setXY(i, (P.getX(i) - X0) / W, 1 - (P.getZ(i) - Z0) / H); return s; }), false);
    const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.62 })); m.position.y = 0.5; m.receiveShadow = true; parent.add(m);
    for (const q of HO_LANG) q.forEach((a, i) => { const b = q[(i + 1) % q.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]), r = [0, -Math.atan2(b[1] - a[1], b[0] - a[0]), 0], p = [(a[0] + b[0]) / 2, 0.55, (a[1] + b[1]) / 2]; K.add(G.box, LM(0x34383c), { p, r, s: [L + 0.6, 1.0, 1.8], edge: false }); K.add(G.box, LM(0xa39a88), { p: [p[0], 1.08, p[2]], r, s: [L + 0.5, 0.12, 0.7], edge: 'fine' }); });
}

function beLang(K, x, z, r) {
    K.add(G.cyl, LM(C.concrete), { p: [x, 1.2, z], s: [r + 0.4, 2.4, r + 0.4] }); K.add(G.cyl, LM(0x26323c), { p: [x, 2.42, z], s: [r, 0.06, r], edge: false }); K.line(ring(x, 2.46, z, r, 48)); K.add(G.cyl, LM(C.offwhite), { p: [x, 2.9, z], s: [1.2, 1.4, 1.2] });
    bx(K, C.steel, x, 3.1, z, 1.3, 0.22, r * 2 + 1); for (const s of [-1, 1]) tube(K, [x + s * 0.65, 4.0, z - r - 0.4], [x + s * 0.65, 4.0, z + r + 0.4], 0.05, C.silver); railRing(K, x, 2.4, z, r + 0.35, 1.0, 26);
}

function oLoc(K, x, z, w, d, nx, nz) {
    bx(K, C.concrete, x, 0.7, z, w, 1.4, d, { edge: undefined }); bx(K, 0x4a6a5e, x, 1.42, z, w - 0.6, 0.06, d - 0.6, { edge: false });
    for (let i = 0; i <= nx; i++) bx(K, C.concreteL, x - w / 2 + 0.2 + (w - 0.4) * i / nx, 1.5, z, 0.3, 0.24, d); for (let j = 0; j <= nz; j++) bx(K, C.concreteL, x, 1.5, z - d / 2 + 0.2 + (d - 0.4) * j / nz, w, 0.24, 0.3);
}

function sanThietBi(K, x0, x1, z0, z1) {
    const nx = Math.round((x1 - x0) / 4.6), nz = 4; for (let j = 0; j < nz; j++) for (let i = 0; i <= nx; i++) {
        const x = x0 + (x1 - x0) * i / nx, z = z0 + (z1 - z0) * j / (nz - 1); if (i % 8 === 7) continue; bx(K, C.concreteD, x, 0.36, z, 0.9, 0.3, 0.9, { edge: false }); bx(K, C.steel, x, 1.6, z, 0.24, 2.4, 0.24); insulator(K, x, 2.8, 4.6, z, 0.2, j % 2 ? C.brick : C.offwhite);
        if (j % 2 === 0) { bx(K, C.silver, x, 4.8, z, 0.7, 0.4, 0.9); if (i % 2) bx(K, C.steelD, x, 1.7, z + 0.5, 0.7, 1.0, 0.5); } else if (i % 8 < 6 && i < nx) tube(K, [x, 4.7, z], [x0 + (x1 - x0) * (i + 1) / nx, 4.7, z], 0.05, C.silver);
    }
}
