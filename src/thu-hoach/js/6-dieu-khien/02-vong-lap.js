const FILL = 100; let S = 3, tau = 40, state = 'run', spd = 1, wait = 0;
trains[0].off = 0; trains[1].off = -15; setLevel(trains[0], 0.42); setLevel(trains[1], 0);
function sim(dt) {
    tau += dt; uTau.value = tau; G.uT.value += dt;
    spd += ((state === 'run' ? 1 : 0) - spd) * (1 - Math.exp(-dt * 5)); if (state !== 'run' && spd < 0.01) spd = 0; S += V * spd * dt; G.uS.value = S;
    const A = trains[cur], B = trains[1 - cur];
    if (state === 'run') {
        if (tau > gate[1] + 4) setLevel(A, Math.min(1, A.level + dt / FILL)); A.off += (0.95 * Math.sin(tau * 0.11) - A.off) * (1 - Math.exp(-dt * 0.8));
        if (B.off > 8) { B.off += dt * Math.min(5, 1.5 + (B.off - 8) * 0.4); if (B.off > 70) { B.off = -60; setLevel(B, 0); } } else B.off += (-15 - B.off) * (1 - Math.exp(-dt * 0.25));
        if (A.level >= 1) { state = 'empty'; gate[0] = tau; gate[1] = 1e9; wait = 0; }
    } else if (state === 'empty') { wait += dt; if (wait > 5) { state = 'swap'; wait = 0; A.o0 = A.off; B.o0 = B.off; } }
    else { wait += dt; const a = clamp(wait / 7), e = smooth(a); A.off = A.o0 + 15.5 * a * a * (1.6 - 0.6 * a); B.off = lerp(B.o0, 0, smooth(clamp((wait - 0.8) / 6.6))); if (wait > 7.6) { cur = 1 - cur; state = 'run'; gate[1] = tau; } }
    uGate.value.set(gate[0], gate[1]);
    for (const t of trains) { t.T.position.x = TX + t.off; t.T.visible = Math.abs(t.off) < 58; } nhunHet(dt); G.hat.set(V * spd + trains[0].v, V * spd + trains[1].v, 0);
}
function pose() {
    for (const s of spin) s.o.rotation[s.ax] = ((s.s ? S : tau) * s.w) % 6.28318; moveTracks(S); moveBelt(tau); moveBillets(tau, trains[cur].T.position.x);
    scene.updateMatrixWorld(); phaKhoi();
}
let oBong = 0; renderer.shadowMap.autoUpdate = false;
const say = t => { if ($('st').textContent !== t) $('st').textContent = t; };
let last = 0, acc = 0, cnt = 0, slow = 0; const fpsLog = [];
function frame(now) {
    requestAnimationFrame(frame); const raw = (now - last) / 1000; last = now; if (document.hidden) return; const dt = clamp(raw, 0, 0.05); if (raw < 0.5) { acc += raw; cnt++; }
    if (cnt >= 45) { const f = cnt / acc; fpsLog.push(+f.toFixed(1)); if (fpsLog.length > 40) fpsLog.shift(); slow = f < 50 ? slow + 1 : 0; if (slow >= 2 && pr > 1) { pr = Math.max(1, pr * 0.82); resize(); slow = 0; } acc = cnt = 0; }
    if (!window.__hold) draw(dt);
}
const tinyT = trains.map(t => { const l = []; t.T.traverse(o => { if (o.isMesh && (o.material === MAT.tiny || (o.material === MAT.steel && o.geometry.attributes.position.count < 400))) l.push(o); }); return l; });
function lod() { const far = (o, l, d) => { const v = camera.position.distanceTo(o) < d; if (l.length && l[0].visible !== v) for (const m of l) m.visible = v; }; far(H.position, tinyH, 11); for (const t of trains) t.dong.geometry = camera.position.distanceTo(pt.copy(t.T.position).setY(2)) < 9 ? billetGeo : billetGeoX; trains.forEach((t, i) => far(pt.copy(t.T.position).setY(1), tinyT[i], 13)); }
function draw(dt) {
    if (!paused) sim(dt); pose(); placeCam(dt); lod(); xk += ((xray ? 1 : 0) - xk) * (1 - Math.exp(-dt * 5)); if (Math.abs(xk - (xray ? 1 : 0)) < 0.01) xk = xray ? 1 : 0; applyX(xk);
    doiO(S, camera.position); if (oBong++ % 2 === 0) { fitShadow(cam.tg, cam.r); renderer.shadowMap.needsUpdate = true; } G.uSunV.value.copy(SUN).transformDirection(camera.matrixWorldInverse); renderer.render(scene, camera);
    $('lv').style.width = (trains[cur].level * 100).toFixed(1) + '%'; $('pc').textContent = Math.round(trains[cur].level * 100) + ' %'; const km = (V * spd * 3.6 * !paused).toFixed(1).replace('.', ','); if ($('kmh').textContent !== km) $('kmh').textContent = km; say(paused ? 'Đang dừng' : state === 'run' ? 'Đang gặt' : state === 'empty' ? 'Dọn băng chuyền' : 'Đổi thùng');
}
go(0, true);
window.__mia = { go, draw, sim, setX: v => { setX(v); xk = v ? 1 : 0; }, cam, camera, renderer, scene, trains, setLevel, fpsLog, setPR(v) { pr = v; resize(); }, look(p, a) { const d = v3(p).sub(v3(a)), r = d.length(); cam.th = cam.Tth = Math.atan2(d.z, d.x); cam.ph = cam.Tph = Math.asin(d.y / r); cam.r = cam.Tr = r; cam.tg.set(...a); cam.Ttg.set(...a); }, get st() { return { S, tau, state, cur, pr, off: trains.map(t => t.off), lv: trains.map(t => t.level) }; } };
requestAnimationFrame(t => { last = t; frame(t); requestAnimationFrame(() => { document.body.classList.add('ready'); window.__ready = true; }); });
