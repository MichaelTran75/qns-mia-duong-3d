function pad(K, cx, cz, w, d, col, plain, holes) {
    for (const [a, b, c, e] of cutRects([cx - w / 2, cx + w / 2, cz - d / 2, cz + d / 2], holes)) K.add(G.box, LM(col || C.concrete), { p: [(a + b) / 2, 0.08, (c + e) / 2], s: [b - a, 0.16, e - c], edge: false });

    const y = 0.17, x0 = cx - w / 2, x1 = cx + w / 2, z0 = cz - d / 2, z1 = cz + d / 2, R = rng(Math.round(Math.abs(cx * 7 + cz * 13 + w)) + 3);
    const khe = v => Math.abs(v / 35 - Math.round(v / 35)) < 1e-6 ? Math.round(v / 35) * 6 : Math.round(v / 6), nx = khe(w), nz = khe(d), J = [...(holes || []), ...NOJOINT];
    for (let i = 1; i < nx; i++) { const u = x0 + w * i / nx; for (const q of cutRects([u - 1e-3, u + 1e-3, z0, z1], J)) K.fine([[u, y, q[2]], [u, y, q[3]]]); }
    for (let i = 1; i < nz; i++) { const u = z0 + d * i / nz; for (const q of cutRects([x0, x1, u - 1e-3, u + 1e-3], J)) K.fine([[q[0], y, u], [q[1], y, u]]); }
    if (plain) return;
    for (const s of [-1, 1]) {
        bx(K, C.silver, cx, 0.13, cz + s * (d / 2 - 0.18), w, 0.26, 0.36, { edge: false });
        bx(K, C.silver, cx + s * (w / 2 - 0.18), 0.13, cz, 0.36, 0.26, d, { edge: false });
        K.fine([[x0, 0.27, cz + s * (d / 2 - 0.36)], [x1, 0.27, cz + s * (d / 2 - 0.36)]]);
    }
    const dz = z1 - 1.3;
    bx(K, C.concreteL, cx, 0.13, dz, w - 3, 0.1, 0.62, { edge: false });
    K.fine([[x0 + 1.5, 0.19, dz - 0.31], [x1 - 1.5, 0.19, dz - 0.31]]); K.fine([[x0 + 1.5, 0.19, dz + 0.31], [x1 - 1.5, 0.19, dz + 0.31]]);
    for (let px = x0 + 1.9; px < x1 - 1.6; px += 0.5) K.fine([[px, 0.19, dz - 0.31], [px, 0.19, dz + 0.31]]);
    for (let i = 0; i < 1; i++) {
        let px = x0 + 4 + R() * (w - 8), pz = z0 + 4 + R() * (d - 8), a = R() * 6.28; const p = [[px, y, pz]];
        for (let k = 0; k < 6; k++) { a += (R() - 0.5) * 1.1; px += Math.cos(a) * 0.7; pz += Math.sin(a) * 0.7; p.push([px, y, pz]); }
        if (!(holes || []).some(h => p.some(q => q[0] > h[0] && q[0] < h[1] && q[2] > h[2] && q[2] < h[3]))) K.fine(p);
    }
}

function road(K, x0, x1, z, w, y0) {
    w = w || 9; y0 = y0 || 0; const y = y0 + 0.15;
    K.add(G.box, LM(C.road), { p: [(x0 + x1) / 2, y0 + 0.07, z], s: [x1 - x0, 0.14, w] });
    for (let x = x0 + 5; x < x1 - 3; x += 9) bx(K, C.white, x + 2.25, y0 + 0.146, z, 4.5, 0.012, 0.2);
    for (const s of [-1, 1]) {
        K.fine([[x0, y, z + s * (w / 2 - 0.55)], [x1, y, z + s * (w / 2 - 0.55)]]);
        bx(K, C.roadD, (x0 + x1) / 2, y0 + 0.1, z + s * w * 0.25, x1 - x0, 0.09, w * 0.13, { edge: false });
        bx(K, C.concrete, (x0 + x1) / 2, y0 + 0.12, z + s * (w / 2 + 0.18), x1 - x0, 0.24, 0.36, { edge: false });
        if (!y0) { const p = []; for (let x = x0 + 9; x < x1 - 4; x += 18) p.push([x, z + s * (w / 2 + 0.75)]); roadEdge(K, p, 0); }
        for (let x = x0 + 2; x < x1; x += 2) K.fine([[x, y0 + 0.25, z + s * w / 2], [x, y0 + 0.25, z + s * (w / 2 + 0.36)]]);
    }
}

