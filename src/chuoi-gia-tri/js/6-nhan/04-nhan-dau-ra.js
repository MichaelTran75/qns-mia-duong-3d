const spLayer = document.getElementById('labels'), spLead = document.getElementById('leaders'), SP_X = gxRa(23) + 17;
const spItems = [
    [4, [gxRa(23), 1, 150], 144, '#8a5a34', 'Cồn pha xăng E10', 'dự án 200.000 lít/ngày'],
    [4, [gxRa(22) - 6, 1, 172], 184, '#7f8a92', 'CO₂ lỏng, men khô', 'phụ phẩm 90 và 11 tấn/ngày']
].map(([st, a, z, col, name, sub]) => {
    const el = document.createElement('div'); el.className = 'lb r'; el.innerHTML = '<div class="t-key"><span class="sw" style="background:' + col + '"></span>' + name + '<i>' + sub + '</i></div>'; spLayer.appendChild(el);
    const NS = 'http://www.w3.org/2000/svg', line = document.createElementNS(NS, 'polyline'), dot = document.createElementNS(NS, 'circle'); dot.setAttribute('r', 2); spLead.append(line, dot);
    return { st, a: new THREE.Vector3(...a), b: new THREE.Vector3(SP_X, a[1], z), el, line, dot };
});
let spKey = '';
function spStep() {
    const w = W(), h = Hv(), key = [w, h, theta, phi, camera.zoom, camera.top, target.x, target.z].join(); if (key === spKey) return; spKey = key;
    const ppu = camera.zoom * h / (2 * camera.top), hide = ppu < 0.62 || phi > 1.12;
    spLayer.classList.toggle('an', hide); spLead.classList.toggle('an', hide); if (hide) return;
    camera.updateMatrixWorld(); const k = Math.max(0.5, Math.min(1.12, ppu * 0.98)); spLayer.style.setProperty('--k', k.toFixed(3));
    const px = v => { panPoint.copy(v).project(camera); return [(panPoint.x + 1) / 2 * w, (1 - panPoint.y) / 2 * h]; };
    for (const q of spItems) {

        const [ax, ay] = px(q.a), [bx1, by] = px(q.b), flat = Math.abs(Math.cos(phi)) > 0.55 && Math.abs(Math.sin(theta) - 1) < 0.05;
        q.el.style.transform = 'translate(' + bx1.toFixed(1) + 'px,' + by.toFixed(1) + 'px)'; q.dot.setAttribute('cx', ax); q.dot.setAttribute('cy', ay);
        q.line.setAttribute('points', [[ax, ay], ...(flat ? [[ax, by]] : []), [bx1 - 5, by]].map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' '));
    }
}
