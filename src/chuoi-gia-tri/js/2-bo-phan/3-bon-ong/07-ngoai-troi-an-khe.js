const RUST = 0x74503e, RUSTR = 0x7f4c38, POND = 0x47423a, PONDB = 0x5d4d38;
setKind('rust', RUST, RUSTR, 0x86624f); setKind('liquid', POND, PONDB);

function rustTank(K, x, z, r, h, a0) {
    const cap = r * 0.2; K.add(G.cyl, LM(RUST), { p: [x, h / 2, z], s: [r, h, r] }); K.add(G.cone, LM(RUSTR), { p: [x, h + cap / 2, z], s: [r * 1.03, cap, r * 1.03] }); K.add(G.cyl, LM(C.concreteD), { p: [x, 0.25, z], s: [r + 0.7, 0.5, r + 0.7] });
    for (const t of [0.02, 0.34, 0.67, 0.98]) K.add(new THREE.TorusGeometry(r + 0.05, 0.13, 6, 72), LM(C.steelD), { p: [x, h * t + 0.2, z], r: [Math.PI / 2, 0, 0], edge: false }); for (let y = 1.8; y < h; y += 1.8) K.fine(ring(x, y, z, r * 1.002, 40));
    for (let k = 0; k < 20; k++) { const a = k / 20 * 6.283, c = Math.cos(a), s = Math.sin(a); K.rod([[x + c * r * 1.02, h + 0.12, z + s * r * 1.02], [x + c, h + cap + 0.05, z + s]], 0.07, C.steelD); }
    tube(K, [x, h + cap - 0.2, z], [x, h + cap + 1.4, z], 0.7, C.steel); K.add(G.cone, LM(C.steelD), { p: [x, h + cap + 1.7, z], s: [1.0, 0.6, 1.0], edge: false }); railRing(K, x, h + 0.1, z, r * 0.99, 1.1, 40); spiralStair(K, x, z, r, h, a0 || 0); tube(K, [x + r * 0.72, 0.9, z + r * 0.72], [x + r * 0.9 + 2, 0.9, z + r * 0.9 + 2], 0.4, C.steelD);
}

function precipitator(K, b) {
    const { x, z, w, d, h } = b, y0 = h * 0.26, y1 = h * 0.42, y2 = h * 0.86;
    for (const i of [-1, 0, 1]) for (const j of [-1, -0.33, 0.33, 1]) { bx(K, C.steelD, x + i * (w / 2 - 0.5), y1 / 2, z + j * (d / 2 - 0.6), 0.55, y1, 0.55, { edge: undefined }); bx(K, C.concrete, x + i * (w / 2 - 0.5), 0.35, z + j * (d / 2 - 0.6), 1.3, 0.7, 1.3); }
    for (const i of [-0.25, 0.25]) for (const j of [-0.36, -0.12, 0.12, 0.36]) { K.add(new THREE.CylinderGeometry(0.7072, 0.16, 1, 4, 1).rotateY(Math.PI / 4), LM(RUSTR), { p: [x + i * w, (y0 + y1) / 2 - 0.6, z + j * d], s: [w * 0.47, y1 - y0 + 1.2, d * 0.225] }); tube(K, [x + i * w, y0 - 2, z + j * d], [x + i * w, y0 - 0.6, z + j * d], 0.35, C.steel); }
    K.add(G.box, rib(C.silver, 1.1, 0.3, 0.5), { p: [x, (y1 + y2) / 2, z], s: [w, y2 - y1, d] }); for (let k = 0; k <= 5; k++) for (const s of [-1, 1]) bx(K, C.steelD, x + s * (w / 2 + 0.12), (y1 + y2) / 2, z - d / 2 + d * k / 5, 0.3, y2 - y1, 0.34); for (const y of [y1, (y1 + y2) / 2, y2]) bx(K, C.steel, x, y, z, w + 0.6, 0.3, d + 0.6);
    bx(K, 0x7c5c55, x, y2 + 0.5, z, w * 0.94, 0.9, d * 0.96, { edge: undefined }); for (const i of [-0.28, 0, 0.28]) for (const j of [-0.34, 0, 0.34]) { bx(K, i ? C.steel : C.offwhite, x + i * w, y2 + 1.7, z + j * d, 2.2, 1.6, 2.4, { edge: undefined }); insulator(K, x + i * w, y2 + 2.5, y2 + 3.5, z + j * d, 0.24, C.brick); }
    const a = w / 2, c = d / 2, y = y2 + 0.95; railing(K, [[x - a, y, z - c], [x + a, y, z - c], [x + a, y, z + c], [x - a, y, z + c], [x - a, y, z - c]], 1, 4);
    for (const s of [-1, 1]) K.add(new THREE.CylinderGeometry(0.7072, 0.26, 1, 4, 1).rotateY(Math.PI / 4).rotateX(-s * Math.PI / 2), rib(C.silver, 0.9, 0.2), { p: [x, (y1 + y2) / 2 + 0.6, z + s * (c + 1.9)], s: [w * 0.9, (y2 - y1) * 0.86, 3.8] });
    turned(K, x + a + 0.9, z, -Math.PI / 2, k => zigStair(k, 0, 0, y2 + 0.4));
}

