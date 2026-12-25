function harvestPlot(K) {
    const { cx, cz, h, r, out, xi, xo, xw } = CUT, RD = rng(97), R = r + out, U = cx - h - GAT.lag, P = Math.PI, zb = 57;
    for (const s of [-1, 1]) {
        const z = cz + s * r; K.add(G.box, LM(C.soilD), { p: [cx, 0.27, z], s: [2 * h + 5, 0.2, 1.9], edge: 'fine' });
        for (const w of [-1.55, 1.55]) for (let x = cx - h - 6; x < cx + h + 8; x += 0.7) K.fine([[x, 0.19, z + w - 0.38], [x, 0.19, z + w + 0.38]]);
    }

    const xs = -296 + VAO, za = cz + r + ROW.gap; K.add(G.box, LM(C.soilD), { p: [(xw + 7 + xs) / 2, 0.24, za], s: [xs - xw - 4, 0.2, 2.6], edge: 'fine' });
    for (const [z, y] of [[cz - r, 0.2], [cz + r, 0.2], [za, 0.32]]) for (let x = xw + 7; x < (y > 0.3 ? xs + 1 : xi - 6); x += 1.9) if (y > 0.3 || Math.abs(x - cx) > h + 1) K.add(STUB_TUFT, LM(RD() > 0.4 ? C.stubble : C.caneStalkD), { p: [x + (RD() - 0.5) * 0.7, y, z + (RD() - 0.5) * 0.9], r: [0, RD() * 6.28, 0], s: [0.95, 0.6 + RD() * 0.3, 0.95], edge: 'fine', ang: 60 });

    const vet = (a, b) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = (b[1] - a[1]) / L, nz = -(b[0] - a[0]) / L; for (const o of [-1.42, 1.42]) K.add(G.box, LM(C.soilD), { p: [(a[0] + b[0]) / 2 + nx * o, 0.185, (a[1] + b[1]) / 2 + nz * o], r: [0, -Math.atan2(b[1] - a[1], b[0] - a[0]), 0], s: [L, 0.03, 0.8], edge: false }); };
    const cua = (x, z, q, a, b) => { for (const o of [-1.8, -1.42, -1.04, 1.04, 1.42, 1.8]) { const p = []; for (let i = 0; i <= 28; i++) { const t = a + (b - a) * i / 28; p.push([x + Math.cos(t) * (q + o), 0.2, z + Math.sin(t) * (q + o)]); } K.fine(p); } };
    vet([U, cz - R], [xo - 9, cz - R]); vet([xw + 9, cz + R], [xi - 8, cz + R]); vet([xi, cz + R + 8], [xi, zb]); vet([xo, cz - R + 9], [xo, zb]); vet([xw, cz + R + 9], [xw, 45]);
    cua(U, cz, R, P / 2, 1.5 * P); cua(xo - 9, cz - R + 9, 9, -P / 2, 0); cua(xi - 8, cz + R + 8, 8, -P / 2, 0); cua(xw + 9, cz + R + 9, 9, P, 1.5 * P);
    for (let i = 0; i < 3600; i++) {
        const x = xw + 6 + RD() * (xo + 3 - xw - 6), z = cz - R + 1 + RD() * (2 * R + (x > xi - 22 ? 20 : 12) - 2), ridge = Math.abs(x - cx) < h + 2 && Math.abs(Math.abs(z - cz) - r) < 0.95, s = 0.6 + RD() * 1.4;
        K.add(LEAF_TUFT, LM([C.bagasse, C.stubble, C.bagasseD, C.caneStalk][i & 3], { side: THREE.DoubleSide }), { p: [x, ridge ? 0.38 : 0.2, z], r: [0, RD() * 6.28, 0], s: [s, 0.5, 0.42], edge: false });
    }
}

