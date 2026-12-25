const DAT = [[-149, -134, -58, 38], [-149, -134, -366, -204], [-136, -122.5, roadZe, arcZc], [-124, -119.5, -156, -56]];
function publicRoad(K) {
    const z0 = roadZe, z1 = arcZc, L = z1 - z0, zm = (z0 + z1) / 2, X = roadXv, w = roadW; K.add(G.box, LM(C.road), { p: [X, 0.07, zm], s: [w, 0.14, L], edge: false });
    for (const s of [-1, 1]) {
        bx(K, C.roadD, X + s * w * 0.25, 0.1, zm, w * 0.14, 0.09, L, { edge: false }); K.fine([[X + s * (w / 2 - 0.55), 0.15, z0], [X + s * (w / 2 - 0.55), 0.15, z1]]);
        { const p = [[X + s * w / 2, 0.135, z0], [X + s * w / 2, 0.135, z1], [X + s * (w / 2 + 1.5), 0.0, z1], [X + s * (w / 2 + 1.5), 0.0, z0]]; quad(K, C.soil, ...(s > 0 ? p : p.reverse())); }
    }
    for (let z = z0 + 5; z < z1 - 3; z += 9) if (z < CONG.z0 - 4 || z > CONG.z1) bx(K, C.white, X, 0.146, z + 2.25, 0.2, 0.012, 4.5, { edge: false });

    for (const [a, b, e] of [[CONG.z0, CONG.z1, 6], [-172.5, -161.5, 4]]) { quad(K, NHUA, [X + w / 2 - 0.1, 0.147, a - e], [X + w / 2 - 0.1, 0.147, b + e], [gx(-5) + 0.4, 0.155, b], [gx(-5) + 0.4, 0.155, a]); K.fine([[-119.6, 0.16, a - e * 0.5], [-119.6, 0.16, b + e * 0.5]]); }
}

function caneGateway(K) {
    const X = CONG.tuong, { z0, z1 } = CONG, WL = 0xd9d3c2, zg = -80.2; for (const [a, b] of [[44, z1 + 0.6], [z0 - 0.6, -161.6], [-183, roadZe]]) wallFence(K, [X, a], [X, b], 2.1, WL);
    for (const z of [z0 - 0.3, z1 + 0.3]) { bx(K, C.cBlue, X, 1.9, z, 1.3, 3.8, 1.3, { edge: undefined }); bx(K, C.concrete, X, 0.35, z, 1.6, 0.5, 1.6); bx(K, C.concrete, X, 3.9, z, 1.7, 0.2, 1.7); }
    K.print(FACE, sign('cong-mia', g => { g.back('#1f5f9c'); g.text('CỔNG NHẬN MÍA', -20, '#ffffff', 56); g.text('XE CHỜ GỌI SỐ TRƯỚC KHI VÀO CÂN', 34, '#dfeaf4', 25); }), { p: [X - 0.16, 1.55, z1 + 6.2], r: [0, -Math.PI / 2, 0], s: [8.4, 1.8, 1] });
    bx(K, C.concrete, X - 0.4, 0.2, zg, 5.2, 0.24, 2.6, { edge: undefined }); K.add(G.box, LM(C.offwhite), { p: [X, 1.6, zg], s: [3.4, 2.6, 2.0] }); K.add(G.box, LM(C.roofD), { p: [X, 3.0, zg], s: [4.6, 0.2, 3.0] }); for (const s of [-1, 1]) bx(K, C.glass, X, 1.9, zg + s * 1.02, 2.4, 1.1, 0.06); bx(K, C.glass, X - 1.72, 1.9, zg, 0.06, 1.1, 1.4); worker(K, X - 2.6, 0.32, zg - 0.4, 1.2, C.cBlue);
    for (const [z, s, L] of [[zg - 1.7, -1, 9.6], [zg + 1.9, 1, 11.5]]) { bx(K, C.cYel, X - 1.4, 0.75, z, 0.5, 1.2, 0.5, { edge: undefined }); const t = s < 0 ? 1.22 : 1.1, c = Math.cos(t), v = Math.sin(t); for (let i = 0; i < 8; i++) { const a = i * L / 8, b = (i + 1) * L / 8; tube(K, [X - 1.4, 1.25 + a * v, z + s * a * c], [X - 1.4, 1.25 + b * v, z + s * b * c], 0.075, i % 2 ? C.cRed : C.sugar); } }
    const R = seeded(23); for (let z = 40; z > -56; z -= 5.2) tree(K, -119.2 + (R() - 0.5) * 1.6, z + (R() - 0.5) * 1.8, 0.8 + R() * 0.55); for (let z = -108; z > -158; z -= 9) tree(K, -117.6, z, 0.62 + R() * 0.2); for (let z = -190; z > -370; z -= 9.5) tree(K, -119.4 + (R() - 0.5) * 1.4, z + (R() - 0.5) * 3, 0.85 + R() * 0.5);
    for (const z of [30, -18, -110, -205, -262, -320]) { tube(K, [X - 1.3, 0, z], [X - 1.3, 9.4, z], 0.12, C.steel); tube(K, [X - 1.3, 9.3, z], [X - 4.4, 9.9, z], 0.07, C.steel); bx(K, C.steelD, X - 4.6, 9.86, z, 1.0, 0.16, 0.42, { edge: false }); bx(K, C.concrete, X - 1.3, 0.2, z, 0.7, 0.4, 0.7, { edge: false }); }
}

