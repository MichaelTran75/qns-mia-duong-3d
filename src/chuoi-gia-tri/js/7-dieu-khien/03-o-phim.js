const phim = { v: document.createElement('video'), on: false, still: matchMedia('(prefers-reduced-motion: reduce)').matches };
{
    const v = phim.v, kho = document.getElementById('gatPhim'); v.muted = v.loop = v.playsInline = true; v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.preload = 'auto';
    v.src = URL.createObjectURL(new Blob([Uint8Array.from(atob(kho.textContent), c => c.charCodeAt(0))], { type: 'video/mp4' })); kho.remove();
    const tex = new THREE.VideoTexture(v); tex.colorSpace = THREE.SRGBColorSpace;
    const [x0, x1, z0, z1] = PHIM, w = x1 - x0, d = z1 - z0, X = (x0 + x1) / 2, Z = (z0 + z1) / 2, o = new THREE.Group(); gStage[0].add(o);
    o.add(grp(K => { K.add(G.box, LM(C.offwhite), { p: [X, 0.2, Z], s: [w, 0.4, d] }); }));
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w - 3, d - 3), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); m.rotation.x = -Math.PI / 2; m.position.set(X, 0.46, Z); m.visible = false; o.add(m);
    v.addEventListener('loadeddata', () => { tex.needsUpdate = true; m.visible = true; }, { once: true });

    const nen = new THREE.Mesh(G.box, new THREE.MeshBasicMaterial({ color: 0x34322c, toneMapped: false })); nen.position.set(x1 - 8.5, 0.5, z0 + 8.5); nen.scale.set(10, 0.05, 10); o.add(nen);
    const dau = new THREE.MeshBasicMaterial({ color: 0xf5f0e6, toneMapped: false }); for (const s of [-1, 1]) for (const [px, pz, sx, sz] of [[1.75, 2.8, 2.9, 0.8], [2.8, 1.75, 0.8, 2.9]]) { const b = new THREE.Mesh(G.box, dau); b.position.set(x1 - 8.5 + s * px, 0.55, z0 + 8.5 - s * pz); b.scale.set(sx, 0.05, sz); o.add(b); }
}
function phimChay(on) { phim.on = on; if (!on) phim.v.pause(); else if (!phim.still) phim.v.play().catch(() => { phim.on = false; phim.cham = true; }); }

window.addEventListener('pointerdown', () => { phim.cham = false; });
document.addEventListener('visibilitychange', () => { if (document.hidden) phimChay(false); });
function phimRect() {
    const b = dom.getBoundingClientRect(); let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    for (const i of [0, 1]) for (const j of [2, 3]) { panPoint.set(PHIM[i], 0.5, PHIM[j]).project(camera); x0 = Math.min(x0, panPoint.x); x1 = Math.max(x1, panPoint.x); y0 = Math.min(y0, panPoint.y); y1 = Math.max(y1, panPoint.y); }
    if (x1 < -1 || x0 > 1 || y1 < -1 || y0 > 1) return null;
    return { x: b.left + (x0 + x1 + 2) / 4 * b.width, y: b.top + (2 - y0 - y1) / 4 * b.height, w: (x1 - x0) / 2 * b.width, h: (y1 - y0) / 2 * b.height };
}
function phimStep() { const on = !phim.cham && !document.hidden && !!phimRect(); if (on !== phim.on) phimChay(on); }
