const HV = 1.75, BELT_PTS = [[-0.1, 0.5], [0.14, 0.53], [0.4, 0.72], [0.8, 1.08], [3.05, 3.17], [3.45, 3.5], [3.9, 3.7], [5.0, 3.96]];
const beltAt = (() => {
    const seg = []; let L = 0; for (let i = 0; i < BELT_PTS.length - 1; i++) { const a = BELT_PTS[i], b = BELT_PTS[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]); seg.push([L, l, a, b]); L += l; }
    const f = s => { let k = seg.length - 1; while (k > 0 && s < seg[k][0]) k--; const [s0, l, a, b] = seg[k], u = Math.max(0, Math.min(1, (s - s0) / l)); return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, Math.atan2(b[1] - a[1], b[0] - a[0])]; };
    f.L = L; return f;
})();
function makeHarvester() {
    const harvester = new THREE.Group(), body = new THREE.Group(); harvester.name = 'Tracked cane harvester'; body.scale.setScalar(HV); harvester.add(body);
    const Y = C.cYel, D = C.dark, S = C.steelD, turning = [];
    const spinner = (p, r, ax, w, fn) => { const o = new THREE.Group(), g = grp(fn); o.position.set(...p); if (r) o.rotation.set(...r); o.add(g); body.add(o); turning.push([g, ax, w]); };
    body.add(grp(K => {
        for (const s of [-1, 1]) {

            bx(K, S, -0.35, 0.34, s * 0.88, 2.5, 0.2, 0.18); bx(K, S, -0.35, 0.5, s * 0.88, 1.9, 0.08, 0.26);
            for (let i = 0; i < 7; i++) { K.add(G.cyl12, LM(S), { p: [-1.42 + i * 0.355, 0.15, s * 0.88], r: [Math.PI / 2, 0, 0], s: [0.115, 0.26, 0.115], edge: 'fine' }); K.add(G.cyl8, LM(C.silver), { p: [-1.42 + i * 0.355, 0.15, s * 1.02], r: [Math.PI / 2, 0, 0], s: [0.045, 0.05, 0.045], edge: false, lod: true }); }
            for (const x of [-1.78, 1.08]) { K.add(G.cyl12, LM(C.steel), { p: [x, 0.35, s * 0.88], r: [Math.PI / 2, 0, 0], s: [0.27, 0.16, 0.27], edge: 'fine' }); K.add(G.cyl12, LM(S), { p: [x, 0.35, s * 0.88], r: [Math.PI / 2, 0, 0], s: [0.12, 0.34, 0.12], edge: 'fine' }); for (let i = 0; i < 8; i++) { const a = i * 0.785; K.add(G.cyl8, LM(D), { p: [x + Math.cos(a) * 0.19, 0.35 + Math.sin(a) * 0.19, s * 0.97], r: [Math.PI / 2, 0, 0], s: [0.02, 0.04, 0.02], edge: false, lod: true }); } }
            for (const x of [-1.3, -0.35, 0.7]) bx(K, S, x, 0.72, s * 0.68, 0.24, 0.44, 0.18);

            profilePart(K, [[2.5, 0.12], [2.75, 0.45], [2.4, 0.78], [-1.7, 2.05], [-1.7, 1.3], [1.9, 0.12]], 0.03, S, [0, 0, s * 0.5]);
            for (let i = 0; i < 9; i++) { const x = 2.05 - i * 0.4, y = 0.38 + i * 0.137 + (i % 2 ? 0.17 : -0.17); K.add(G.cyl12, LM(C.steel), { p: [x, y, s * 0.56], r: [Math.PI / 2, 0, 0], s: [0.075, 0.12, 0.075], edge: 'fine' }); K.add(G.cyl8, LM(C.silver), { p: [x, y, s * 0.63], r: [Math.PI / 2, 0, 0], s: [0.04, 0.05, 0.04], edge: false }); K.fine([[x, y, s * 0.65], [x - 0.2, y + 0.2, s * 0.68], [x - 0.3, y + 0.42, s * 0.62]]); }

            profilePart(K, [[4.98, 0.03], [4.72, 0.26], [4.36, 0.5], [3.42, 1.3], [3.02, 1.46], [2.9, 1.3], [2.88, 0.34], [3.1, 0.12], [4.5, 0]], 0.03, Y, [0, 0, s * 0.86]);
            bx(K, C.silver, 3.95, 0.02, s * 0.76, 1.8, 0.04, 0.26); K.add(G.box, LM(C.silver), { p: [4.86, 0.1, s * 0.76], r: [0, 0, -0.75], s: [0.32, 0.06, 0.16], edge: 'fine' });
            bx(K, S, 2.96, 1.05, s * 0.74, 0.14, 0.95, 0.24); rod(K, [2.75, 1.62, s * 0.72], [3.32, 0.98, s * 0.76], 0.045, C.silver); rod(K, [3.88, 1.4, s * 0.66], [2.75, 1.78, s * 0.66], 0.045, S);
            for (const p of [[3.1, 0.3], [3.1, 0.6], [3.1, 0.95], [3.4, 1.15], [3.8, 0.82], [4.2, 0.48]]) K.add(G.cyl8, LM(C.silver), { p: [p[0], p[1], s * 0.885], r: [Math.PI / 2, 0, 0], s: [0.025, 0.03, 0.025], edge: false, lod: true });

            profilePart(K, [[2.92, 0.95], [2.92, 1.98], [2.2, 2.08], [1.05, 2.08], [1.05, 1.2], [1.5, 0.82], [2.35, 0.5], [2.7, 0.5]], 0.04, Y, [0, 0, s * 0.62]);
            bx(K, Y, 1.98, 1.42, s * 0.65, 0.72, 0.5, 0.03); bx(K, D, 1.72, 1.42, s * 0.67, 0.03, 0.12, 0.03, { edge: false });
            bx(K, S, 1.75, 2.1, s * 0.94, 1.7, 0.04, 0.42); for (let i = 0; i < 9; i++) K.fine([[1.0 + i * 0.19, 2.125, s * 0.74], [1.0 + i * 0.19, 2.125, s * 1.14]]);

            for (let i = 0; i < 10; i++) K.fine([[0.1, 2.32 + i * 0.07, s * 0.69], [0.78, 2.32 + i * 0.07, s * 0.69]]);
            for (const x of [-0.98, -0.02, 0.88]) K.fine([[x, 2.16, s * 0.685], [x, 3.16, s * 0.685]]); bx(K, D, -0.55, 2.98, s * 0.685, 0.5, 0.08, 0.01, { edge: false });
            bx(K, S, -0.1, 1.72, s * 0.76, 1.9, 0.48, 0.24); for (const x of [-0.8, 0.6]) bx(K, C.silver, x, 1.72, s * 0.885, 0.06, 0.5, 0.012, { edge: false });
            for (let i = 0; i < 4; i++) K.fine([[2.3, 1.76 + i * 0.05, s * 0.66], [1.3, 1.56 + i * 0.05, s * 0.68], [0.9, 1.42 + i * 0.04, s * 0.68]]);

            profilePart(K, [[-1.7, 1.35], [-1.7, 2.42], [-3.06, 2.42], [-3.06, 1.85], [-2.7, 1.3]], 0.03, Y, [0, 0, s * 0.56]);

            const arm = [[2.75, 2.0, s * 0.5], [3.05, 2.45, s * 0.48], [3.4, 2.75, s * 0.46], [4.0, 2.96, s * 0.41], [4.6, 2.99, s * 0.36], [5.35, 2.8, s * 0.3]]; for (let i = 0; i < 5; i++) { tube(K, arm[i], arm[i + 1], 0.045, Y, { edge: 'fine', ang: 50 }); K.fine([[arm[i][0], arm[i][1] + 0.07, arm[i][2]], [arm[i + 1][0], arm[i + 1][1] + 0.07, arm[i + 1][2]]]); const q = p => [p[0], p[1] - 0.2, p[2]]; tube(K, q(arm[i]), q(arm[i + 1]), 0.026, S); }
            bx(K, Y, 5.9, 2.76, s * 0.42, 0.34, 0.09, 0.6); K.add(G.cyl12, LM(D), { p: [5.95, 2.88, s * 0.5], s: [0.08, 0.17, 0.08], edge: 'fine' });
            for (const z of [0.3, 0.5]) { bx(K, D, 2.94, 3.74, s * z, 0.05, 0.12, 0.17); bx(K, C.sugar, 2.97, 3.74, s * z, 0.03, 0.09, 0.13, { edge: false }); }
            rod(K, [2.78, 3.5, s * 0.62], [3.02, 3.5, s * 0.96], 0.014, D); bx(K, D, 3.02, 3.26, s * 0.99, 0.05, 0.38, 0.2);
        }
        for (const y of [2.62, 3.02]) tube(K, [0.95, y, -1.13], [2.5, y, -1.13], 0.02, D); for (const x of [0.95, 1.7, 2.5]) tube(K, [x, 2.1, -1.13], [x, 3.02, -1.13], 0.02, D);
        for (const x of [0.62, 0.92]) tube(K, [x, 0.62, -1.2], [x, 2.12, -1.12], 0.022, D); for (let i = 0; i < 5; i++) bx(K, D, 0.77, 0.7 + i * 0.32, -1.19, 0.3, 0.03, 0.1, { edge: false });
        bx(K, Y, 2.0, 2.09, 0, 1.9, 0.06, 1.26); bx(K, S, 2.86, 1.86, 0, 0.14, 0.18, 1.32); for (let i = 0; i < 7; i++) K.add(G.box, LM(D), { p: [2.935, 1.86, -0.54 + i * 0.18], r: [0.6, 0, 0], s: [0.012, 0.17, 0.07], edge: false });
        K.add(G.cyl12, LM(C.cRed), { p: [3.88, 1.4, 0], r: [Math.PI / 2, 0, 0], s: [0.13, 1.24, 0.13], edge: 'fine' }); K.add(G.cyl12, LM(C.cRed), { p: [3.3, 0.88, 0], r: [Math.PI / 2, 0, 0], s: [0.12, 1.24, 0.12], edge: 'fine' });
        for (const [x, y, r] of [[3.88, 1.4, 0.18], [3.3, 0.88, 0.17]]) for (let i = 0; i < 6; i++) { const a = i * 1.047; K.add(G.box, LM(C.silver), { p: [x + Math.cos(a) * r * 0.86, y + Math.sin(a) * r * 0.86, 0], r: [0, 0, a], s: [r * 0.4, 0.015, 1.18], edge: 'fine' }); }

        K.add(G.box, LM(Y), { p: [2.47, 0.81, 0], r: [0, 0, -0.2], s: [0.36, 0.2, 1.0] }); for (const s of [-1, 1]) K.add(G.cyl12, LM(D), { p: [2.6, 0.5, s * 0.315], s: [0.09, 0.5, 0.09], edge: false });

        const w = 0.62; bx(K, Y, 1.95, 2.24, 0, 1.56, 0.24, 1.26, { edge: undefined }); profilePart(K, [[1.24, 2.36], [2.72, 2.36], [2.86, 3.62], [1.28, 3.62]], 1.16, C.glass);
        for (const s of [-1, 1]) { tube(K, [2.72, 2.3, s * w], [2.86, 3.66, s * w], 0.035, D); tube(K, [1.23, 2.3, s * w], [1.27, 3.66, s * w], 0.045, D); tube(K, [1.85, 2.3, s * w], [1.89, 3.66, s * w], 0.028, D); K.fine([[1.95, 2.7, s * 0.585], [2.2, 3.2, s * 0.585]]); }
        bx(K, C.offwhite, 2.0, 3.74, 0, 1.9, 0.17, 1.4, { edge: undefined }); bx(K, C.offwhite, 1.72, 3.86, 0, 1.0, 0.12, 0.9); K.add(G.cyl12, LM(C.cYel), { p: [1.32, 3.98, -0.5], s: [0.06, 0.16, 0.06], edge: 'fine' }); K.fine([[1.2, 3.8, 0.5], [1.05, 4.9, 0.5]]);
        bx(K, D, 1.6, 2.75, 0, 0.42, 0.8, 0.46, { edge: false }); K.fine([[2.84, 2.5, -0.2], [2.9, 3.1, 0.1]]);

        bx(K, S, -0.1, 2.05, 0, 2.3, 0.1, 1.5); bx(K, Y, -0.05, 2.66, 0, 1.95, 1.12, 1.34, { edge: undefined }); bx(K, Y, -0.05, 3.27, 0, 1.7, 0.1, 1.05);
        K.add(G.cyl12, LM(D), { p: [-1.05, 2.68, 0], r: [0, 0, Math.PI / 2], s: [0.47, 0.07, 0.47] }); for (let i = 0; i < 6; i++) { const a = i * 0.524; K.fine([[-1.095, 2.68 + Math.cos(a) * 0.43, Math.sin(a) * 0.43], [-1.095, 2.68 - Math.cos(a) * 0.43, -Math.sin(a) * 0.43]]); }
        K.add(G.cyl12, LM(S), { p: [0.62, 3.5, 0.42], s: [0.085, 0.56, 0.085], edge: 'fine' }); K.add(G.cyl12, LM(C.silver), { p: [0.62, 3.95, 0.42], s: [0.05, 0.36, 0.05], edge: 'fine' }); K.add(G.cyl12, LM(S), { p: [0.6, 3.4, -0.4], s: [0.07, 0.25, 0.07], edge: false }); K.add(G.cyl12, LM(D), { p: [0.6, 3.62, -0.4], s: [0.17, 0.2, 0.17], edge: 'fine' }); K.add(G.dome, LM(D), { p: [0.6, 3.72, -0.4], s: [0.17, 0.08, 0.17], edge: false });

        K.add(G.box, LM(Y), { p: [-1.45, 1.6, -0.66], r: [0, 0, -0.35], s: [0.46, 0.78, 0.2] }); K.add(G.cyl12, LM(S), { p: [-1.45, 1.6, 0.72], r: [Math.PI / 2, 0, 0], s: [0.27, 0.08, 0.27], edge: 'fine' }); for (const k of [-0.18, 0.18]) K.add(G.cyl12, LM(D), { p: [-1.45 + k * 0.34, 1.6 + k, -0.83], r: [Math.PI / 2, 0, 0], s: [0.09, 0.16, 0.09], edge: 'fine' });

        K.add(new THREE.CylinderGeometry(0.79, 0.62, 0.24, 36), LM(Y), { p: [-2.42, 2.52, 0] }); K.add(G.cyl, LM(D), { p: [-2.42, 2.78, 0], s: [0.79, 0.28, 0.79], edge: 'fine' }); K.add(G.cyl, LM(S), { p: [-2.42, 2.88, 0], s: [0.86, 0.08, 0.86] });
        const nx = 14, na = 28, p = [], ix = [], yaw = -0.25, cy = Math.cos(yaw), sy = Math.sin(yaw), rings = [];
        for (let i = 0; i <= nx; i++) { const t = i / nx, a = t * 1.98, R = 0.8, r = 0.79 - 0.17 * t * t * (3 - 2 * t), k = 1 - 0.22 * t, ring = []; for (let j = 0; j <= na; j++) { const b = j / na * 6.28318, u = Math.cos(b) * r * k, q = Math.sin(b) * r, X = -(R - R * Math.cos(a)) + u * Math.cos(a), Yy = 0.08 + R * Math.sin(a) * 0.95 + u * Math.sin(a) * 0.95, v = [-2.42 + cy * X + sy * q, 2.92 + (i ? Yy : 0), -sy * X + cy * q]; p.push(...v); ring.push(v); } if (i % 4 === 2 || i === nx) rings.push(ring); }
        for (let i = 0; i < nx; i++) for (let j = 0; j < na; j++) { const a = i * (na + 1) + j; ix.push(a, a + na + 1, a + 1, a + 1, a + na + 1, a + na + 2); }
        const hood = new THREE.BufferGeometry(); hood.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); hood.setIndex(ix); hood.computeVertexNormals(); K.add(hood, LM(D, { side: THREE.DoubleSide }), { edge: false }); K.line(rings[rings.length - 1]); for (const r of rings.slice(0, -1)) K.fine(r);
    }));

    for (const s of [-1, 1]) for (const [a, b, r, w] of [[[4.62, 0.24, s * 0.72], [3.22, 1.86, s * 0.68], 0.085, 1], [[4.3, 0.2, s * 0.98], [3.0, 1.62, s * 1.0], 0.075, -1]]) {
        const A = new THREE.Vector3(...a), d = new THREE.Vector3(...b).sub(A), L = d.length(), o = new THREE.Group(); o.position.copy(A); o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); body.add(o);
        const g = grp(K => { K.add(new THREE.CylinderGeometry(r, r * 0.55, L, 14).translate(0, L / 2, 0), LM(C.cRed), { edge: false }); const pts = [], inn = []; for (let i = 0; i <= 90; i++) { const t = i / 90, an = t * 5.5 * 6.283, R = r * (0.55 + 0.45 * t); pts.push([Math.cos(an) * (R + 0.05), t * L, Math.sin(an) * (R + 0.05)]); inn.push([Math.cos(an) * R, t * L, Math.sin(an) * R]); } const q = [], ii = []; for (let i = 0; i <= 90; i++) { q.push(...inn[i], ...pts[i]); if (i < 90) ii.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); } const f = new THREE.BufferGeometry(); f.setAttribute('position', new THREE.Float32BufferAttribute(q, 3)); f.setIndex(ii); f.computeVertexNormals(); K.add(f, LM(C.silver, { side: THREE.DoubleSide }), { edge: false }); K.line(pts); K.add(G.cyl12, LM(D), { p: [0, L + 0.06, 0], s: [0.075, 0.12, 0.075], edge: 'fine' }); });
        o.add(g); turning.push([g, 'y', s * w * 7]);
    }
    for (const s of [-1, 1]) {
        spinner([2.62, 0.13, s * 0.315], [0, 0, -0.2], 'y', s * 19, K => { K.add(G.cyl12, LM(C.silver), { s: [0.305, 0.03, 0.305] }); K.add(G.cyl12, LM(S), { p: [0, 0.04, 0], s: [0.18, 0.05, 0.18], edge: 'fine' }); for (let i = 0; i < 5; i++) { const a = i * 1.2566; K.add(G.box, LM(C.steel), { p: [Math.cos(a) * 0.34, 0, Math.sin(a) * 0.34], r: [0, -a, 0], s: [0.19, 0.014, 0.09], edge: 'fine' }); } });
        spinner([5.95, 2.24, s * 0.5], null, 'y', s * 7, K => { K.add(G.cyl12, LM(C.cRed), { p: [0, 0.25, 0], s: [0.075, 0.46, 0.075], edge: 'fine' }); for (const y of [0.1, 0.27, 0.43]) for (let i = 0; i < 5; i++) { const a = i * 1.2566 + y; K.add(G.box, LM(C.cRed), { p: [Math.cos(a) * 0.17, y, Math.sin(a) * 0.17], r: [0, -a, 0], s: [0.24, 0.03, 0.015], edge: 'fine' }); } });
    }
    spinner([5.95, 2.24, 0], null, 'y', 21, K => { K.add(G.cyl12, LM(S), { p: [0, 0.25, 0], s: [0.08, 0.5, 0.08], edge: 'fine' }); K.add(G.cyl12, LM(C.silver), { s: [0.27, 0.02, 0.27] }); for (let i = 0; i < 8; i++) { const a = i * 0.785; K.add(G.box, LM(C.steel), { p: [Math.cos(a) * 0.29, 0, Math.sin(a) * 0.29], r: [0, -a, 0], s: [0.13, 0.012, 0.05], edge: false }); } });

    const ele = new THREE.Group(); ele.position.set(-3.0, 0, 0); ele.rotation.y = 2.0944; body.add(ele);
    ele.add(grp(K => {
        const n = BELT_PTS.length, off = (p, a, o) => [p[0] - Math.sin(a) * o, p[1] + Math.cos(a) * o];
        for (const s of [-1, 1]) {
            const up = [], dn = []; for (let i = 1; i < n; i++) { const a = Math.atan2(BELT_PTS[i][1] - BELT_PTS[i - 1][1], BELT_PTS[i][0] - BELT_PTS[i - 1][0]); up.push(off(BELT_PTS[i], a, 0.28)); dn.push(off(BELT_PTS[i], a, -0.06)); } profilePart(K, [...up, ...dn.reverse()], 0.02, Y, [0, 0, s * 0.43]); dn.reverse();
            for (let i = 0; i < up.length - 1; i++) tube(K, [...up[i], s * 0.45], [...up[i + 1], s * 0.45], 0.022, D);
            const low = t => { const q = beltAt(beltAt.L * t); return [...off(q, q[2], -0.4), s * 0.45]; }, mid = t => { const q = beltAt(beltAt.L * t); return [...off(q, q[2], -0.06), s * 0.45]; };
            for (let i = 1; i < 12; i++) { const a = i / 12.4, b = (i + 1) / 12.4; tube(K, low(a), low(b), 0.024, Y, { edge: 'fine', ang: 50 }); tube(K, mid(a), low(a), 0.018, Y); if (i < 11) tube(K, mid(b), low(a), 0.014, S); }
            rod(K, [0.05, 1.62, s * 0.34], [1.3, 1.42, s * 0.42], 0.05, C.silver); K.add(G.cyl12, LM(D), { p: [5.02, 3.82, s * 0.52], r: [Math.PI / 2, 0, 0], s: [0.09, 0.16, 0.09], edge: 'fine' });
            for (let i = 0; i < 4; i++) K.add(G.box, LM(D), { p: [4.25 + i * 0.17, 3.93 + i * 0.041, s * 0.442], r: [0, 0, 0.9], s: [0.06, 0.13, 0.006], edge: false });
        }
        for (let i = 0; i < 14; i++) { const a = beltAt(beltAt.L * i / 14), b = beltAt(beltAt.L * (i + 1) / 14); K.add(G.box, LM(C.steel), { p: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 0.03, 0], r: [0, 0, Math.atan2(b[1] - a[1], b[0] - a[0])], s: [Math.hypot(b[0] - a[0], b[1] - a[1]) + 0.01, 0.02, 0.84], edge: false }); }
        K.add(new THREE.CylinderGeometry(0.7, 0.42, 0.6, 28, 1, true, Math.PI * 0.72, Math.PI * 1.56), LM(Y, { side: THREE.DoubleSide }), { p: [0.02, 0.78, 0] }); K.add(G.cyl12, LM(S), { p: [0.02, 0.45, 0], s: [0.44, 0.06, 0.44], edge: 'fine' });
        bx(K, S, 0.02, 1.52, 0, 0.2, 0.16, 0.86);
        K.add(new THREE.CylinderGeometry(0.46, 0.38, 0.5, 28), LM(Y), { p: [4.48, 4.34, 0], r: [0, 0, 0.2] }); K.add(G.cyl, LM(D), { p: [4.38, 4.72, 0], r: [0, 0, 0.2], s: [0.45, 0.3, 0.45], edge: 'fine' }); K.add(G.dome, LM(D), { p: [4.35, 4.86, 0], r: [0, 0, 0.2], s: [0.45, 0.42, 0.45], edge: 'fine', ang: 60 }); K.add(G.cyl, LM(D), { p: [4.72, 5.0, 0], r: [0, 0, -1.15], s: [0.32, 0.5, 0.32], edge: 'fine' });
        K.add(G.box, LM(Y), { p: [5.36, 4.12, 0], r: [0, 0, -0.55], s: [0.62, 0.025, 0.9] });
    }));

    const inst = (geo, mat, n, parent) => { const o = new THREE.InstancedMesh(geo, mat, n); o.castShadow = o.receiveShadow = true; o.frustumCulled = false; parent.add(o); return o; };
    const NS = 40, NF = 14, NB = 64, NL = 90, x0 = -1.78, x1 = 1.08, tr = 0.33, TL = 2 * (x1 - x0) + 2 * Math.PI * tr;
    const shoe = inst(mergeAll([new THREE.BoxGeometry(TL / NS * 0.9, 0.03, 0.44), new THREE.BoxGeometry(0.025, 0.04, 0.44).translate(0, -0.03, 0)]), LM(D), NS * 2, body);
    const flight = inst(new THREE.BoxGeometry(0.03, 0.17, 0.78).translate(0, 0.085, 0), LM(C.steel), NF, ele), billet = inst(new THREE.CylinderGeometry(0.024, 0.032, 1.9, 7), LM(C.caneStalk), NB, body), leafB = inst(LEAF_TUFT, LM(C.bagasse, { side: THREE.DoubleSide }), NL, body);
    const cA = new THREE.Color(0xffffff), R = rng(77), rb = [], rl = []; for (let i = 0; i < NB; i++) { rb.push([R(), R(), R(), R()]); billet.setColorAt(i, cA.setHSL(0.13 + R() * 0.06, 0.35 + R() * 0.25, 0.62 + R() * 0.3)); } for (let i = 0; i < NL; i++) { rl.push([R(), R(), R(), R()]); leafB.setColorAt(i, cA.setHSL(0.11 + R() * 0.08, 0.3, 0.7 + R() * 0.25)); }
    const M = new THREE.Matrix4(), P = new THREE.Vector3(), Q = new THREE.Quaternion(), E = new THREE.Euler(), U = new THREE.Vector3(1, 1, 1), zero = new THREE.Matrix4().makeScale(0, 0, 0), ey = 2.0944, ec = Math.cos(ey), es = Math.sin(ey);

    harvester.userData.run = (odo, t, feed) => {
        for (const [g, ax, w] of turning) g.rotation[ax] = (t * w) % 6.28318;
        for (let k = 0; k < 2; k++) for (let i = 0; i < NS; i++) {
            let s = (((i * TL / NS - odo / HV) % TL) + TL) % TL, x, y, a; const L = x1 - x0, H = Math.PI * tr;
            if (s < L) { x = x0 + s; y = 0.02; a = 0; } else if ((s -= L) < H) { a = s / tr; x = x1 + Math.sin(a) * tr; y = 0.35 - Math.cos(a) * tr; } else if ((s -= H) < L) { x = x1 - s; y = 0.68; a = Math.PI; } else { a = Math.PI + (s - L) / tr; x = x0 + Math.sin(a) * tr; y = 0.35 - Math.cos(a) * tr; }
            shoe.setMatrixAt(k * NS + i, M.compose(P.set(x, y, (k ? 1 : -1) * 0.88), Q.setFromEuler(E.set(0, 0, a)), U));
        }
        const v = 2.6, gap = beltAt.L / NF; for (let i = 0; i < NF; i++) { const q = beltAt((t * v + i * gap) % beltAt.L); flight.setMatrixAt(i, M.compose(P.set(q[0], q[1], 0), Q.setFromEuler(E.set(0, 0, q[2])), U)); }
        const T1 = 0.45, T2 = beltAt.L / v, T3 = 0.62, T = T1 + T2 + T3;
        for (let i = 0; i < NB; i++) {
            const r = rb[i], ph = t / T + i / NB, age = (ph - Math.floor(ph)) * T; if (!feed(t - age)) { billet.setMatrixAt(i, zero); continue; }
            let ex, y, z = (r[1] - 0.5) * 0.6;
            if (age < T1) { const u = age / T1; P.set(-1.65 - 1.35 * u, 1.7 + 0.5 * u - 1.5 * u * u + r[2] * 0.12, z * 0.6); Q.setFromEuler(E.set(0, ey * u * u, 1.5708 - 0.5 * u));  }
            else {
                if (age < T1 + T2) { const q = beltAt((age - T1) * v); ex = q[0]; y = q[1] + 0.05 + r[2] * 0.12; } else { const f = age - T1 - T2; ex = 5.0 + 0.45 * (1 - Math.exp(-f * 4)) + r[3] * 0.1; y = 3.98 + r[2] * 0.1 - 4.9 * f * f; z *= 1 + f; }
                P.set(-3 + ec * ex + es * z, y, -es * ex + ec * z); const w = Math.max(0, (age - T1 - T2) / T3), sl = age < T1 + T2 ? beltAt((age - T1) * v)[2] : 0.2 * (1 - w); Q.setFromEuler(E.set(0, ey + (Math.PI - ey) * w + (r[3] - 0.5) * 0.24, sl - 1.5708, 'YXZ'));
            }
            billet.setMatrixAt(i, M.compose(P, Q, U));
        }
        for (let i = 0; i < NL; i++) {
            const r = rl[i], per = 1.5 + r[0] * 0.5, ph = t / per + r[1], age = (ph - Math.floor(ph)) * per; if (!feed(t - age - 0.5)) { leafB.setMatrixAt(i, zero); continue; }
            const e = (1 - Math.exp(-1.7 * age)) / 1.7; P.set(-3.5 - (4.4 + 2 * r[2]) * e, Math.max(0.12, 3.65 + (r[3] - 0.5) * 0.7 + (0.4 - r[2]) * e - 1.9 * (age - e)), (r[1] * 7.3 % 1 - 0.7) * (0.9 + 2.4 * e));
            const k = 0.16 + 0.16 * r[2]; leafB.setMatrixAt(i, M.compose(P, Q.setFromEuler(E.set(age * 5 + r[0] * 6, r[3] * 6 + age * 3, age * 4 * r[1])), _s.set(k, k, k * 0.55)));
        }
        for (const o of [shoe, flight, billet, leafB]) o.instanceMatrix.needsUpdate = true;
    };
    harvester.userData.run(0, 0, () => true);
    return harvester;
}
