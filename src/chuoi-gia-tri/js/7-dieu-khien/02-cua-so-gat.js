const gat = { on: false, open: false, x: 0, y: 0, moved: 0, down: false, t: 0 }, gatTip = document.getElementById('gatTip'), gatWin = document.getElementById('gatWin'), gatBox = document.getElementById('gatBox'), gatFrame = new THREE.Group();
const PHIM = [gxVao(-14), gxVao(-10), gz(2), gz(5), 0.6];
const gatRects = [[gxVao(-21), gxVao(-9), gz(-5) - 12, gz(1), 9], PHIM, [gxVao(-12) - 64, gxVao(-12) + 64, 188, 218, 0.2], [-509 + VAO, -421 + VAO, gz(-5) - 69, gz(-5) - 39, 0.2], [-248 + VAO / 2, -150 + VAO / 2, -39, -9, 0.2]], gatHits = gatRects.map(r => new THREE.Box3(new THREE.Vector3(r[0], 0, r[2]), new THREE.Vector3(r[1], r[4], r[3])));
const gatLine = new THREE.MeshBasicMaterial({ color: C.fCane, transparent: true, opacity: 0, depthWrite: false }), gatFill = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false }), gatBars = [];
gatRects.forEach((r, i) => {
    const w = r[1] - r[0], d = r[3] - r[2], X = (r[0] + r[1]) / 2, Z = (r[2] + r[3]) / 2, y = i === 1 ? 0.8 : 0.42;
    if (!i) { const f = new THREE.Mesh(G.box, gatFill); f.position.set(X, y, Z); f.scale.set(w, 0.02, d); gatFrame.add(f); }
    for (const s of [-1, 1]) for (const v of [0, 1]) { const b = new THREE.Mesh(G.box, gatLine); b.position.set(v ? X + s * w / 2 : X, y, v ? Z : Z + s * d / 2); b.userData = v ? [0, d] : [w, 0]; gatFrame.add(b); gatBars.push(b); }
});
gatFrame.visible = false; scene.add(gatFrame);
const gatHit = (cx, cy) => {
    const b = dom.getBoundingClientRect(); if (!b.width) return false;
    panRay.setFromCamera(pointerNdc.set((cx - b.left) / b.width * 2 - 1, 1 - (cy - b.top) / b.height * 2), camera);
    return gatHits.some(h => panRay.ray.intersectsBox(h));
};
function gatHover(on) { if (gat.on === on) return; gat.on = on; if (!dragMode) dom.style.cursor = on || mb.on ? 'pointer' : 'grab'; gatTip.classList.toggle('show', on && !gat.touch); }
function gatStep(dt) {
    if (gat.load) gatDat();
    gat.t += ((gat.on ? 1 : 0) - gat.t) * Math.min(1, dt * 12);
    gatFrame.visible = gat.t > 0.01; if (!gatFrame.visible) return;
    gatLine.opacity = 0.95 * gat.t; gatFill.opacity = 0.16 * gat.t; const k = 3 * 2 * camera.top / camera.zoom / (Hv() || 720);
    for (const b of gatBars) b.scale.set((b.userData[0] || 0) + k, 0.05, (b.userData[1] || 0) + k);
}
dom.addEventListener('pointerdown', e => { gat.touch = e.pointerType === 'touch'; gat.down = e.button === 0 && e.isPrimary; gat.x = e.clientX; gat.y = e.clientY; gat.moved = 0; });
dom.addEventListener('pointermove', e => {
    if (gat.down) gat.moved = Math.max(gat.moved, Math.hypot(e.clientX - gat.x, e.clientY - gat.y));
    if (dragMode) { if (gat.moved > 6 || dragMode === 'pan') { mbHover(false); gatHover(false); } return; }
    if (e.pointerType === 'touch') return;
    mbHover(mbHit(e.clientX, e.clientY)); gatHover(gatHit(e.clientX, e.clientY));
    const w = gatTip.offsetWidth; gatTip.style.transform = `translate(${Math.min(e.clientX + 14, innerWidth - w - 8)}px, ${Math.max(8, e.clientY - 38)}px)`;
});
dom.addEventListener('pointerleave', () => { mbHover(false); gatHover(false); });
dom.addEventListener('pointerup', e => { const ok = gat.down && gat.moved < 6; gat.down = false; if (ok && mbHit(e.clientX, e.clientY)) { mb.open = !mb.open; mbHover(false); } else if (ok && gatHit(e.clientX, e.clientY)) openGat(); });
dom.addEventListener('pointercancel', () => { gat.down = false; });

