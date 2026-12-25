const gate = [-10, -9], uGate = { value: new THREE.Vector2(-10, -9) }, uTau = { value: 0 };
const taoKhuc = (n, vanh) => { const r = 0.0165, L = 0.19, p = [[0.0001, 0], [r * 0.95, 0.001], ...vanh ? [[r * 0.92, 0.062], [r * 1.07, 0.068], [r * 0.93, 0.076]] : [], [r * 0.94, L - 0.001], [0.0001, L]].map(a => new THREE.Vector2(a[0], a[1])), l = []; for (let i = 0; i < p.length - 1; i++) l.push(new THREE.LatheGeometry([p[i], p[i + 1]], n)); return mergeGeos(l).translate(0, -L / 2, 0); };
const billetGeo = taoKhuc(7, true), billetGeoX = taoKhuc(5, false);
const billetMat = new THREE.MeshStandardMaterial({ roughness: 0.55 });
billetMat.onBeforeCompile = s => { Object.assign(s.uniforms, SOU);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vLP; varying float vEnd,vRn;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvLP=position; vEnd=abs(normal.y); vRn=fract(sin(float(gl_InstanceID)*12.9898)*43758.5453);');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vLP; varying float vEnd,vRn;' + NOISE_A).replace('#include <color_fragment>', `
      float y=vLP.y+.095, a=atan(vLP.z,vLP.x), st=vn2(vec2(a*9.+vRn*50.,y*14.)), bl=vn2(vec2(a*1.5+vRn*90.,y*22.));
      vec3 c=mix(vec3(.42,.42,.14),vec3(.56,.46,.17),vRn); c=mix(c,vec3(.30,.13,.10),smoothstep(.45,.9,fract(vRn*7.3)*.7+bl*.5)*.8); c*=.82+.3*st;
      c=mix(c,vec3(.72,.71,.61),(smoothstep(.040,.048,y)-smoothstep(.060,.064,y))*.5+smoothstep(.62,.8,bl)*.22); c=mix(c,vec3(.22,.15,.08),smoothstep(.063,.066,y)-smoothstep(.071,.074,y));
      if(vEnd>.9){ float r=length(vLP.xz)/.0165; c=mix(vec3(.93,.87,.62),vec3(.80,.74,.42),smoothstep(.75,.92,r)); c*=.86+.2*step(.55,vn2(vLP.xz*1500.)); }
      diffuseColor.rgb=c;`).replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nif(vEnd>.9) roughnessFactor=.28;');
};
const PER = 34, VK = 26, billets = new THREE.InstancedMesh(billetGeo, billetMat, PER * VK); billets.castShadow = billets.receiveShadow = true; billets.frustumCulled = false; scene.add(billets);
const ED = new THREE.Vector3(Math.cos(EL.yaw), 0, -Math.sin(EL.yaw)), EZ = new THREE.Vector3(Math.sin(EL.yaw), 0, Math.cos(EL.yaw));
const TF = 0.52, sJoin = 0.42;
const _q2 = new THREE.Quaternion(), _q3 = new THREE.Quaternion(), _ax = new THREE.Vector3(), _w = new THREE.Vector3();
const qBelt = a => _q3.setFromEuler(_e.set(0, EL.yaw, 0)).multiply(_q2.setFromEuler(new THREE.Euler(0, 0, a)));
let binTop = () => 2;
function moveBillets(tau, trainX) {
    const v = EL.v, tT = (BELT.L - sJoin) / v, k1 = Math.ceil(((tau + 1.3) * v) / FP), end = BELT.top(BELT.L), a1 = Math.atan2(end.s, end.c);
    for (let n = 0; n < VK; n++) {
        const k = k1 - n, m = ((k % VK) + VK) % VK, tk = k * FP / v;
        const tj = tk + sJoin / v;
        for (let j = 0; j < PER; j++) {
            const id = m * PER + j, r1 = hash(k, j), r2 = hash(k, j + 40), r3 = hash(k, j + 80), r4 = hash(k, j + 120), tl = tj - 0.04 - 0.32 * r1, tb = tl - TF - 0.06 * r2;
            let ok = tau > tb && !(tb > gate[0] && tb < gate[1]);
            if (ok) {

                const lay = j % 4, ds = 0.04 + 0.32 * r2 * (1 - lay * 0.22), h = 0.028 + lay * 0.036 + 0.02 * r3, zz = (r1 - 0.5) * 0.58, yawB = (r4 - 0.5) * 2.4;
                const land = [lerp(-0.22, 0.24, r2), 0.60 + 0.16 * r3 + 0.05 * lay, (r1 - 0.5) * 0.6];
                if (tau < tl) {
                    const T = tl - tb, t = tau - tb, x0 = CH.x - 0.16, y0 = CH.y + 0.05 + (r3 - 0.5) * 0.1, z0 = (r4 - 0.5) * 0.66;
                    _w.set(EL.x, 0, 0).addScaledVector(ED, land[0]).addScaledVector(EZ, land[2]); const vy = (land[1] - y0 + 4.905 * T * T) / T, f = t / T;
                    _p.set(lerp(x0, _w.x, f), y0 + vy * t - 4.905 * t * t, lerp(z0, _w.z, f));
                    _q.setFromAxisAngle(_ax.set(r1 - 0.5, r2 - 0.5, r3 - 0.5).normalize(), t * (9 + 10 * r4)).multiply(_q2.setFromEuler(_e.set(0, 0, 1.5708 + CH.a)));
                } else if (tau < tj + tT) {
                    const s = clamp(sJoin + (tau - tj) * v, 0, BELT.L), g = smooth((tau - tj + 0.02) / 0.22), sp = Math.min(s + ds, BELT.L), b = BELT.top(sp), a = Math.atan2(b.s, b.c), jig = Math.sin(tau * 31 + r1 * 40) * 0.0025;
                    const lx = b.x - b.s * (h + jig), ly = b.y + b.c * (h + jig), x = lerp(land[0], lx, g), y = lerp(land[1], ly, g), z = lerp(land[2], zz, g);
                    _p.set(EL.x, y, 0).addScaledVector(ED, x).addScaledVector(EZ, z);
                    qBelt(a * g); _q.copy(_q3).multiply(_q2.setFromEuler(_e.set(1.5708 + (r3 - 0.5) * 0.35, 0, yawB, 'YXZ')));
                } else {
                    const t = tau - tj - tT, xr = Math.min(ds, 0.2), px = end.x + xr + 0.24 * (1 - Math.exp(-t / 0.24)) * v * (0.7 + 0.5 * r1), py = end.y + h + (end.s * v) * t - 4.905 * t * t;
                    _p.set(EL.x, py, 0).addScaledVector(ED, px).addScaledVector(EZ, zz + (r4 - 0.5) * 0.7 * t);
                    const g = binTop(_p.x - trainX, _p.z - TZ) + 0.015; if (_p.y < g) { _p.y = g; if (t > 1.5) ok = false; }
                    qBelt(a1 - Math.min(t, 0.62) * (4 + 5 * r3)); _q.copy(_q3).multiply(_q2.setFromEuler(_e.set(1.5708 + (r3 - 0.5) * 0.35, 0, yawB + Math.min(t, 0.62) * 3 * (r2 - 0.5), 'YXZ')));
                }
            }
            if (ok) _m.compose(_p, _q, _s1); else _m.makeScale(0, 0, 0).setPosition(0, -9, 0);
            billets.setMatrixAt(id, _m);
        }
    }
    billets.instanceMatrix.needsUpdate = true;
}

