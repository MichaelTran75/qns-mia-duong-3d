function arrowShape(L, w, hw, hl) {
    const s = new THREE.Shape();
    s.moveTo(0, w / 2); s.lineTo(L - hl, w / 2); s.lineTo(L - hl, hw / 2);
    s.lineTo(L, 0); s.lineTo(L - hl, -hw / 2); s.lineTo(L - hl, -w / 2); s.lineTo(0, -w / 2);
    s.closePath(); return s;
}
function arrow(K, x, z, ry, L, w, col, painted) {
    const g = new THREE.ExtrudeGeometry(arrowShape(L, w || 2.6, (w || 2.6) * 2.6, (w || 2.6) * 2.7), { depth: 0.03, bevelEnabled: false })
        .rotateX(-Math.PI / 2);
    K.add(g, LM(col || C.arrow), { p: [x, painted ? 0.29 : 0.1, z], r: [0, ry, 0], edge: false });
}
function arrowTo(K, a, b, w, col, painted) {
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz);
    arrow(K, a[0], a[1], Math.atan2(-dz, dx), L, w, col, painted);
}

function elbowArrow(K, a, b, w, col) {
    const wi = w || 2.6;
    const midX = a[0];
    K.add(G.box, LM(col || C.arrow), { p: [midX, 0.115, (a[1] + b[1]) / 2], s: [wi, 0.03, Math.abs(b[1] - a[1]) + wi], edge: false });
    arrowTo(K, [midX, b[1]], [b[0], b[1]], wi, col);
}
