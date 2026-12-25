const PRINT = (() => {
    const cv = document.createElement('canvas'); cv.width = 2048; cv.height = 1024; const x = cv.getContext('2d'), at = {}; let m = 0;
    const tex = traCanvas(new THREE.CanvasTexture(cv)); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    const mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.38, envMapIntensity: 0.8, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 });
    return { mat, at, slot: () => { if (m >= 32) throw new Error('PRINT hết bảng tên'); return [m % 4, Math.floor(m++ / 4)]; }, x, tex };
})();

function sign(key, draw) {
    const { x, at, tex } = PRINT; if (at[key]) return at[key];
    const [cx, cy] = PRINT.slot(); x.save(); x.beginPath(); x.rect(cx * 512, cy * 128, 512, 128); x.clip(); x.translate(cx * 512 + 256, cy * 128 + 64); x.textAlign = 'center'; x.textBaseline = 'middle';
    draw({ back: c => { x.fillStyle = c; x.fillRect(-256, -64, 512, 128); }, text: (t, y, c, s) => word(x, t, 0, y, s, c, { max: 480 }) }); x.restore(); tex.needsUpdate = true; return at[key] = [cx, cy];
}
const FONT = '-apple-system, "Segoe UI", Roboto, sans-serif';
function word(x, t, px, py, size, col, o) { o = o || {}; x.font = (o.w || 800) + ' ' + size + 'px ' + FONT; const m = x.measureText(t).width; if (o.max && m > o.max) { size *= o.max / m; x.font = (o.w || 800) + ' ' + size + 'px ' + FONT; } if (o.edge) { x.lineWidth = size * 0.22; x.lineJoin = 'round'; x.strokeStyle = o.edge; x.strokeText(t, px, py); } x.fillStyle = col; x.fillText(t, px, py); }

Kit.prototype.print = function (geo, cell, tr) {
    const g = geo.clone(), uv = g.attributes.uv, e = 0.003;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, (cell[0] + e + uv.getX(i) * (1 - 2 * e)) / 4, 1 - (cell[1] + 1 - 4 * e - uv.getY(i) * (1 - 8 * e)) / 8);
    const p = tr.p || [0, 0, 0], r = tr.r || [0, 0, 0], s = tr.s || [1, 1, 1]; g.applyMatrix4(_m4.compose(_v.set(...p), _q.setFromEuler(_e.set(...r)), _s.set(...s))); this.pr.push(g); return this;
};
const FACE = new THREE.PlaneGeometry(1, 1);