const HEAPN = 2900, moundY = (x, z) => 0.40 * Math.exp(-(x * x) / 2.4 - (z * z) / 0.62) + 0.05 * Math.sin(x * 3.1 + 1) * Math.cos(z * 4.3) - 0.10 * Math.pow(Math.abs(z) / BIN.hz, 3);
const heapMat = new THREE.MeshStandardMaterial({ roughness: 0.8, map: canvasTex(1024, 512, (x, w, h) => {
    const R = rng(3); x.fillStyle = '#2a1f10'; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 5200; i++) { const k = i / 5200, L = 41, t = 7.4; x.save(); x.translate(R() * w, R() * h); x.rotate(R() * 6.28); const g = x.createLinearGradient(0, -t / 2, 0, t / 2), c = [[150, 150, 66], [168, 142, 70], [122, 78, 58], [138, 146, 60]][R() * 4 | 0], m = 0.3 + 0.6 * k; g.addColorStop(0, `rgb(${c.map(v => v * m | 0)})`); g.addColorStop(0.35, `rgb(${c.map(v => v * m * 1.25 | 0)})`); g.addColorStop(1, `rgb(${c.map(v => v * m * 0.45 | 0)})`); x.fillStyle = g; x.fillRect(-L / 2, -t / 2, L, t); x.fillStyle = `rgba(226,214,160,${m})`; x.fillRect(L / 2 - 2, -t / 2, 2.5, t); x.fillStyle = 'rgba(40,26,12,.7)'; x.fillRect(-4, -t / 2, 1.6, t); x.restore(); }
}) });
for (const tr of trains) {
    const g = new THREE.Group(), R = rng(tr === trains[0] ? 5 : 6), m = new THREE.InstancedMesh(billetGeo, billetMat, HEAPN); m.castShadow = m.receiveShadow = true; m.frustumCulled = false;
    for (let i = 0; i < HEAPN; i++) { const x = (R() * 2 - 1) * (BIN.hx - 0.1), z = (R() * 2 - 1) * (BIN.hz - 0.09); m.setMatrixAt(i, _m.compose(_p.set(x, moundY(x, z) - 0.01 - R() * 0.05, z), _q.setFromEuler(_e.set(1.5708 + (R() - 0.5) * 0.9, 0, R() * 6.283, 'YXZ')).premultiply(_q2.setFromEuler(new THREE.Euler(0, 0, 0))), _s1)); }
    const bg = new THREE.PlaneGeometry(BIN.hx * 2 - 0.04, BIN.hz * 2 - 0.04, 40, 20).rotateX(-Math.PI / 2), p = bg.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, moundY(p.getX(i), p.getZ(i)) - 0.045); bg.computeVertexNormals();
    const base = new THREE.Mesh(bg, heapMat); base.receiveShadow = true; g.add(m, base); tr.M.add(g); tr.heap = g; tr.dong = m; tr.level = 0;
}
const setLevel = (tr, f) => { tr.level = f; tr.heap.visible = f > 0.015; tr.heap.position.y = lerp(BIN.y0 - 0.55, BIN.top - 0.30, f); };
binTop = (x, z) => { const tr = trains[cur], y = tr.heap.position.y + tr.M.position.y + (Math.abs(x) < BIN.hx && Math.abs(z) < BIN.hz ? moundY(x, z) : -9); return Math.max(y, BIN.y0); };
let cur = 0;