const gatLoad = document.getElementById('gatLoad'), gatLoadT = gatLoad.querySelector('span');
const GAT_NOI = `<style>#load{display:none!important}</style><script>(function f(n){if(!window.__ready)return setTimeout(f,60,0);n<8?requestAnimationFrame(()=>f(n+1)):(window.__hold=1,parent.postMessage("may-gat-san","*"))})(0);
addEventListener("message",e=>{if(e.source===parent)window.__hold=e.data==="chay"?0:1});addEventListener("keydown",e=>{if(e.key==="Escape")parent.postMessage("dong-may-gat","*")})<\/script></head>`;
const gatKhung = () => gatBox.firstElementChild, gatNhan = m => { const f = gatKhung(); if (f && f.contentWindow) f.contentWindow.postMessage(m, '*'); };
function openGat() {
    if (gat.open || gat.load) return; gat.load = performance.now(); gatHover(false); for (const k in keys) keys[k] = false; finishDrag();
    gatBao('Đang tải máy gặt…'); gatLoad.classList.add('show');
    const f = document.createElement('iframe'); f.title = 'Máy gặt mía ba chiều'; f.allow = 'fullscreen';
    f.srcdoc = document.getElementById('gatPage').textContent.replace(/<\\(?=\/script|script|!--)/gi, '<').replace('</head>', () => GAT_NOI);
    gatWin.classList.add('cho'); gatWin.showModal();

    requestAnimationFrame(() => requestAnimationFrame(() => { if (gat.load) gatBox.replaceChildren(f); }));
    gat.cham = setTimeout(() => gatBao('Mạng chậm, vẫn đang tải… bấm để dừng'), 5000);
    gat.wait = setTimeout(() => { gatWin.close(); gatBao('Chưa tải được. Kiểm tra mạng rồi bấm lại.', true); }, 30000);
}
function gatBao(t, loi) {
    clearTimeout(gat.tat); gatLoadT.textContent = t; gatLoad.classList.toggle('loi', !!loi); gatDat();
    if (loi) { gatLoad.classList.add('show'); gat.tat = setTimeout(() => gatLoad.classList.remove('show'), 4500); }
}
function gatDat() {
    const r = phimRect(), w = gatLoad.offsetWidth, h = gatLoad.offsetHeight, kep = (v, a, b) => Math.max(a, Math.min(b, v));
    gatLoad.style.transform = `translate(${kep((r ? r.x : innerWidth / 2) - w / 2, 8, innerWidth - w - 8)}px, ${kep((r ? r.y : innerHeight / 2) - h / 2, 8, innerHeight - h - 8)}px)`;
}
function gatReady() {
    if (!gat.load) return; clearTimeout(gat.wait); clearTimeout(gat.cham); gat.load = 0; gat.open = true; gat.clock = clock.elapsedTime; phimChay(false);
    gatLoad.classList.remove('show'); gatWin.classList.remove('cho');
    const run = () => { if (!gat.open || gat.closing) return; gatNhan('chay'); gatKhung().focus(); }, a = gatZoom(false); if (a) a.onfinish = run; else run();
}
function gatZoom(out) {
    const r = phimRect(), b = gatWin.getBoundingClientRect(); if (!r || !b.width || matchMedia('(prefers-reduced-motion: reduce)').matches) return null;
    const small = { transform: `translate(${r.x - b.x - b.width / 2}px, ${r.y - b.y - b.height / 2}px) scale(${r.w / b.width}, ${r.h / b.height})`, opacity: 0.4 }, full = { transform: 'none', opacity: 1 };
    return gatWin.animate(out ? [full, small] : [small, full], { duration: out ? 220 : 460, easing: 'cubic-bezier(.2,.75,.25,1)' });
}
function closeGat() {
    if (!gatWin.open || gat.closing) return; if (gat.load) return gatWin.close();
    gatNhan('dung'); const a = gatZoom(true), end = () => gatWin.close(); if (a) { gat.closing = true; a.onfinish = end; } else end();
}
gatWin.addEventListener('cancel', e => { e.preventDefault(); closeGat(); });
gatWin.addEventListener('close', () => {
    clearTimeout(gat.wait); clearTimeout(gat.cham); if (!gatLoad.classList.contains('loi')) gatLoad.classList.remove('show'); gatWin.classList.remove('cho');
    const f = gatKhung(); if (f) try { f.contentWindow.__mia.renderer.forceContextLoss(); } catch (e) {   }
    gatBox.replaceChildren(); if (gat.open) { clock.getDelta(); clock.elapsedTime = gat.clock; } gat.open = gat.closing = false; gat.load = 0;
});

gatWin.addEventListener('click', e => { if (gat.load ? performance.now() - gat.load > 500 : e.target === gatWin) closeGat(); });
document.getElementById('gatClose').addEventListener('click', closeGat);
window.addEventListener('message', e => { const f = gatKhung(); if (!f || e.source !== f.contentWindow) return; if (e.data === 'dong-may-gat') closeGat(); else if (e.data === 'may-gat-san') gatReady(); });
