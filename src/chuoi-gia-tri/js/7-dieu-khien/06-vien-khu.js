const VIEN = { khu: [], on: -1, ve: -1, a: 0, cx: 0, cy: 0, co: false, moi: false, cu: new THREE.Matrix4(), canh: null, anh: null, hop: Array.from({ length: 14 }, () => new THREE.Vector4()), hopY: Array.from({ length: 14 }, () => new THREE.Vector2()) };
{
    const hop = (b, le = 1.5) => [b.x, b.z, b.w + le * 2, b.d + le * 2, (b.h || 8) + (b === AK.caoNam ? 13 : 7)], nen = b => [[b.x - b.w / 2, b.z - b.d / 2], [b.x + b.w / 2, b.z - b.d / 2], [b.x + b.w / 2, b.z + b.d / 2], [b.x - b.w / 2, b.z + b.d / 2]];
    const tron = ([tx, tz, r, h], le) => [...ak(tx, tz), (r + le) * 2, (r + le) * 2, h + 3], them = {
        3: [tron(AK_OLDSTACK.slice(0, 2).concat(1.3, 30), 1.6), [ak(AK_OLDSTACK[0], 0)[0] + 9, ak(0, AK_OLDSTACK[1])[1] - 0.5, 8, 8, 14]],
        7: AK_TANKS.map(q => tron(q, 1.2)),
        10: [0, 1].flatMap(i => { const l = [AK.lo1, AK.lo2][i], e = [AK.bui1, AK.bui2][i], s = AK_STACKS[i], z = ak(0, s[1])[1], z0 = l.z + l.d / 2; return [[...hop(l, 3.6), l.h - 4], [e.x, (z0 + z) / 2, 10, z - z0, 21], tron(s, 2.4)]; }),
        15: [[107, 168, 19, 19, 16], [107, 196, 19, 19, 16], [90, 137, 50, 8, 9], [84, 120, 24, 8, 9], [84, 178.5, 9.4, 55, 9]]
    };
    const phang = { 1: [nen(AK.baiXe)], 13: [nen(AK.san220)], 14: [nen(AK.congVien)], 15: [...HO_LANG, nen({ x: 98, z: 92.5, w: 20, d: 17 }), nen({ x: 70, z: 104.7, w: 17, d: 39 })] };
    for (const [n, , , , keys] of ZONES) VIEN.khu.push({ n, hop: [...(phang[n] ? [] : keys.filter(k => k !== 'nhaXam').map(k => hop(AK[k], n === 10 ? 0.7 : k === 'dongBa' ? 4 : k === 'cao' ? 2.6 : 1.5))), ...(them[n] || [])], nen: phang[n] || [] });

    for (const k of ['nhaXam', 'hoaNghiem', 'khoiTrang', 'nhaDieuHanh', 'nhaXe', 'nhaDoA', 'nhaDoB']) VIEN.khu.push({ n: 0, hop: [hop(AK[k])], nen: [] }); VIEN.khu.push({ n: 0, hop: [], nen: [nen(AK.vuonCay)] });
}
function vienChon() {
    const b = dom.getBoundingClientRect(); if (!b.width) return -1; panRay.setFromCamera(pointerNdc.set((VIEN.cx - b.left) / b.width * 2 - 1, 1 - (VIEN.cy - b.top) / b.height * 2), camera);
    const { origin: o, direction: d } = panRay.ray; let gan = 1e9, k = -1;
    VIEN.khu.forEach((z, i) => {
        for (const [x, zz, w, s, h] of z.hop) { let t0 = 0, t1 = 1e9; for (const [p, v, a, c] of [[o.x, d.x, x - w / 2, x + w / 2], [o.y, d.y, 0, Math.max(1, h - 5)], [o.z, d.z, zz - s / 2, zz + s / 2]]) { const u = (a - p) / v, q = (c - p) / v; t0 = Math.max(t0, Math.min(u, q)); t1 = Math.min(t1, Math.max(u, q)); } if (t0 < t1 && t0 < gan) { gan = t0; k = i; } }
        const t = (0.4 - o.y) / d.y, x = o.x + d.x * t, q = o.z + d.z * t; if (t > 0 && t < gan) for (const P of z.nen) { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if (P[i][1] > q !== P[j][1] > q && x < (P[j][0] - P[i][0]) * (q - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) c = !c; if (c) { gan = t; k = i; } }
    });
    return k;
}

function vienDung() {
    const V = VIEN, s = V.canh = new THREE.Scene(); s.matrixWorldAutoUpdate = false; V.luoi = [];
    V.vl = new THREE.ShaderMaterial({ side: THREE.DoubleSide, depthTest: false, depthWrite: false, uniforms: { B: { value: V.hop }, Y: { value: V.hopY }, N: { value: 0 } },
        vertexShader: `varying vec3 vP; void main(){ vec4 w = vec4(position, 1.);
        #ifdef USE_INSTANCING
          w = instanceMatrix * w;
        #endif
        w = modelMatrix * w; vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
        fragmentShader: `varying vec3 vP; uniform vec4 B[14]; uniform vec2 Y[14]; uniform int N; void main(){ if (vP.y < .5) discard; bool c = false; for (int i = 0; i < 14; i++) { if (i >= N) break; vec2 q = abs(vP.xz - B[i].xy); if (q.x < B[i].z && q.y < B[i].w && vP.y > Y[i].x && vP.y < Y[i].y) c = true; } if (!c) discard; gl_FragColor = vec4(1.); }` });
    const dong = new Set(movers.map(m => m.o)); for (const g of [gStage[1], gStage[3]]) g.traverse(o => {
        if (!o.isMesh || dong.has(o) || o.userData.live) return; const m = o.material; if (!m.isMeshStandardMaterial || m.alphaTest > 0 || m.alphaMap || m.transparent && !SHEER.has(m)) return;
        let q; if (o.isInstancedMesh) { q = new THREE.InstancedMesh(o.geometry, V.vl, 1); q.instanceMatrix = o.instanceMatrix; q.count = o.count; q.frustumCulled = false; } else { q = new THREE.Mesh(o.geometry, V.vl); q.frustumCulled = o.frustumCulled; }
        q.matrixAutoUpdate = false; q.matrixWorld.copy(o.matrixWorld); s.add(q); V.luoi.push([q, o]);
    });
    const tr = new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide, depthTest: false, depthWrite: false, toneMapped: false });
    for (const z of V.khu) z.mat = z.nen.map(P => { const q = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape(P.map(p => new THREE.Vector2(p[0], -p[1])))).rotateX(-Math.PI / 2).translate(0, 0.4, 0), tr); q.visible = false; s.add(q); return q; });
    V.anh = new THREE.WebGLRenderTarget(4, 4, { format: THREE.RedFormat, depthBuffer: false });

    V.net = new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, toneMapped: false, uniforms: { M: { value: V.anh.texture }, R: { value: new THREE.Vector2() }, A: { value: 0 } }, vertexShader: 'varying vec2 vU; void main(){ vU = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }',
        fragmentShader: `varying vec2 vU; uniform sampler2D M; uniform vec2 R; uniform float A; void main(){ float c = texture2D(M, vU).r, w = c, g = 0., n = 0.; for (int i = 0; i < 16; i++) { float a = float(i) * .392699; vec2 d = vec2(cos(a), sin(a)) * R; w = max(w, max(texture2D(M, vU + d).r, texture2D(M, vU + d * .5).r)); float u = texture2D(M, vU + d * 1.6).r, v = texture2D(M, vU + d * 2.3).r; g += max(u, v * .6); n += step(.5, max(u, v)); }
          float l = w * (1. - c) * (1. - smoothstep(12.5, 14., n)), k = (1. - w) * min(1., g / 7.) * .42, f = c * .1, o = l + k + f; gl_FragColor = vec4(vec3((l + f) / max(o, 1e-4)), o * A); }` });
    V.man = new THREE.Scene(); const t = new THREE.Mesh(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)), V.net); t.frustumCulled = false; V.man.add(t); V.mc = new THREE.Camera(); V.co_ = new THREE.Vector2();
}

function vienStep(dt) {
    const V = VIEN, dich = !V.cu.equals(camera.matrixWorld) || V.zoom !== camera.zoom;
    if (dragMode || !V.co) V.on = -1; else if (V.moi || dich) V.on = vienChon();
    V.moi = false; V.cu.copy(camera.matrixWorld); V.zoom = camera.zoom;
    let doi = dich; if (V.on >= 0 && V.on !== V.ve) { V.ve = V.on; V.a = Math.min(V.a, 0.35); doi = true; }
    V.a += ((V.on >= 0 ? 1 : 0) - V.a) * Math.min(1, dt * 14); if (V.on < 0 && V.a < 0.02) { V.a = 0; V.ve = -1; return; } if (V.ve < 0) return;
    if (!V.canh) vienDung(); renderer.getDrawingBufferSize(V.co_); if (V.anh.width !== V.co_.x || V.anh.height !== V.co_.y) { V.anh.setSize(V.co_.x, V.co_.y); doi = true; }
    const lan = renderer.shadowMap.needsUpdate, tu = renderer.autoClear; renderer.shadowMap.needsUpdate = false;
    if (doi) {
        const z = V.khu[V.ve]; V.khu.forEach((q, i) => q.mat.forEach(m => { m.visible = i === V.ve; })); z.hop.forEach(([x, q, w, s, h, y = 0], i) => { V.hop[i].set(x, q, w / 2, s / 2); V.hopY[i].set(y, h); }); V.vl.uniforms.N.value = z.hop.length; for (const [q, o] of V.luoi) q.visible = z.hop.length > 0 && o.visible;
        const mau = renderer.getClearColor(new THREE.Color()), am = renderer.getClearAlpha(); renderer.setRenderTarget(V.anh); renderer.setClearColor(0, 0); renderer.clear(); renderer.render(V.canh, camera); renderer.setRenderTarget(null); renderer.setClearColor(mau, am);
    }
    const r = 2.5 * renderer.getPixelRatio(); V.net.uniforms.R.value.set(r / V.co_.x, r / V.co_.y); V.net.uniforms.A.value = V.a; renderer.autoClear = false; renderer.render(V.man, V.mc); renderer.autoClear = tu; renderer.shadowMap.needsUpdate = lan;
}
dom.addEventListener('pointermove', e => { if (e.pointerType === 'touch') return; VIEN.cx = e.clientX; VIEN.cy = e.clientY; VIEN.co = VIEN.moi = true; });
dom.addEventListener('pointerleave', e => { if (e.pointerType !== 'touch') VIEN.co = false; });

{ let x = 0, y = 0; dom.addEventListener('pointerdown', e => { x = e.clientX; y = e.clientY; }); dom.addEventListener('pointerup', e => { if (e.pointerType !== 'touch' || Math.hypot(e.clientX - x, e.clientY - y) > 8) return; VIEN.cx = e.clientX; VIEN.cy = e.clientY; VIEN.co = VIEN.moi = true; }); }