function makeCutRows(parent) {
    const { cx, cz, h, r } = CUT, N = Math.round(2 * h / 2.09), R = rng(53), at = [], n = N * 2, LAP = GAT.lap;
    for (const side of [1, -1]) for (let i = 0; i < N; i++) { const u = (i + 0.5 + (R() - 0.5) * 0.4) / N * 2 * h; at.push({ x: cx + side * (u - h), z: cz - side * r + (R() - 0.5) * 0.9, dir: side, s: side > 0 ? u : 2 * h + Math.PI * r + u, k: 0.9 + R() * 0.26, ry: R() * 6.28 }); }
    const mk = (g, m) => { const o = new THREE.InstancedMesh(g, m, n); o.castShadow = o.receiveShadow = true; o.frustumCulled = false; parent.add(o); return o; };
    const stub = mk(STUB_TUFT, LM(C.stubble)), set = [mk(CANE.gsX, CANE_MAT.gs()), mk(CANE.glX, CANE_MAT.gl())]; caneLod.push([set[0], CANE.gs, CANE.gsF, CANE.gsX], [set[1], CANE.gl, CANE.glF, CANE.glX]);
    const M = new THREE.Matrix4(), P = new THREE.Vector3(), Q = new THREE.Quaternion(), Q2 = new THREE.Quaternion(), Zv = new THREE.Vector3(0, 0, 1), Yv = new THREE.Vector3(0, 1, 0), S = new THREE.Vector3(), CUTX = 2.7 * HV;
    return head => {
        for (let i = 0; i < n; i++) {
            const a = at[i]; let p = (head + CUTX - a.s) % LAP; if (p < 0) p += LAP; const near = LAP - p; let k = a.k, ky = 1, lean = 0, dx = 0, y = 0, cut = 0;
            if (near < 4.2) lean = 0.95 * Math.pow(1 - near / 4.2, 1.4);
            else if (p < 3.6) { lean = 0.95 + 0.25 * p / 3.6; dx = p * 0.35; k *= 1 - p / 3.6; y = p * 0.35; cut = 1; }
            else { const g = Math.min(1, Math.max(0, (p - 14) / (LAP - 14 - 22))); k *= g; ky = 0.35 + 0.65 * g; cut = 1 - g; }
            Q.setFromAxisAngle(Zv, -a.dir * lean).multiply(Q2.setFromAxisAngle(Yv, a.ry)); M.compose(P.set(a.x + a.dir * dx, y, a.z), Q, S.set(k, Math.max(0.0001, k * ky), k)); for (const o of set) o.setMatrixAt(i, M);
            stub.setMatrixAt(i, M.compose(P.set(a.x, 0.34, a.z), Q2, S.set(0.9, 0.75 * cut, 0.9)));
        }
        for (const o of [stub, ...set]) o.instanceMatrix.needsUpdate = true;
    };
}

{
    const K = new Kit();

    const x0 = gxVao(-21) + 3, x1 = gxVao(-9) - 3, xs = -296 + VAO, segs = z => z > CUT.cz + CUT.r + ROW.gap + 1 ? [[x0, CUT.xw - 7], [CUT.xw + 7, xs]] : z > CUT.cz - CUT.r - 1 ? [[x0, CUT.xw - 5]] : [[x0, x1]];
    caneField(K, x0, x1, ROW.z0, gz(1) - 3, ROW.gap, 6.2545, 7, segs, [gxVao(-18.5), gxVao(-16), CUT.xw, gxVao(-11)], xs, CUT.xw);
    harvestPlot(K);
    canePile(K, -286 + VAO, 36, 13, 9, 1.9);
    canePile(K, -286 + VAO, 48, 13, 9, 1.9);

    road(K, gxVao(-21), arcXc, roadZh, roadW);
    K.add(G.box, LM(C.soilD), { p: [(xs + 3 + gxVao(-9)) / 2, 0.05, gz(1) + 6.2], s: [gxVao(-9) - xs - 3, 0.1, 12.4] });

    curvedRoad(K, arcXc, arcZc, arcR, roadW, 0, Math.PI / 2, 28);

    K.add(G.cyl, LM(C.road), { p: [LOOP.x, 0.069, roadZh], s: [LOOP.r, 0.138, LOOP.r], edge: false }); K.fine(ring(LOOP.x, 0.15, roadZh, LOOP.r - 0.5, 48)); K.add(G.cyl, LM(C.leafD), { p: [LOOP.x, 0.16, roadZh], s: [3.6, 0.3, 3.6] }); tree(K, LOOP.x, roadZh, 0.6);
    { const n = 40, p = []; for (let i = 0; i <= n; i++) { const a = 0.44 + (6.28319 - 0.88) * i / n; p.push([LOOP.x + Math.cos(a) * LOOP.r, 0.15, roadZh + Math.sin(a) * LOOP.r]); } K.line(p); }

    for (const [tx, tz, ts] of [...[-21, -19.5, -18, -16.5, -15].map(k => [gxVao(k) + 8, gz(-5) - 6, 1]), ...[-20.5, -18.5, -16.5, -14.5, -12.5, -10.5, -8.5, -6.5, -4.5].map(k => [gxVao(k), roadZh + roadW / 2 + 5, 0.95]), [-704 + VAO, 76, 0.95]]) tree(K, tx, tz, ts);
    K.flush(gStage[0]);
}
{
    const hv = makeHarvester(), rows = makeCutRows(gStage[0]), feed = t => { const u = (t % GAT.H + GAT.H) % GAT.H; return u < GAT.c1 || u > GAT.H - GAT.c0; }; hv.userData.live = true; gStage[0].add(hv);
    doan.gat = t => { const s = gatS(t), [x, z, a] = gatPose(s, CUT.r);
        const n = Math.sin(s * 0.83) * 0.6 + Math.sin(s * 1.97 + 1) * 0.4; hv.position.set(x, 0.2 + 0.022 * n + Math.sin(t * 71) * 0.006, z); hv.rotation.set(0.0075 * Math.sin(s * 0.61 + 2) + Math.sin(t * 83) * 0.0009, a, 0.006 * Math.sin(s * 1.13) + Math.sin(t * 67) * 0.0007, 'YXZ'); hv.userData.run(s, t, feed); rows(s % GAT.lap); };
    doan.gat(0); doan.hv = hv;

    const fieldTractor = makeTractor(C.cRed);
    fieldTractor.position.set(-450 + VAO, 0.2, gz(-5) - 8); fieldTractor.rotation.y = Math.PI;
    gStage[0].add(fieldTractor);
}
