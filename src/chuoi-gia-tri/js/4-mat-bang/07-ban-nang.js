const bays = [];
function dumpBay(K, idx) {
    const { xh, xc, deck, half, flat, trench, yb } = YARD, zb = YARD.zb[idx], f = YARD.dir[idx], fl = yb - 0.55, xw = xh - deck - 0.2, z0 = zb - f * flat, z1 = zb + f * flat, z2 = zb + f * trench, g = 0.16, xe = 2 * xc - xh, WALL = C.concrete, pit = -1.5;

    quad(K, C.concreteL, [xh, fl, z0], [xe, fl, z0], [xe, fl, z1], [xh, fl, z1]);
    for (const [a, b] of [[xh, xc - 3], [xe, xc + 3]]) { quad(K, C.concreteD, [a, g, z0], [a, g, z1], [b, yb + 0.35, z1], [b, yb + 0.35, z0]); for (let i = 1; i < 9; i++) { const z = z0 + (z1 - z0) * i / 9; K.fine([[a, g + 0.01, z], [b, yb + 0.36, z]]); } }
    quad(K, WALL, [xh, g, z0], [xe, g, z0], [xe, fl, z0], [xh, fl, z0]); quad(K, WALL, [xh, g, z1], [xc - 3.1, g, z1], [xc - 3.1, fl, z1], [xh, fl, z1]); quad(K, WALL, [xc + 3.1, g, z1], [xe, g, z1], [xe, fl, z1], [xc + 3.1, fl, z1]);
    for (const s of [-1, 1]) quad(K, WALL, [xc + s * 3.1, g, z1], [xc + s * 3.1, g, z2], [xc + s * 3.1, fl, z2], [xc + s * 3.1, fl, z1]); quad(K, WALL, [xc - 3.1, g, z2], [xc + 3.1, g, z2], [xc + 3.1, fl, z2], [xc - 3.1, fl, z2]); quad(K, C.concreteL, [xc - 3.1, fl, z1], [xc + 3.1, fl, z1], [xc + 3.1, fl, z2], [xc - 3.1, fl, z2]);

    quad(K, C.concreteL, [xw, pit, zb - half], [xh, pit, zb - half], [xh, pit, zb + half], [xw, pit, zb + half]);
    for (const s of [-1, 1]) quad(K, WALL, [xw, g, zb + s * half], [xh, g, zb + s * half], [xh, pit, zb + s * half], [xw, pit, zb + s * half]); for (const x of [xw, xh]) quad(K, WALL, [x, x === xh ? -0.6 : g, zb - half], [x, x === xh ? -0.6 : g, zb + half], [x, pit, zb + half], [x, pit, zb - half]);
    for (const s of [-1, 1]) { bx(K, C.steelD, xh - 0.35, -0.75, zb + s * 1.7, 1.2, 1.5, 0.35); tube(K, [xh, -0.12, zb + s * 1.45], [xh, -0.12, zb + s * 1.95], 0.26, C.silver); bx(K, C.steelD, xh - 9.6, pit + 0.2, zb + s * 1.35, 1.3, 0.4, 0.9); }

    for (const [x, z, w, d] of [[xe + 0.25, zb, 0.5, 2 * flat], [xc, z0 - f * 0.25, xe - xh + 0.5, 0.5]]) bx(K, C.concreteL, x, 0.34, z, w, 0.42, d, { edge: undefined });
    yellowRail(K, [[xh - 0.4, g, zb + f * (half + 0.5)], [xh - 0.4, g, z1 + f * 0.4], [xc - 3.6, g, z1 + f * 0.4], [xc - 3.6, g, z2]]); yellowRail(K, [[xc + 3.6, g, z2], [xc + 3.6, g, z1 + f * 0.4], [xe + 0.5, g, z1 + f * 0.4], [xe + 0.5, g, zb + f * 3.3]]); yellowRail(K, [[xe + 0.5, g, zb - f * 3.3], [xe + 0.5, g, z0 - f * 0.5], [xh - 0.4, g, z0 - f * 0.5], [xh - 0.4, g, zb - f * (half + 0.5)]]);
    for (const s of [-1, 1]) for (let i = 0; i < 14; i++) bx(K, i % 2 ? C.cRed : C.sugar, xw + 1.4 + i * 1.05, 0.42, zb + s * (half + 0.42), 1.05, 0.5, 0.26, { edge: false });

    chainBelt(K, xc, [yb, z0 + f * 0.3], [yb, z1], 5.7, 41 + idx, 46); chainBelt(K, xc, [yb, z1], [yb + 6.2, z1 + f * 12.2], 5.0, 51 + idx, 38);
    for (const t of [0.62, 0.95]) for (const s of [-1, 1]) { const y = yb + 6.2 * t, z = z1 + f * 12.2 * t; tube(K, [xc + s * 2.75, 0.16, z], [xc + s * 2.75, y, z], 0.15, C.steelD); }
    const ly = yb + 2.55, lz = z1 - f * 1.9; spin(K, 'leveller', [xc, ly, lz], [1, 0, 0], [1.25, 5.6, 1.25], 3.4); for (const s of [-1, 1]) { bx(K, C.steelD, xc + s * 3.5, ly - 0.3, lz, 0.4, 2.6, 0.9, { edge: undefined }); tube(K, [xc + s * 2.7, ly, lz], [xc + s * 3.7, ly, lz], 0.2, C.silver); } bx(K, C.cBlue, xc + 4.4, ly + 0.2, lz, 1.4, 1.0, 1.0, { edge: undefined }); spin(K, 'fan5', [xc + 5.14, ly + 0.2, lz], [1, 0, 0], 0.42, 9);
    const RS = rng(7 + idx); for (let i = 0; i < 26; i++) { const s = i % 2 ? 1 : -1, t = RS(), rz = zb - flat + 1 + RS() * 14, x = s > 0 ? xe - 2 * t : xh + 2 * t, y = g + (yb + 0.35 - g) * t + 0.12; tube(K, [x - 0.3, y, rz], [x + 0.3, y + 0.05, rz + 1.6 + RS() * 1.6], 0.1, STALK_TONE[i % 5], { lod: true }); }
    turned(K, xe + 4.6, zb - f * 7.4, Math.PI, k => controlHut(k, 0, 0)); worker(K, xh - 2.2, g, zb + f * (half + 1.7), -0.5); worker(K, xe + 2.0, g, zb + f * 4.8, 2.9, idx ? C.cBlue : C.cRed);
    for (const e of [-1, 1]) for (const q of [-0.9, 0.7]) khoiChan(K, xw + q, zb + e * (half + 1.5));

    const xd = xe + 0.9, D = deck - 0.6; bx(K, C.steelD, xd + D / 2, 0.28, zb, D, 0.26, 4.7, { edge: undefined }); for (const e of [-1, 1]) for (let i = 0; i < 15; i++) bx(K, i % 2 ? C.cRed : C.sugar, xd + 0.5 + i * D / 15, 0.52, zb + e * 2.28, D / 15, 0.24, 0.14, { edge: false }); for (let i = 0; i < 27; i++) K.fine([[xd + 0.3 + i * 0.57, 0.415, zb - 2.3], [xd + 0.3 + i * 0.57, 0.415, zb + 2.3]]);
    for (const e of [-1, 1]) bx(K, C.concreteL, xd + D + 1.1, 0.24, zb + e * 1.45, 2.4, 0.2, 1.5, { r: [0, 0, -0.1], edge: false });

    K.live.push(parent => {
        const table = grp(k => {
            const RED = 0x9a4030, D = deck;
            k.add(G.box, LM(C.steelD), { p: [-D / 2, 0.06, 0], s: [D, 0.2, 4.7] }); for (let i = 0; i < 28; i++) k.fine([[-0.3 - i * 0.57, 0.165, -2.3], [-0.3 - i * 0.57, 0.165, 2.3]]);
            for (const z of [-1.7, 1.7]) k.add(G.box, LM(RED), { p: [-D / 2, -0.35, z], s: [D, 0.62, 0.32] }); for (let i = 0; i < 9; i++) k.add(G.box, LM(RED), { p: [-0.9 - i * 1.8, -0.24, 0], s: [0.26, 0.4, 4.5] });
            for (const z of [-2.28, 2.28]) for (let i = 0; i < 16; i++) bx(k, i % 2 ? C.cRed : C.sugar, -0.55 - i * 1.0, 0.27, z, 1.0, 0.24, 0.14, { edge: false });
            for (const z of [-1.5, 1.5]) { bx(k, C.cYel, -0.32, 0.5, z, 0.5, 0.9, 0.95, { edge: undefined }); bx(k, C.steelD, -0.32, 0.1, z, 0.8, 0.12, 1.1); }
        }); table.position.set(xh, 0, zb); parent.add(table);
        const ram = [-1, 1].map(s => {
            const o = grp(k => { k.add(G.cyl12, LM(C.cYel), { p: [0, 1.0, 0], s: [0.34, 2.0, 0.34] }); }), stages = [0.27, 0.2, 0.14].map(r => { const m = grp(k => k.add(G.cyl12, LM(C.silver), { p: [0, 0.5, 0], s: [r, 1, r] })); o.add(m); return m; });
            o.position.set(xh - 9.6, pit + 0.3, zb + s * 1.35); parent.add(o); return { o, stages };
        });
        const pool = stalkMesh(); pool.instanceMatrix.setUsage(THREE.DynamicDrawUsage); pool.position.set(xh, 0, zb); pool.visible = false; parent.add(pool);
        const bay = { u: -1, pool, table, xh, zb }; bays[idx] = bay;
        LIVE.push({ on: () => parent.visible, step: () => {
            const u = bay.u, th = u >= 0 ? dumpTilt(u) : 0; table.rotation.z = -th;
            const px = -9.9 * Math.cos(th) - 0.3 * Math.sin(th) + 9.6, py = 9.9 * Math.sin(th) - 0.3 * Math.cos(th) - pit - 0.3, L = Math.hypot(px, py);
            for (const { o, stages } of ram) { o.rotation.z = -Math.atan2(px, py); o.visible = th > 0.02; stages.forEach((m, i) => { m.position.y = 1.95 + (L - 2) * i / 3; m.scale.y = Math.max(0.001, (L - 2) / 3 + 0.05); }); }
            const run = u > DUMP.slide - 0.4 && u < DUMP.end; pool.visible = run && !!tumble(pool.instanceMatrix.array, u, f); if (run) pool.instanceMatrix.needsUpdate = true;
        } });
    });
}