function strakedStack(K, x, z, r, h) {
    stack(K, x, z, h, r, null, 0x9d8f80); const rAt = y => r + (r * 0.72 - r) * (y / h);
    for (let q = 0; q < 3; q++) { const p = []; for (let i = 0; i <= 42; i++) { const t = i / 42, y = h * (0.5 + 0.47 * t), a = q * 2.0944 + t * 11, R = rAt(y) + 0.16; p.push([x + Math.cos(a) * R, y, z + Math.sin(a) * R]); } K.rod(p, 0.12, C.steelD); }
}

function duct(K, a, b, s, c) { const D = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), L = D.length(); K.add(G.box, LM(c || C.silver), { p: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], q: new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), D.normalize()), s: [s, s, L] }); for (let t = 2; t < L - 1; t += 2.6) K.add(G.box, LM(C.steelD), { p: [a[0] + D.x * t, a[1] + D.y * t, a[2] + D.z * t], q: new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), D), s: [s + 0.24, s + 0.24, 0.2], edge: false }); }

function gallery(K, a, b, w, h, col) {
    const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], L = Math.hypot(dx, dz), an = Math.atan2(dz, dx), pi = Math.atan2(dy, L), len = Math.hypot(L, dy), nx = -dz / L, nz = dx / L, P = (t, s, v) => [a[0] + dx * t + nx * s, a[1] + dy * t + v, a[2] + dz * t + nz * s], M = P(0.5, 0, h / 2), T = P(0.5, 0, h + 0.15);
    K.add(G.box, clad(col || WHT), { p: M, r: [0, -an, pi], s: [len, h, w] }); K.add(G.box, LM(ROOF_L), { p: T, r: [0, -an, pi], s: [len + 0.3, 0.2, w + 0.7] }); K.add(G.box, LM(C.steelD), { p: P(0.5, 0, -0.25), r: [0, -an, pi], s: [len, 0.4, w * 0.8] });
    const n = Math.max(2, Math.round(len / 4)); for (let i = 0; i < n; i++) for (const s of [-1, 1]) K.add(G.box, LM(STRIP), { p: P((i + 0.5) / n, s * (w / 2 + 0.04), h * 0.6), r: [0, -an, pi], s: [len / n * 0.55, h * 0.26, 0.1], edge: false });
    const m = Math.max(1, Math.round(L / 14)); for (let i = 0; i <= m; i++) { const t = 0.03 + 0.94 * i / m, y = a[1] + dy * t - 0.4; if (y < 2) continue; const A = s => { const p = P(t, s * (w / 2 + y * 0.07), 0); return [p[0], 0.2, p[2]]; }, B = s => { const p = P(t, s * w * 0.42, 0); return [p[0], y, p[2]]; }; for (const s of [-1, 1]) { tube(K, A(s), B(s), 0.2, C.steelD); bx(K, C.concrete, A(s)[0], 0.35, A(s)[2], 1.2, 0.6, 1.2); } const mid = (p, q, u) => p.map((v, k) => v + (q[k] - v) * u); for (const [u, v] of [[0.1, 0.5], [0.5, 0.9]]) { tube(K, mid(A(-1), B(-1), u), mid(A(1), B(1), v), 0.09, C.steelD); tube(K, mid(A(1), B(1), u), mid(A(-1), B(-1), v), 0.09, C.steelD); } }
}

