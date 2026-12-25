function shellDetail(K, x, z, r, y0, y1, o) {
    o = o || {};
    const H = y1 - y0, at = (a, R, Y) => [x + Math.cos(a) * R, Y, z + Math.sin(a) * R];
    const nC = Math.max(2, Math.round(H / 2.4)), nV = Math.max(4, Math.round(6.283 * r / 5.5));
    for (let c = 0; c < nC; c++) {
        const ya = y0 + H * c / nC, yb = y0 + H * (c + 1) / nC;
        if (c) K.fine(ring(x, ya, z, r * 1.0015, ROUND));
        for (let k = 0; k < nV; k++) { const a = (k + (c % 2) * 0.5) / nV * 6.28319 + 0.3; K.fine([at(a, r * 1.0015, ya), at(a, r * 1.0015, yb)]); }
    }
    if (o.manway != null) for (const my of (o.manwayYs || [1.45])) {
        const a = o.manway, ym = y0 + my, R = Math.min(0.6, r * 0.3), tx = -Math.sin(a), tz = Math.cos(a);
        tube(K, at(a, r * 0.96, ym), at(a, r + 0.34, ym), R, C.steel);
        tube(K, at(a, r + 0.34, ym), at(a, r + 0.46, ym), R * 1.28, C.steelD);
        const c = at(a, r + 0.48, ym);
        for (let i = 0; i < 8; i++) { const u = (i + 0.5) * 0.7854, k = R * 1.1; K.add(G.box, LM(C.dark), { p: [c[0] + tx * Math.cos(u) * k, ym + Math.sin(u) * k, c[2] + tz * Math.cos(u) * k], s: [0.09, 0.09, 0.09], edge: false, lod: true }); }
        K.fine([[c[0] - tx * R * 0.3, ym, c[2] - tz * R * 0.3], [c[0] + tx * R * 0.3, ym, c[2] + tz * R * 0.3]]);
    }
    if (o.plate != null) {
        const a = o.plate, yp = y0 + 1.75, tx = -Math.sin(a), tz = Math.cos(a), q = at(a, r + 0.14, yp);
        bx(K, C.offwhite, ...at(a, r + 0.1, yp), 0.8, 0.5, 0.05, { r: [0, Math.PI / 2 - a, 0] });
        for (const [dy, w] of [[0.12, 0.3], [0, 0.22], [-0.12, 0.3]]) K.fine([[q[0] - tx * w, yp + dy, q[2] - tz * w], [q[0] + tx * w, yp + dy, q[2] + tz * w]]);
    }
    if (o.earth != null) {
        const a = o.earth; bx(K, C.steelD, ...at(a, r + 0.06, y0 + 0.35), 0.16, 0.14, 0.1, { r: [0, Math.PI / 2 - a, 0], edge: false });
        K.fine([at(a, r + 0.1, y0 + 0.35), at(a, r + 0.3, Math.max(0.05, y0 - 0.2)), at(a, r + 0.9, 0.2)]);
    }
}

function flange(K, p, d, r, c) {
    const n = new THREE.Vector3(d[0], d[1], d[2]).normalize().multiplyScalar(0.07);
    tube(K, [p[0] - n.x, p[1] - n.y, p[2] - n.z], [p[0] + n.x, p[1] + n.y, p[2] + n.z], r, c || C.steel);
}

function valve(K, x, y, z, s) {
    bx(K, C.cBlue, x, y, z, 0.6 * s, 0.7 * s, 0.6 * s); tube(K, [x, y, z], [x, y + 0.95 * s, z], 0.06 * s, C.steelD);
    K.add(G.torus, LM(C.cRed), { p: [x, y + 0.95 * s, z], r: [Math.PI / 2, 0, 0], s: [0.36 * s, 0.36 * s, 0.9 * s], edge: false });
}