function khoiChan(K, x, z) { for (let k = 0; k < 4; k++) bx(K, k % 2 ? C.dark : C.cYel, x - 0.45 + k * 0.3, 0.68, z, 0.3, 1.05, 0.72, { edge: false }); }

function yardFrame(K) {
    const X0 = YARD.xh - 0.9, X1 = 2 * YARD.xc - YARD.xh + 2.2, zs = [-43.4, -33.2, -22.3, -12.6, -2.4, 8.4, 15], H = 14.2, R = 8.6, W = X1 - X0, xm = (X0 + X1) / 2, a = -49, b = 5.4, L = b - a, zm = (a + b) / 2, e = zs.length - 1;
    zs.forEach((z, i) => {
        for (const x of [X0, X1]) { const s = x === X0 ? -1 : 1; bx(K, C.concrete, x, 0.5, z, 1.9, 0.9, 1.7, { edge: undefined }); bx(K, C.steelD, x, 1.0, z, 1.4, 0.12, 1.3); lattice(K, [x, 1, z], [x, z > b ? H + 1.4 : H, z], 0.95, 0.8, 0.1); bx(K, C.steel, x, 4.2, z, 0.08, 0.9, 0.9, { r: [0, 0, 0], edge: false }); if (i === 0 || i === e) cotDen(K, x + s * 0.2, H + (z > b ? 1.4 : 0.6), z); }
        lattice(K, [X0, z > b ? H + 0.9 : H - 0.5, z], [X1, z > b ? H + 0.9 : H - 0.5, z], 1.1, 0.6, 0.08);
    });
    for (const x of [X0, X1]) {
        const s = x === X0 ? -1 : 1, u = x + s * 1.15; lattice(K, [x, R, zs[0] - 1.6], [x, R, zs[e] + 1.2], 1.9, 0.9, 0.11); bx(K, C.steelD, x, R + 1.1, (zs[0] + zs[e]) / 2, 0.34, 0.3, zs[e] - zs[0] + 2.8); lattice(K, [x, H - 0.6, zs[0]], [x, H - 0.6, zs[e]], 1.0, 0.5, 0.08);
        bx(K, 0x7d6a58, u, R + 0.98, (zs[0] + zs[e]) / 2, 1.1, 0.09, zs[e] - zs[0] + 2.8, { edge: false }); yellowRail(K, [[u + s * 0.5, R + 1.02, zs[0] - 1.4], [u + s * 0.5, R + 1.02, zs[e] + 1.2]], 1.05); for (const z of zs) tube(K, [x, R - 0.6, z], [u + s * 0.4, R + 0.9, z], 0.08, C.steelD);
        for (const [i, j] of [[1, 2], [4, 5]]) for (const [p, q] of [[1.2, R - 1], [R + 1.2, H - 1.2]]) { tube(K, [x, p, zs[i]], [x, q, zs[j]], 0.08, C.steelD); tube(K, [x, q, zs[i]], [x, p, zs[j]], 0.08, C.steelD); }
    }

    const roof = rib(PALE_R, 0.62, 0.14, 0.8), v = 1.5, y = H + 0.9; turned(K, xm, zm, Math.PI / 2, k => prism(k, roof, wideRoof(W + 2 * v - 1.6, 1.2, 0.16), 0, y + 0.3, 0, L + 0.3)); for (const e of [-1, 1]) turned(K, xm, zm, Math.PI / 2, k => prism(k, clad(0xd5d5cc, 0.6), [[-W / 2 - v, 0], [W / 2 + v, 0], [0, 1.2]], e * (L / 2 + 0.05), y + 0.3, 0, 0.12));
    for (const s of [-1, 1]) { K.add(G.box, clad(0xd5d5cc, 0.6), { p: [xm + s * (W / 2 + v), y - 0.5, zm], s: [0.14, 1.7, L + 0.2] }); K.add(G.box, clad(0xd5d5cc, 0.6), { p: [xm, y - 0.5, zm + s * (L / 2 + 0.05)], s: [W + 2 * v, 1.7, 0.14] }); } for (let i = 0; i <= 6; i++) { const x = X0 - v + (W + 2 * v) * i / 6; bx(K, C.steelD, x, y - 0.14, zm, 0.12, 0.2, L); }

    const cz = -8.6, ty = 0x3f6f92, gxx = xm + 1.2; for (const s of [-1, 1]) { bx(K, C.cYel, xm, R + 1.75, cz + s * 1.3, W + 0.4, 0.95, 0.5, { edge: undefined }); for (const x of [X0, X1]) bx(K, C.steelD, x, R + 1.4, cz + s * 1.3, 0.6, 0.4, 1.0); } for (const x of [X0, X1]) bx(K, C.cYel, x, R + 1.7, cz, 0.7, 0.7, 3.4);
    bx(K, ty, gxx, R + 2.6, cz, 2.6, 0.9, 2.2, { edge: undefined }); K.add(G.cyl12, LM(C.steelD), { p: [gxx, R + 2.9, cz], r: [Math.PI / 2, 0, 0], s: [0.5, 1.8, 0.5] }); for (const s of [-1, 1]) tube(K, [gxx + s * 0.4, R + 2.4, cz], [gxx + s * 0.4, 6.9, cz], 0.035, C.dark); bx(K, C.steelD, gxx, 6.6, cz, 1.3, 0.7, 0.7);
    for (const s of [-1, 1]) for (const q of [-0.9, 0, 0.9]) K.rod([[gxx, 6.4, cz + q], [gxx + s * 1.5, 5.6, cz + q], [gxx + s * 1.35, 4.4, cz + q], [gxx + s * 0.5, 3.8, cz + q]], 0.09, C.steelD);
    { const Q = rng(19); for (let i = 0; i < 46; i++) { const t = Q() * 6.28, r = Math.sqrt(Q()) * 1.15; tube(K, [gxx + Math.cos(t) * r, 5.05 + Math.sin(t) * r * 0.75, cz - 2 - Q()], [gxx + Math.cos(t) * r, 5.0 + Math.sin(t) * r * 0.75, cz + 2 + Q()], 0.12, STALK_TONE[i % 5]); } }
    canePile(K, xm, -13.4, 9.6, 14, 3.1);
    turned(K, X1 + 1.5, 12, Math.PI / 2, k => zigStair(k, 0, 0, R + 1));
}

function cotDen(K, x, y, z, h) { h = h || 3.4; tube(K, [x, y, z], [x, y + h, z], 0.09, C.steel); for (let k = 0; k < 3; k++) { const a = k * 2.094 + 0.5, p = [x + Math.cos(a) * 1.3, y + h + 0.35, z + Math.sin(a) * 1.3]; tube(K, [x, y + h - 0.2, z], p, 0.05, C.steel); K.add(G.box, LM(C.steelD), { p, r: [0, -a, 0.2], s: [0.8, 0.14, 0.34], edge: false }); } }
