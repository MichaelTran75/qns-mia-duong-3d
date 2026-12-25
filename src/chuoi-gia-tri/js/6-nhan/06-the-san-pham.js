const HINH_SP = {
    bao: 'M8.5 3h7l-1.8 4h-3.4z M10.3 7C6.5 9 5 13 5 16.4 5 19.3 6.6 21 9 21h6c2.4 0 4-1.7 4-4.6 0-3.4-1.5-7.4-5.3-9.4', khoi: 'M12 2.6 21 7v10l-9 4.4L3 17V7z M3 7l9 4.4L21 7 M12 11.4V21', tinhThe: 'M7 4h10l4 5.5L12 21 3 9.5z M3 9.5h18 M9 9.5 12 21l3-11.5L12 4z',
    hop: 'M7 9h10v12H7z M7 9l2-4h6l2 4 M9.5 5V3h5v2 M7 14h10', la: 'M5 19C5 9 11 5 19.5 4.5 20 13 14 19 5 19z M5 19c3-5 6-8 10-10', hat: 'M5 9.5C5 6 8 4.5 12 4.5s7 1.5 7 5z M6.3 9.5C6.3 15 9 18.5 12 21c3-2.5 5.7-6 5.7-11.5 M12 4.5V2.5',
    chai: 'M10 3h4v3.5l2 3V20a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V9.5l2-3z M8 13h8 M8 17h8', bia: 'M6 9h9v12H6z M15 11.5h2.2a1.8 1.8 0 0 1 1.8 1.8v3a1.8 1.8 0 0 1-1.8 1.8H15 M6 9C3.8 7 6 4.3 8 5c1-2.4 4.4-2.4 5.3 0C15.6 4.5 17 7.3 15 9 M9 12.5v5 M12 12.5v5',
    keo: 'M8 12a4 4 0 1 0 8 0 4 4 0 1 0-8 0z M8.6 10 3 7v10l5.6-3 M15.4 10 21 7v10l-5.6-3', hu: 'M8 4h8v3.5H8z M8 7.5 6.5 10v9a2 2 0 0 0 2 2h7a2 2 0 0 0 2-2v-9L16 7.5 M6.5 13.5h11', set: 'M13 2 4 14h7l-1 8 9-12h-7z'
};
function theSanPham(stage, x0, z, mau, so, ghi, cot) {
    const H = 62, CH = 17.5, KH = 1.5, k = 7, cv = document.createElement('canvas'), c = cv.getContext('2d');
    const f = (s, t) => { c.font = s + ' ' + t + 'px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'; }, dai = s => c.measureText(s).width;

    f('800', 18.9); let so1 = dai(so); f('700', 9.1); so1 += 2 + dai('%'); f('600', 7.4); const SO = Math.max(so1, ...ghi.map(dai)) + 9; f('700', 9.4); const rong = cot.map(q => Math.max(...q.map(m => dai(m[1]))) + 18), w = Math.ceil(SO + rong.reduce((a, b) => a + b + 9, 0));
    cv.width = w * k; cv.height = H * k; c.scale(k, k);
    c.fillStyle = mau; f('800', 18.9); c.fillText(so, 0, 27); const rs = c.measureText(so).width; f('700', 9.1); c.fillText('%', rs + 1.5, 27); c.fillStyle = '#5b5341'; f('600', 7.4); ghi.forEach((s, i) => c.fillText(s, 0.5, 38 + i * 9.5));
    let x = SO; c.lineCap = c.lineJoin = 'round';
    cot.forEach((q, i) => {
        f('700', 9.4); const cao = q.length * CH + (q.length - 1) * KH; let y = (H - cao) / 2;
        for (const [hinh, chu] of q) {
            c.save(); c.translate(x, y + (CH - 12) / 2); c.scale(0.5, 0.5); c.strokeStyle = '#6b6553'; c.lineWidth = 1.7; c.stroke(new Path2D(HINH_SP[hinh])); c.restore();
            c.fillStyle = '#3a372e'; c.textBaseline = 'middle'; c.fillText(chu, x + 16, y + CH / 2 + 0.4); c.textBaseline = 'alphabetic'; y += CH + KH;
        }
        x += rong[i] + 9;
    });
    const tex = traCanvas(new THREE.CanvasTexture(cv)); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, H), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false, fog: false })); m.rotation.x = -Math.PI / 2; m.position.set(x0 + w / 2, 0.16, z); gStage[stage].add(m); gLabels.push(m);
}
const SP_X0 = gxRa(20) + 4;
theSanPham(2, SP_X0, gz(-10), '#a87430', '31,1', ['doanh thu', '9 tháng 2026'], [[['bao', 'đường vàng'], ['khoi', 'đường trắng RS'], ['tinhThe', 'đường tinh luyện RE']]]);
theSanPham(5, SP_X0, gz(-7), '#347f78', '47,9', ['doanh thu', '9 tháng 2026'], [[['hop', 'sữa đậu nành Fami'], ['la', 'Fami Green Soy'], ['hat', 'sữa hạt Veyo']]]);
theSanPham(6, SP_X0, gz(-3), '#88516b', '18,4', ['doanh thu chung', 'của năm mặt hàng'], [[['chai', 'nước khoáng'], ['bia', 'bia'], ['keo', 'bánh kẹo']], [['hu', 'mạch nha'], ['set', 'điện sinh khối']]]);
