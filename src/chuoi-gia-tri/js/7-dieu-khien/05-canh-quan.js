{
    const cam = new THREE.OrthographicCamera(-BOARD.w / 2, BOARD.w / 2, BOARD.d / 2, -BOARD.d / 2, 1, 400); cam.position.set(BOARD.x0 + BOARD.w / 2, 300, BOARD.z0 + BOARD.d / 2); cam.up.set(0, 0, -1); cam.lookAt(cam.position.x, 0, cam.position.z); cam.updateMatrixWorld();
    const mat = new THREE.ShaderMaterial({ side: THREE.DoubleSide, vertexShader: `varying float vY; void main(){ vec4 w = vec4(position, 1.);
        #ifdef USE_INSTANCING
          w = instanceMatrix * w;
        #endif
        w = modelMatrix * w; vY = w.y; gl_Position = projectionMatrix * viewMatrix * w; }`, fragmentShader: 'varying float vY; void main(){ gl_FragColor = vec4(max(vY, 0.), 1., 0., 1.); }' });
    const hid = [], live = new Set(movers.map(m => m.o)); scene.traverse(o => { if (!o.visible) return; const m = o.material; if (live.has(o) || o.userData.live || o.isLine || m && (!m.isMeshStandardMaterial || m === rib(MAI_LO, 0.62, 0.1) || SHEER.has(m))) { hid.push(o); o.visible = false; } });
    const bg = scene.background, sh = renderer.shadowMap.enabled, cc = renderer.getClearColor(new THREE.Color()), ca = renderer.getClearAlpha(); scene.background = null; scene.overrideMaterial = mat; renderer.shadowMap.autoUpdate = false; renderer.setClearColor(0, 0);
    const LW = BOARD.w / 2, LH = BOARD.d / 2, rt = new THREE.WebGLRenderTarget(1296, 576, { type: THREE.HalfFloatType, format: THREE.RGBAFormat, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: true }), lo = new THREE.WebGLRenderTarget(LW, LH);
    for (const t of [rt, lo]) { renderer.setRenderTarget(t); renderer.clear(); renderer.render(scene, cam); }
    const px = new Uint8Array(LW * LH * 4); renderer.readRenderTargetPixels(lo, 0, 0, LW, LH, px); renderer.setRenderTarget(null); lo.dispose();
    scene.background = bg; scene.overrideMaterial = null; renderer.shadowMap.autoUpdate = true; renderer.setClearColor(cc, ca); for (const o of hid) o.visible = true; U.uH.value = rt.texture;

    const LB = gLabels.map(m => { const g = m.geometry.parameters; return [m.position.x - g.width / 2, m.position.x + g.width / 2, m.position.z - g.height / 2, m.position.z + g.height / 2]; }); LB.push([...PHIM.slice(0, 4)], [gxRa(23) + 18, gxRa(23) + 190, -280, -45], [gxRa(23), gxRa(23) + 190, 135, 200]);
    const busy = (x, z, r) => {
        if (LB.some(b => x > b[0] - r && x < b[1] + r && z > b[2] - r && z < b[3] + r)) return true;
        for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) { const u = Math.floor((x + i * r - BOARD.x0) / 2), v = LH - 1 - Math.floor((z + j * r - BOARD.z0) / 2); if (u >= 0 && u < LW && v >= 0 && v < LH && px[(v * LW + u) * 4 + 1]) return true; } return false;
    };
    let sd = 133; const R = () => { sd = sd + 0x6D2B79F5 | 0; let t = Math.imul(sd ^ sd >>> 15, 1 | sd); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }, land = new THREE.Group(); scene.add(land);

    const GW = 17, GY = 5.2, gw = 1296, gh = 576, gd = new Uint8Array(gw * gh * 4), box = [...YARDS.map(q => [...q, GY]), [gxVao(-21), gxVao(-9), gz(-5), gz(1), GW], [gxVao(-21), arcXc, roadZh - roadW / 2, roadZh + roadW / 2, GW], [roadXv - roadW / 2, roadXv + roadW / 2, roadZe, arcZc, GW]];
    const dat = (x, z) => { let d = 4.5; for (const [a, b, c, e] of DAT) d = Math.min(d, Math.hypot(Math.max(a - x, x - b, 0), Math.max(c - z, z - e, 0))); return 1 - d / 4.5; };
    const edge = (x, z) => {
        let d = Math.min(GW, Math.hypot(x - LOOP.x, z - roadZh) - LOOP.r); if (x > arcXc && z > arcZc) d = Math.min(d, Math.abs(Math.hypot(x - arcXc, z - arcZc) - arcR) - roadW / 2);
        for (const [a, b, c, e, w] of box) { const u = Math.max(a - x, x - b, 0), v = Math.max(c - z, z - e, 0); if (u < w && v < w) d = Math.min(d, Math.hypot(u, v) * GW / w); }
        for (const [a, b, s] of TREE_AT) if (Math.abs(a - x) < GW && Math.abs(b - z) < GW) d = Math.min(d, Math.hypot(a - x, b - z) * 3.4);
        return 1 - Math.max(0, d) / GW;
    };
    for (let j = 0, o = 0; j < gh; j++) for (let i = 0; i < gw; i++, o += 4) { gd[o] = 255 * edge(BOARD.x0 + (i + 0.5) / gw * BOARD.w, BOARD.z0 + (j + 0.5) / gh * BOARD.d); gd[o + 1] = 255 * dat(BOARD.x0 + (i + 0.5) / gw * BOARD.w, BOARD.z0 + (j + 0.5) / gh * BOARD.d); gd[o + 3] = 255; }
    U.uG.value = new THREE.DataTexture(gd, gw, gh); U.uG.value.magFilter = U.uG.value.minFilter = THREE.LinearFilter; U.uG.value.needsUpdate = true; U.uG.value.onUpdate = t => { t.image.data = null; t.onUpdate = null; };

    const p = [], n = []; for (let i = 0; i < 9; i++) { const a = i * 2.4, r = 0.1 + R() * 0.22, h = 0.55 + R() * 0.6, w = 0.045, X = Math.cos(a) * r, Z = Math.sin(a) * r; p.push(X - Math.sin(a) * w, 0, Z + Math.cos(a) * w, X + Math.sin(a) * w, 0, Z - Math.cos(a) * w, X * 2.6, h, Z * 2.6); for (let j = 0; j < 3; j++) n.push(0, 1, 0); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3));
    const PALE = new THREE.Color(1.55, 1.25, 1.5), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), Y = new THREE.Vector3(0, 1, 0), P = new THREE.Vector3(), S = new THREE.Vector3(), c = new THREE.Color(), at = []; for (let i = 0; i < 900000 && at.length < 9000; i++) { const x = BOARD.x0 + 20 + R() * (BOARD.w - 40), z = BOARD.z0 + 20 + R() * (BOARD.d - 40), o = ((z - BOARD.z0) * gh / BOARD.d | 0) * gw * 4 + ((x - BOARD.x0) * gw / BOARD.w | 0) * 4, e = gd[o] / 255; if (gd[o + 1] < 90 && e > 0.1 && e < 1 && R() < e * e * 0.4 && !busy(x, z, 0.8)) at.push([x, z, 0.4 + 0.6 * e]); }
    const co = new THREE.InstancedMesh(g, realize(new THREE.MeshStandardMaterial({ color: 0xc6d07e, side: THREE.DoubleSide }), KIND.plant), at.length); at.forEach(([x, z, e], i) => { const s = (0.6 + R() * 1.1) * e, v = 0.6 + R() * 0.6; co.setMatrixAt(i, M.compose(P.set(x, 0, z), Q.setFromAxisAngle(Y, R() * 6.283), S.set(s, s * (0.7 + R() * 0.6), s))); co.setColorAt(i, c.setRGB(v * (1.25 - 0.55 * e + R() * 0.25), v, v * 0.62).lerp(PALE, 0.35)); });
    co.frustumCulled = false; co.receiveShadow = true; co.visible = false; detailObjs.push(co); land.add(co);
}
