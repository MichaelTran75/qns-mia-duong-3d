function haulRoute(zb, side, wait, hold) {
    const PT = [], seg = (n, f, v, rev, ref) => { for (let i = 0; i <= n; i++) { const [x, z, tx, tz] = f(i / n); PT.push({ x, z, hx: rev ? -tx : tx, hz: rev ? -tz : tz, v, rev, ref: ref || 0 }); } };
    const line = (a, b, v, rev, ref) => { const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz); seg(Math.max(2, Math.ceil(L / 0.6)), t => [a[0] + dx * t, a[1] + dz * t, dx / L, dz / L], v, rev, ref); };
    const arc = (cx, cz, r, a0, a1, v, rev, ref) => { const s = Math.sign(a1 - a0); seg(Math.max(6, Math.ceil(r * Math.abs(a1 - a0) / 0.4)), t => { const a = a0 + (a1 - a0) * t; return [cx + r * Math.cos(a), cz + r * Math.sin(a), -Math.sin(a) * s, Math.cos(a) * s]; }, v, rev, ref); };
    const stop = (s, tag) => PT.push({ stop: s, tag }), P = Math.PI, off = HAUL.off, e = roadZh + off, w = roadZh - off, B = HAUL.bogie, r = 8, v1 = HAUL.road, vk = HAUL.khe;

    const li = roadXv + off, lo = roadXv - off, xi = HAUL.lan[0], xo = HAUL.lan[1], back = zb + r + 0.2, { zi } = CONG;

    const { cx, cz, h, xi: xw, xo: xe } = CUT, R = CUT.r + CUT.out, E = cx + h, lag = GAT.lag, U = cx - h - lag, zN = cz - R, zS = cz + R, len = 2 * h, vf = HAUL.field;
    if (side) { line([U, zN], [U + len, zN], GAT.v); stop(GAT.dwell, 'boc'); line([U + len, zN], [xe - 9, zN], 6); arc(xe - 9, zN + 9, 9, -P / 2, 0, 5); line([xe, zN + 9], [xe, 40], 7); stop(HAUL.nhuong[1], 'nhuong'); line([xe, 40], [xe, e - 9], 6); arc(xe + 9, e - 9, 9, P, P / 2, 5); line([xe + 9, e], [arcXc, e], vk); }
    else { line([E + lag, zS], [E + lag - len, zS], GAT.v); stop(GAT.dwell, 'boc'); line([E + lag - len, zS], [CUT.xw + 9, zS], 6); arc(CUT.xw + 9, zS + 9, 9, 1.5 * P, P, 5); line([CUT.xw, zS + 9], [CUT.xw, 40], 6); stop(HAUL.nhuong[0], 'nhuong'); line([CUT.xw, 40], [CUT.xw, e - 9], 6); arc(CUT.xw + 9, e - 9, 9, P, P / 2, 5); line([CUT.xw + 9, e], [xe + 9, e], v1); line([xe + 9, e], [arcXc, e], vk); }

    arc(arcXc, arcZc, arcR + off, P / 2, 0, 9); line([li, arcZc], [li, HAUL.hang[1]], v1); stop(HAUL.hang[0][side], 'hang'); line([li, HAUL.hang[1]], [li, zi + 9], 6); arc(li + 9, zi + 9, 9, P, 1.5 * P, 3.6);
    line([li + 9, zi], [CONG.x, zi], 3); stop(HAUL.scale[side], 'can'); line([CONG.x, zi], [-82, zi], 4); arc(-82, zi + 10.5, 10.5, -P / 2, P / 2, 4); line([-82, zi + 21], [xi + r, zi + 21], 6); arc(xi + r, zi + 21 + r, r, -P / 2, -P, 4); line([xi, zi + 21 + r], [xi, back - B], 7);

    stop(0.9, 'lui'); line([xi, back], [xi, zb + r], 2.4, true, B); arc(xi + r, zb + r, r, P, 1.5 * P, 2.4, true, B); line([xi + r, zb], [YARD.xh - BED.stop - B, zb], 2.4, true, B);
    stop(DUMP.stay, 'do'); line([YARD.xh - BED.stop, zb], [xo + 9, zb], 5); arc(xo + 9, zb - 9, 9, P / 2, P, 4.5); line([xo, zb - 9], [xo, -59], 7); stop(HAUL.ra[side], 'ra'); line([xo, -59], [xo, -65], 5); arc((xo + lo) / 2, -65, (xo - lo) / 2, 0, -P, 5); line([lo, -65], [lo, arcZc], v1);
    arc(arcXc, arcZc, arcR - off, 0, P / 2, 9); line([arcXc, w], [HAUL.queue[side], w], vk); stop(wait, 'cho'); line([HAUL.queue[side], w], [xw + r, w], v1); arc(xw + r, w - r, r, P / 2, P, GAT.v);
    line([xw, w - r], [xw, zS + r], GAT.v); arc(xw - r, zS + r, r, 0, -P / 2, GAT.v); const x0 = Math.min(xw - r, E + lag); line([xw - r, zS], [x0, zS], GAT.v);
    if (side) { const x = E + lag - len + HAUL.tail; PT.push({ tag: 'vao' }); line([x0, zS], [x, zS], GAT.v); stop(hold, 'noi'); line([x, zS], [U, zS], vf); arc(U, cz, R, P / 2, 1.5 * P, vf); }
    return haulTable(PT);
}