const XE_CHO = (() => {
    const L = [], R = seeded(59), P = Math.PI, day = (z0, z1, q) => { for (let z = z0; z > z1; z -= 5.62) { if (R() < q) continue; L.push([-142 + (R() - 0.5) * 0.9, z, P - 0.68 + (R() - 0.5) * 0.05, 0.03]); } };
    day(33, -57, 0.06); day(-210, -360, 0.12);
    for (const z of [-111, -128.5, -146]) L.push([-121.7, z + R() * 1.6, P / 2 - 0.02, 0.02, 0]);
    for (const x of [-88.6, -92.4, -96.2, -100]) for (const z of [6.2, -13.2]) L.push([x + (R() - 0.5) * 0.12, z + (R() - 0.5) * 1.6, P / 2]); for (const x of [-88.6, -92.4]) L.push([x, -31 + R(), P / 2]);
    for (const [x, z] of [[-33, 26.4], [-34, 30.6], [-32, -41.5], [-15.5, -41.8], [-33, -45.8], [-16.2, -46], [-31, -50.1], [-14, -50.4], [-32.5, -54.4]]) L.push([x + (R() - 0.5), z, R() < 0.4 ? P : 0]);
    for (const [x, z] of [[-49.6, -59], [-52.2, -65], [-54.8, -71]]) L.push([x, z, -0.5]);
    for (const [i, z] of YARD.zb.entries()) L.push([2 * YARD.xc - YARD.xh + 8.8, z + (i ? 0.1 : -0.1), 0, 0.41]); L.push([CONG.x, CONG.zj, 0]);
    return L;
})();

const vetMo = sh => { sh.fragmentShader = sh.fragmentShader.replace('#include <roughnessmap_fragment>', 'diffuseColor.a *= smoothstep(.34, .74, texture2D(uN, vWP.xz / 23.).r * .55 + texture2D(uN, vWP.zx / 5.1).g * .45);\n#include <roughnessmap_fragment>'); }; vetMo.key = 'vet';
function vetBanh(parent) {
    const p = [], ix = [], R = seeded(71);
    for (const rt of doan.routes) for (const lech of [0, 0.12, 0.5, -0.45, -0.9]) for (const s of [-1.42, 1.42]) {
        let on = false; const q = lech + (R() - 0.5) * 0.3, W2 = 0.24 + R() * 0.14;
        for (let i = 0; i < rt.rows.length; i += 1) {
            const [, x, z, a] = rt.rows[i], tren = x > -124.5 && !PITS.some(b => x > b[0] - 7 && x < b[1] + 7 && z > b[2] - 0.5 && z < b[3] + 0.5 && b[1] - b[0] > 12) && !(x < -84 && x > -104 && Math.abs(z - CONG.zi) < 2); if (!tren) { on = false; continue; }
            const nx = Math.sin(a), nz = Math.cos(a), k = p.length / 3; for (const o of [-W2, W2]) p.push(x + nx * (s + q + o), 0.176, z + nz * (s + q + o)); if (on) ix.push(k - 2, k - 1, k, k - 1, k + 1, k); on = true;
        }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(p.map((v, i) => i % 3 === 1 ? 1 : 0), 3)); g.setIndex(ix);
    const m = new THREE.Mesh(g, realize(new THREE.MeshStandardMaterial({ color: 0x5a4632, transparent: true, opacity: 0.3, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 }), KIND.soil, vetMo)); m.receiveShadow = true; m.userData.live = true; parent.add(m);
}