function curvedRoad(K, xc, zc, R, w, a0, a1, n) {
    n = n || 28;
    const r0 = R - w / 2, r1 = R + w / 2;
    const pos = [];
    const pushQuad = (p1, p2, p3, p4) => {
        pos.push(p1[0], p1[1], p1[2], p2[0], p2[1], p2[2], p3[0], p3[1], p3[2]);
        pos.push(p1[0], p1[1], p1[2], p3[0], p3[1], p3[2], p4[0], p4[1], p4[2]);
    };
    const yTop = 0.14, yBot = 0.0;
    const innerPts = [], outerPts = [];
    for (let i = 0; i <= n; i++) {
        const th = a0 + (a1 - a0) * (i / n);
        const s = Math.sin(th), c = Math.cos(th);
        innerPts.push([xc + r0 * s, yTop, zc + r0 * c]);
        outerPts.push([xc + r1 * s, yTop, zc + r1 * c]);
    }
    for (let i = 0; i < n; i++) {
        const in0 = innerPts[i], in1 = innerPts[i + 1];
        const out0 = outerPts[i], out1 = outerPts[i + 1];
        const in0_b = [in0[0], yBot, in0[2]], in1_b = [in1[0], yBot, in1[2]];
        const out0_b = [out0[0], yBot, out0[2]], out1_b = [out1[0], yBot, out1[2]];
        pushQuad(in0, out0, out1, in1);
        pushQuad(out0_b, out1_b, out1, out0);
        pushQuad(in1_b, in0_b, in0, in1);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array((pos.length / 3) * 2), 2));
    geo.computeVertexNormals();
    K.add(geo, LM(C.road), { edge: false });
    for (const side of [-1, 1]) K.add(new THREE.RingGeometry(R + side * w * 0.25 - w * 0.065, R + side * w * 0.25 + w * 0.065, 48, 1, a0 - Math.PI / 2, a1 - a0).rotateX(-Math.PI / 2), LM(C.roadD), { p: [xc, 0.146, zc], edge: false });
    for (const off of [-0.5 + 0.55 / w, 0.5 - 0.55 / w]) { const p = []; for (let i = 0; i <= n; i++) { const th = a0 + (a1 - a0) * i / n, r = R + w * off; p.push([xc + r * Math.sin(th), 0.15, zc + r * Math.cos(th)]); } K.fine(p); }
    for (const r of [r0 - 0.75, r1 + 0.75]) { const p = [], m = Math.max(2, Math.round(r * Math.abs(a1 - a0) / 9)); for (let i = 1; i < m; i++) { const th = a0 + (a1 - a0) * i / m; p.push([xc + r * Math.sin(th), zc + r * Math.cos(th)]); } roadEdge(K, p, 0); }

    K.line(innerPts);
    K.line(outerPts);

    const arcLen = Math.abs(a1 - a0) * R;
    const numDashes = Math.max(1, Math.round(arcLen / 9));
    for (let k = 0; k < numDashes; k++) {
        const u0 = (k + 0.22) / numDashes;
        const u1 = (k + 0.72) / numDashes;
        const pts = [];
        const segs = 6;
        for (let j = 0; j <= segs; j++) {
            const u = u0 + (u1 - u0) * (j / segs);
            const th = a0 + (a1 - a0) * u;
            pts.push([xc + R * Math.sin(th), 0.15, zc + R * Math.cos(th)]);
        }
        K.rod(pts, 0.09, C.white);
    }
}

function loiDi(K, at, w, y) {
    const n = at.length * 7, c = new THREE.CatmullRomCurve3(at.map(([x, z]) => new THREE.Vector3(x, y, z))), p = [], ix = [], e = [[], []];
    for (let i = 0; i <= n; i++) { const o = c.getPoint(i / n), t = c.getTangent(i / n); [-1, 1].forEach((s, k) => { const q = [o.x - t.z * s * w / 2, y, o.z + t.x * s * w / 2]; p.push(...q); e[k].push(q); }); if (i) { const a = i * 2; ix.push(a - 2, a - 1, a, a - 1, a + 1, a); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.setIndex(ix); g.computeVertexNormals(); K.add(g.toNonIndexed(), LM(C.concreteL, { side: THREE.DoubleSide }), { edge: false }); e.forEach(q => K.fine(q));
}
