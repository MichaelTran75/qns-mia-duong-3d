const gLabels = [];

function makeGroundLabel(stage, targetPos, labelPos, title, sub, type, w, h) {
    type = type || 'node';
    const tx = targetPos ? targetPos[0] : labelPos[0];
    const tz = targetPos ? targetPos[1] : labelPos[1];
    const lx = labelPos[0], lz = labelPos[1];

    if (type === 'node') { w = w || 48; h = h || 17; }
    else if (type === 'note') { w = w || 78; h = h || 28; }
    else if (type === 'chip') { w = w || 38; h = h || 12; }
    if (type !== 'note') { w *= 1.4; h *= 1.3; }

    const cv = document.createElement('canvas');
    const scale = 6;
    cv.width = Math.round(w * scale);
    cv.height = Math.round(h * scale);
    const ctx = cv.getContext('2d');
    ctx.clearRect(0, 0, cv.width, cv.height);

    const cw = cv.width, ch = cv.height;

    function getWrappedLines(text, maxW, baseFont) {
        if (text.includes('\n')) return text.split('\n');
        ctx.font = baseFont;
        if (ctx.measureText(text).width <= maxW) return [text];

        if (text.includes(' · ')) return text.split(' · ');
        if (text.includes(' & ')) return text.split(' & ').map((s, i) => i === 1 ? '& ' + s : s);
        const words = text.split(' ');
        const lines = [];
        let cur = words[0];
        for (let i = 1; i < words.length; i++) {
            const test = cur + ' ' + words[i];
            if (ctx.measureText(test).width <= maxW) {
                cur = test;
            } else {
                lines.push(cur);
                cur = words[i];
            }
        }
        lines.push(cur);
        return lines;
    }

    if (type === 'node') {

        ctx.fillStyle = 'rgba(226, 214, 192, 0.96)';
        ctx.strokeStyle = 'rgba(122, 102, 75, 0.55)';
        ctx.lineWidth = 4;
        if (ctx.roundRect) ctx.roundRect(4, 4, cw - 8, ch - 8, 14);
        else ctx.rect(4, 4, cw - 8, ch - 8);
        ctx.fill(); ctx.stroke();

        const maxW = cw - 32;
        let titleFontSz = Math.round(ch * (sub ? 0.4 : 0.44));
        let fontStr = 'bold ' + titleFontSz + 'px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
        let lines = title.split('\n');

        if (lines.length > 1) {
            titleFontSz = Math.round(titleFontSz * 0.85);
            fontStr = 'bold ' + titleFontSz + 'px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
        }
        ctx.font = fontStr;
        for (let l of lines) {
            const m = ctx.measureText(l).width;
            if (m > maxW) {
                titleFontSz = Math.floor(titleFontSz * (maxW / m));
                fontStr = 'bold ' + titleFontSz + 'px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
                ctx.font = fontStr;
            }
        }

        ctx.fillStyle = '#24201b';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        if (lines.length === 1) {
            ctx.fillText(lines[0], cw / 2, sub ? ch * 0.36 : ch / 2);
        } else {
            const lineGap = titleFontSz * 1.18;
            const baseY = sub ? (ch * 0.35 - lineGap * 0.45) : (ch / 2 - lineGap * 0.5);
            ctx.fillText(lines[0], cw / 2, baseY);
            ctx.fillText(lines[1], cw / 2, baseY + lineGap);
        }

        if (sub) {
            ctx.fillStyle = '#7a6852';
            let subFontSz = Math.round(ch * (lines.length > 1 ? 0.24 : 0.29));
            ctx.font = 'italic 600 ' + subFontSz + 'px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
            const subW = ctx.measureText(sub).width;
            if (subW > maxW) {
                subFontSz = Math.floor(subFontSz * (maxW / subW));
                ctx.font = 'italic 600 ' + subFontSz + 'px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
            }
            ctx.fillText(sub, cw / 2, ch * (lines.length > 1 ? 0.79 : 0.74));
        }
    } else if (type === 'note') {

        ctx.fillStyle = 'rgba(248, 244, 235, 0.96)';
        ctx.strokeStyle = 'rgba(140, 115, 85, 0.6)';
        ctx.lineWidth = 3;
        if (ctx.roundRect) ctx.roundRect(4, 4, cw - 8, ch - 8, 12);
        else ctx.rect(4, 4, cw - 8, ch - 8);
        ctx.fill(); ctx.stroke();

        ctx.fillStyle = '#7a4e22';
        ctx.font = 'bold ' + Math.round(ch * 0.26) + 'px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText(title, 24, 16);

        if (sub) {
            ctx.fillStyle = '#4a4237';
            ctx.font = '500 ' + Math.round(ch * 0.18) + 'px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
            const maxW = cw - 48;
            let words = sub.split(' '), line = '', lineY = 16 + Math.round(ch * 0.30);
            for (let n = 0; n < words.length; n++) {
                let testLine = line + words[n] + ' ';
                let metrics = ctx.measureText(testLine);
                if (metrics.width > maxW && n > 0) {
                    ctx.fillText(line, 24, lineY);
                    line = words[n] + ' ';
                    lineY += Math.round(ch * 0.22);
                } else {
                    line = testLine;
                }
            }
            ctx.fillText(line, 24, lineY);
        }
    } else if (type === 'chip') {

        ctx.fillStyle = 'rgba(240, 234, 220, 0.95)';
        ctx.strokeStyle = '#8a7355';
        ctx.lineWidth = 3;
        if (ctx.roundRect) ctx.roundRect(4, 4, cw - 8, ch - 8, ch / 2);
        else ctx.rect(4, 4, cw - 8, ch - 8);
        ctx.fill(); ctx.stroke();

        const maxW = Math.max(cw - ch * 0.7, cw * 0.75);
        let chipFontSz = Math.round(ch * 0.44);
        let fontStr = 'bold ' + chipFontSz + 'px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
        let lines = getWrappedLines(title, maxW, fontStr);

        if (lines.length > 1) {
            chipFontSz = Math.round(ch * 0.32);
            fontStr = 'bold ' + chipFontSz + 'px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
        }
        ctx.font = fontStr;
        for (let l of lines) {
            const m = ctx.measureText(l).width;
            if (m > maxW) {
                chipFontSz = Math.floor(chipFontSz * (maxW / m));
                fontStr = 'bold ' + chipFontSz + 'px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
                ctx.font = fontStr;
            }
        }

        ctx.fillStyle = '#2e2a22';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        if (lines.length === 1) {
            ctx.fillText(lines[0], cw / 2, ch / 2);
        } else {
            const lineGap = chipFontSz * 1.25;
            const baseY = ch / 2 - lineGap * 0.45;
            ctx.fillText(lines[0], cw / 2, baseY);
            ctx.fillText(lines[1], cw / 2, baseY + lineGap);
        }
    }

    const tex = traCanvas(new THREE.CanvasTexture(cv));
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0.96, depthWrite: false, toneMapped: false, fog: false });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(lx, 0.16, lz);
    gStage[stage].add(mesh);
    gLabels.push(mesh);
}
