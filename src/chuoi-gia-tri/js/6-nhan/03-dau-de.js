const HEAD_Z = -586;
function makeHeading(no, title, sub, items, x0, x1, y0) {
    const w = x1 - x0, h = 106, pd = 9, k = 5, cv = document.createElement('canvas'); cv.width = (w + pd * 2) * k; cv.height = (h + pd * 2) * k; const x = cv.getContext('2d'); x.scale(k, k); x.fillStyle = 'rgba(226, 214, 192, 0.96)'; x.beginPath(); x.roundRect(0.5, 0.5, w + pd * 2 - 1, h + pd * 2 - 1, 4); x.fill(); x.translate(pd, pd); x.textBaseline = 'alphabetic';
    const f = (s, t) => { x.font = s + ' ' + t + 'px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'; };
    f('800', 38); x.fillStyle = 'rgba(138, 115, 85, 0.30)'; x.fillText(no, 0, 31); const nx = x.measureText(no).width + 9;
    f('800', 19); x.fillStyle = '#2d2925'; x.fillText(title, nx, 17); f('italic 600', 9.5); x.fillStyle = '#7a6852'; x.fillText(sub, nx, 30.5);
    x.fillStyle = '#8a7355'; x.fillRect(0, 38, w, 1.6);
    items.forEach(([c, a, b], i) => {
        const y = 56 + i * 17.5; x.fillStyle = c; x.fillRect(0.5, y - 8.4, 8, 8);
        let t = 14, wa, wb; do { t -= 0.25; f('700', t); wa = x.measureText(a).width + 6; f('500', t); wb = x.measureText(b).width; } while (wa + wb > w - 16 && t > 8);
        f('700', t); x.fillStyle = '#2d2925'; x.fillText(a, 14.5, y); f('500', t); x.fillStyle = '#5b5341'; x.fillText(b, 14.5 + wa, y);
    });
    const tex = traCanvas(new THREE.CanvasTexture(cv)); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w + pd * 2, h + pd * 2), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false, fog: false })); m.rotation.x = -Math.PI / 2; m.position.set((x0 + x1) / 2, 0.16, y0 + h / 2); gLink.add(m); gLabels.push(m);
}
makeHeading('01', 'Đầu vào', 'INPUT', [
    ['#5a8a4e', 'Mía Gia Lai', '2,3 triệu tấn, vụ 2026–27'],
    ['#347f78', 'Đậu nành', '18.100 tấn năm 2025'],
    ['#88516b', 'Nước khoáng, malt', '5.241 tấn malt']], gxVao(-21) + 9, gxVao(-9) - 9, HEAD_Z);
makeHeading('02', 'Quá trình', 'PROCESS', [
    ['#c08a3e', 'Tổ hợp An Khê', 'ép 25.000 tấn mía/ngày, tinh luyện 1.000 tấn/ngày, điện 95 MW'],
    ['#347f78', 'Ba nhà máy Vinasoy', 'Quảng Ngãi 120, Bắc Ninh 180, Bình Dương 90 triệu lít/năm'],
    ['#88516b', 'Nhà máy đồ uống, bánh kẹo', 'Thạch Bích, Dung Quất 100 triệu lít/năm, Biscafun']], gx(-5) + 9, gx(16) - 9, HEAD_Z);
makeHeading('03', 'Đầu ra', 'OUTPUT', [
    ['#c08a3e', 'Đường, điện', '242.500 tấn, 212 triệu kWh'],
    ['#347f78', 'Sữa đậu nành, sữa hạt', '264 triệu lít năm 2025'],
    ['#88516b', 'Nước, bia, bánh kẹo, nha', 'trong nước, xuất khẩu']], gxRa(20) + 9, gxRa(28), HEAD_Z);