const FOAMS = [];
function pond(K, x0, x1, z0, z1, col, foam, seed) {
    const X = (x0 + x1) / 2, Z = (z0 + z1) / 2, w = x1 - x0, d = z1 - z0; K.add(G.box, LM(col), { p: [X, 0.36, Z], s: [w - 1, 0.42, d - 1], edge: false });
    for (const s of [-1, 1]) { bx(K, C.concrete, X, 0.5, Z + s * d / 2, w + 1.4, 1.0, 1.4, { edge: undefined }); bx(K, C.concrete, X + s * w / 2, 0.5, Z, 1.4, 1.0, d, { edge: undefined }); }
    if (!foam) return; const g = new THREE.PlaneGeometry(w - 1.4, d - 1.4).rotateX(-Math.PI / 2).translate(X, 0.6, Z), P = g.attributes.position, U2 = g.attributes.uv, n = P.count, c = new Float32Array(n * 4); for (let i = 0; i < n; i++) { U2.setXY(i, P.getX(i) / 74 + seed * 0.37, P.getZ(i) / 74 + seed * 0.61); c.set([1, 1, 1, foam], i * 4); } g.setAttribute('color', new THREE.BufferAttribute(c, 4)); FOAMS.push(g);
}
function pondFoam(parent) {
    const N = 256, cv = document.createElement('canvas'); cv.width = cv.height = N; const x = cv.getContext('2d'), im = x.createImageData(N, N), R = seeded(404), L = [4, 8, 16, 32, 64].map(n => ({ n, v: Float32Array.from({ length: n * n }, R) }));
    const at = ({ n, v }, a, b) => { const p = a * n, q = b * n, i = Math.floor(p), j = Math.floor(q), f = p - i, g = q - j, F = f * f * (3 - 2 * f), H = g * g * (3 - 2 * g), k = (u, w) => v[(w % n) * n + u % n]; return (k(i, j) * (1 - F) + k(i + 1, j) * F) * (1 - H) + (k(i, j + 1) * (1 - F) + k(i + 1, j + 1) * F) * H; };
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const a = i / N, b = j / N; let h = 0, w = 0.5; const wx = (a + 0.05 * at(L[1], a, b)) % 1, wy = (b + 0.05 * at(L[1], b, a)) % 1; for (const l of L) { h += at(l, wx, wy) * w; w *= 0.56; } const o = (j * N + i) * 4, t = at(L[4], a, b); im.data[o] = 214 - t * 34; im.data[o + 1] = 208 - t * 36; im.data[o + 2] = 192 - t * 40; im.data[o + 3] = Math.max(0, Math.min(255, h / 1.05 * 255)); }
    x.putImageData(im, 0, 0); const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.anisotropy = 4;
    const m = new THREE.MeshStandardMaterial({ map: tex, vertexColors: true, transparent: true, depthWrite: false, roughness: 0.95 });
    m.onBeforeCompile = sh => { sh.uniforms.uTime = U.uTime; sh.fragmentShader = 'uniform float uTime;\n' + sh.fragmentShader.replace('#include <map_fragment>', `{ vec2 u = vMapUv + uTime * vec2(.0011, .0006); vec4 a = texture2D(map, u), b = texture2D(map, u * 3.1 + .37); float k = 1. - vColor.a; diffuseColor.rgb *= a.rgb; diffuseColor.a = smoothstep(k, k + .12, a.a * .8 + b.a * .2) * .9; }`).replace('#include <color_fragment>', ''); };
    const o = new THREE.Mesh(mergeGeometries(FOAMS, false), m); o.receiveShadow = true; o.renderOrder = 1; parent.add(o); FOAMS.forEach(g => g.dispose()); FOAMS.length = 0;
}