function haulPlan(zb, side) {
    const q = haulRoute(zb, side, 1, 1), hold = side ? 1 + GAT.H - HAUL.tail / GAT.v - (q.T - q.tags.vao) : 0, wait = 1 + HAUL.n * GAT.H - haulRoute(zb, side, 1, hold).T;
    if (!(wait > 0) || (side && !(hold > 0))) console.error('Nhịp đoàn xe quá ngắn: chờ ' + wait + ', nối đuôi ' + hold);
    const rt = haulRoute(zb, side, wait, hold); rt.wait = wait; rt.hold = hold; return rt;
}

function haulTable(PT) {
    const pts = [], tags = {}; let odo = 0, last = null, turnA = 0;
    for (const p of PT) {
        if (p.tag && !p.stop) { tags[p.tag] = -pts.length; continue; }
        if (p.stop) { pts[pts.length - 1].stop = p.stop; pts[pts.length - 1].tag = p.tag; continue; }
        const x = p.x - p.hx * p.ref, z = p.z - p.hz * p.ref; let a = Math.atan2(-p.hz, p.hx); while (a - turnA > Math.PI) a -= 2 * Math.PI; while (a - turnA < -Math.PI) a += 2 * Math.PI;
        const ds = last ? Math.hypot(p.x - last.x, p.z - last.z) * (last.ref === p.ref ? 1 : 0) : 0, da = a - turnA; turnA = a; last = p; if (ds < 1e-4 && pts.length) { pts[pts.length - 1].v = Math.min(pts[pts.length - 1].v, p.v); continue; }
        odo += p.rev ? -ds : ds; pts.push({ x, z, a, odo, ds, v: p.v, st: ds ? Math.atan(da / ds * 8.4) * (p.rev ? -1 : 1) : 0 });
    }
    const n = pts.length, V = pts.map(p => p.stop ? 0 : p.v);
    for (let i = 1; i < n; i++) V[i] = Math.min(V[i], Math.sqrt(V[i - 1] ** 2 + 2 * HAUL.acc * pts[i].ds)); for (let i = n - 2; i >= 0; i--) V[i] = Math.min(V[i], Math.sqrt(V[i + 1] ** 2 + 2 * HAUL.acc * pts[i + 1].ds));
    let t = 0; const rows = [];
    pts.forEach((p, i) => { for (const k in tags) if (tags[k] === -i) tags[k] = t; if (i) t += p.ds / Math.max(0.12, (V[i] + V[i - 1]) / 2); rows.push([t, p.x, p.z, p.a, p.odo, p.st]); if (p.stop) { tags[p.tag] = t; t += p.stop; rows.push([t, p.x, p.z, p.a, p.odo, 0]); } });

    const st = rows.map(r => r[5]); rows.forEach((r, i) => { let s = 0; for (let k = -3; k <= 3; k++) s += st[Math.min(rows.length - 1, Math.max(0, i + k))]; r[5] = s / 7; });
    return { rows, tags, T: t };
}
function haulAt(rt, t, out) {
    const R = rt.rows; let a = 0, b = R.length - 1; if (t >= R[b][0]) t = R[b][0] - 1e-6; while (b - a > 1) { const m = (a + b) >> 1; if (R[m][0] <= t) a = m; else b = m; }
    const p = R[a], q = R[b], k = (t - p[0]) / Math.max(1e-6, q[0] - p[0]); for (let i = 0; i < 5; i++) out[i] = p[i + 1] + (q[i + 1] - p[i + 1]) * k; return out;
}
