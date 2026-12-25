let zoneOn = false; const ZL = [];
function labShow() { for (const m of gLabels) m.visible = (!m.userData.zone || zoneOn) && (!m.userData.mb || mb.t > 0); }
const zoneW = (c => t => { c.font = 'bold 100px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'; return (c.measureText(t).width * 0.0458 + 9.4) / 1.4; })(document.createElement('canvas').getContext('2d'));
for (const [n, name, [x, z, y]] of ZONES) { makeGroundLabel(n > 9 && n < 15 ? 3 : 1, null, [x, z], n + ' · ' + name, '', 'chip', zoneW(n + ' · ' + name), 8); const m = gLabels[gLabels.length - 1]; m.position.y = y; m.userData.zone = true; m.visible = false; m.material.depthTest = false; m.renderOrder = 9; ZL.push(m); }

function zoneStep(ppu) { const s = Math.min(1, 2.1 / ppu); for (const m of ZL) { m.scale.set(s, s, s); m.quaternion.copy(camera.quaternion); } }

const mb = { open: false, t: 0, on: false, x1: gx(-5) - 45, z: -399, w: 166, h: 27, k: 0.94, tab: null, ink: null, mui: null };
function mbHit(cx, cy) {
    const b = dom.getBoundingClientRect(); if (!b.width) return false;
    panRay.setFromCamera(pointerNdc.set((cx - b.left) / b.width * 2 - 1, 1 - (cy - b.top) / b.height * 2), camera); const { origin: o, direction: d } = panRay.ray, q = (0.16 - o.y) / d.y, x = o.x + d.x * q, z = o.z + d.z * q;
    return x > mb.x1 - mb.w && x < mb.x1 && Math.abs(z - mb.z) < mb.h / 2;
}
function mbHover(on) { if (mb.on === on) return; mb.on = on; mb.ink.color.set(on ? 0xfff2cf : 0xffffff); if (!dragMode) dom.style.cursor = on || gat.on ? 'pointer' : 'grab'; }
function mbStep(dt) {
    const to = mb.open ? 1 : 0; if (mb.t === to) return; mb.t += Math.sign(to - mb.t) * Math.min(Math.abs(to - mb.t), dt / 0.32);
    const e = 1 - Math.pow(1 - mb.t, 3); mb.tab.scale.set(mb.k, Math.max(0.001, e) * mb.k, 1); mb.tab.material.opacity = Math.min(1, e * 1.6); mb.mui.rotation.z = -Math.PI / 2 * e; mb.tab.visible = mb.t > 0;
}
{
    const w = 290, h = 222, k = 5, cv = document.createElement('canvas'); cv.width = w * k; cv.height = h * k; const x = cv.getContext('2d'); x.scale(k, k);
    const f = (s, t) => { x.font = s + ' ' + t + 'px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'; }, T = (s, a, b, c) => { x.fillStyle = c; x.fillText(s, a, b); };
    x.fillStyle = 'rgba(226, 214, 192, 0.96)'; x.strokeStyle = 'rgba(122, 102, 75, 0.45)'; x.lineWidth = 0.8; x.beginPath(); x.roundRect(0.6, 0.6, w - 1.2, h - 1.2, 4); x.fill(); x.stroke();
    f('500', 7.8); T('đo trên ảnh vệ tinh, 1 ô lưới = 35 m, bắc ở phía dưới', 10, 14.5, '#6b5b45');
    const s = 0.292, ox = 14 + 115 * s, oy = 21 + 375 * s, X = v => ox + v * s, Y = v => oy + v * s, box = (a, b, c, e) => x.fillRect(X(a), Y(c), (b - a) * s, (e - c) * s);
    x.fillStyle = '#cdbfa4'; for (const q of [[-5, -3, -8, 1], [-3, 4, -8, 2], [-5, 1, -11, -8], [0, 5, 2, 6], [4, 10, -3, 2], [4, 7, -8, -3]]) box(gx(q[0]), gx(q[1]), gz(q[2]), gz(q[3]));
    x.strokeStyle = 'rgba(90, 75, 55, 0.16)'; x.lineWidth = 0.35; for (let i = -5; i <= 10; i++) { x.beginPath(); x.moveTo(X(gx(i)), Y(gz(-11))); x.lineTo(X(gx(i)), Y(gz(6))); x.stroke(); } for (let j = -11; j <= 6; j++) { x.beginPath(); x.moveTo(X(gx(-5)), Y(gz(j))); x.lineTo(X(gx(10)), Y(gz(j))); x.stroke(); }
    const mid = []; for (const [n, , , col, keys] of ZONES) {
        x.fillStyle = col; x.strokeStyle = 'rgba(40, 32, 24, 0.5)'; x.lineWidth = 0.4; let a = 0, u = 0, v = 0; for (const key of keys) { const b = AK[key]; x.globalAlpha = n === 1 || n === 13 || n === 14 ? 0.45 : 0.92; box(b.x - b.w / 2, b.x + b.w / 2, b.z - b.d / 2, b.z + b.d / 2); x.strokeRect(X(b.x - b.w / 2), Y(b.z - b.d / 2), b.w * s, b.d * s); x.globalAlpha = 1; const q = b.w * b.d; a += q; u += b.x * q; v += b.z * q; }
        if (n === 7) for (const [tx, tz, r] of AK_TANKS) { const [px, pz] = ak(tx, tz); x.beginPath(); x.arc(X(px), Y(pz), r * s, 0, 7); x.fill(); x.stroke(); a++; u += px; v += pz; }
        if (n === 15) { for (const [px, pz, , r] of COOL) { x.beginPath(); x.arc(X(px), Y(pz), Math.max(1, r * s), 0, 7); x.fill(); } for (const q of HO_LANG) { x.globalAlpha = 0.6; x.beginPath(); for (const [px, pz] of q) x.lineTo(X(px), Y(pz)); x.closePath(); x.fill(); x.stroke(); x.globalAlpha = 1; } a = 1; u = 150; v = 152; }
        mid.push([n, X(u / a), Y(v / a), col]);
    }
    x.textAlign = 'center'; x.textBaseline = 'middle'; for (const [n, a, b, c] of mid) { x.fillStyle = '#f6f1e6'; x.strokeStyle = c; x.lineWidth = 1; x.beginPath(); x.arc(a, b, 5.2, 0, 7); x.fill(); x.stroke(); f('800', 6.4); T(n, a, b + 0.3, '#2d2925'); }
    x.textAlign = 'left'; x.textBaseline = 'alphabetic'; ZONES.forEach(([n, name, , col], i) => { const a = 184, b = 32 + i * 11.6; x.fillStyle = col; x.beginPath(); x.roundRect(a, b - 7.2, 11, 8.6, 1.5); x.fill(); f('800', 6.4); x.textAlign = 'center'; T(n, a + 5.5, b - 0.7, '#fff'); x.textAlign = 'left'; f('600', 8.2); x.fillStyle = '#2d2925'; x.fillText(name, a + 15, b, w - a - 24); });
    x.fillStyle = '#8a7355'; x.fillRect(10, h - 22, w - 20, 0.8); f('700', 6.5); T('Mía 18.000 → 25.000 tấn/ngày, vụ 2026–27', 10, h - 9, '#7a4a22'); x.textAlign = 'right'; T('Điện 95 → 135 MW, quý IV/2027', w - 10, h - 9, '#306186'); x.textAlign = 'left';
    const lat = (cv, geo) => { const tex = traCanvas(new THREE.CanvasTexture(cv)); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8; const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false, fog: false })); m.rotation.x = -Math.PI / 2; gLink.add(m); return m; };
    mb.tab = lat(cv, new THREE.PlaneGeometry(w, h).translate(0, -h / 2, 0)); mb.tab.position.set(mb.x1 - w * mb.k / 2, 0.16, mb.z + mb.h / 2 + 3); mb.tab.visible = false; mb.tab.userData.mb = true; gLabels.push(mb.tab);

    const ct = document.createElement('canvas'); ct.width = mb.w * 6; ct.height = mb.h * 6; const t = ct.getContext('2d'); t.scale(6, 6);
    t.fillStyle = 'rgba(226, 214, 192, 0.96)'; t.strokeStyle = 'rgba(122, 102, 75, 0.7)'; t.lineWidth = 1; t.beginPath(); t.roundRect(0.8, 0.8, mb.w - 1.6, mb.h - 1.6, 4); t.fill(); t.stroke(); t.font = '700 11.6px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'; t.textBaseline = 'middle'; t.fillStyle = '#2d2925'; t.fillText('Mặt bằng nhà máy An Khê', 21, mb.h / 2 + 0.6, mb.w - 26);
    const the = lat(ct, new THREE.PlaneGeometry(mb.w, mb.h)); the.position.set(mb.x1 - mb.w / 2, 0.16, mb.z); mb.ink = the.material; gLabels.push(the);
    const cm = document.createElement('canvas'); cm.width = cm.height = 96; const c = cm.getContext('2d'); c.fillStyle = '#7a4a22'; c.beginPath(); c.moveTo(30, 18); c.lineTo(74, 48); c.lineTo(30, 78); c.closePath(); c.fill();
    mb.mui = lat(cm, new THREE.PlaneGeometry(11, 11)); mb.mui.position.set(mb.x1 - mb.w + 12, 0.2, mb.z); mb.mui.renderOrder = 1; gLabels.push(mb.mui);
}
