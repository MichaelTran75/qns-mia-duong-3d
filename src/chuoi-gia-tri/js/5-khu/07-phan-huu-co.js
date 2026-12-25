function windrow(K, x0, x1, z, w, h, col, seed) {
    const nx = 60, nz = 14, p = [], ix = [], P = (i, j) => {
        const u = i / nx, v = j / nz * 2 - 1, e = Math.min(1, Math.min(u, 1 - u) * 9), n = noise2(u * 22 + seed, v * 3 + seed * 1.7) - 0.5;
        return [x0 + (x1 - x0) * u, 0.16 + Math.max(0.02, h * Math.sqrt(e) * Math.pow(Math.max(0, 1 - Math.abs(v) * 0.98), 0.8) * (1 + n * 0.22)), z + v * w * (0.75 + 0.25 * e) + n * 0.4];
    };
    for (let i = 0; i <= nx; i++) for (let j = 0; j <= nz; j++) p.push(...P(i, j)); for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { const a = i * (nz + 1) + j, b = a + nz + 1; ix.push(a, a + 1, b, b, a + 1, b + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); K.add(g, LM(col), { edge: false });
    const row = (j, m) => { const q = []; for (let i = 0; i <= nx; i++) { const t = P(i, j); t[1] += 0.05; q.push(t); } K[m](q); }; row(0, 'line'); row(nz, 'line'); row(nz / 2, 'fine'); row(4, 'fine'); row(nz - 4, 'fine');
    const R = rng(seed + 3); for (let i = 0; i < 90; i++) { const t = P(Math.floor(R() * nx), Math.floor(R() * nz)); K.add(G.rock, LM(R() > 0.6 ? C.compost : C.mudD), { p: [t[0], t[1] + 0.05, t[2]], r: [R() * 3, R() * 3, 0], s: [0.24, 0.18, 0.24], edge: false, lod: true }); }
}

function compostTurner() {
    const K = new Kit(), Y = C.cYel; for (const s of [-1, 1]) { bx(K, Y, 0, 2.3, s * 4.1, 5.6, 1.5, 1.1); for (const x of [-1.9, 1.9]) { K.add(G.cyl, LM(C.dark), { p: [x, 0.95, s * 4.2], r: [Math.PI / 2, 0, 0], s: [0.95, 0.8, 0.95] }); K.add(G.cyl12, LM(C.silver), { p: [x, 0.95, s * 4.65], r: [Math.PI / 2, 0, 0], s: [0.45, 0.1, 0.45], edge: false }); } }
    bx(K, Y, -0.3, 4.4, 0, 3.4, 1.3, 9.2); bx(K, C.steelD, -1.4, 5.3, 2.2, 2.4, 0.6, 3.0); for (let i = 0; i < 6; i++) K.fine([[-2.4 + i * 0.4, 5.62, 0.8], [-2.4 + i * 0.4, 5.62, 3.6]]); tube(K, [-2.2, 5.4, 3.2], [-2.2, 7.0, 3.2], 0.16, C.dark);
    bx(K, C.glass || C.cBlue, 0.5, 6.0, -2.4, 1.9, 1.9, 2.0); bx(K, C.white, 0.5, 7.05, -2.4, 2.2, 0.2, 2.3); tube(K, [0.9, 1.5, -3.6], [0.9, 1.5, 3.6], 0.28, C.steelD); for (let i = 0; i < 16; i++) { const a = i * 0.9; tube(K, [0.9, 1.5, -3.4 + i * 0.45], [0.9 + Math.cos(a) * 0.95, 1.5 + Math.sin(a) * 0.95, -3.4 + i * 0.45], 0.07, C.steel); }
    const g = new THREE.Group(); K.flush(g); return g;
}
{
    const K = new Kit(), g = gStage[1]; padGrid(K, -4, -1, 2, 4, SAN);
    [[92, C.mud, 3], [103, C.mudD, 5], [114, C.compost, 8]].forEach(([z, c, s]) => windrow(K, -76, -31, z, 3.4, 2.7, c, s));
    pile(K, -67, 136, 7.4, 4.8, C.mud, 34, C.mudD); pile(K, -48.5, 138.5, 6.0, 3.8, C.ash, 34, C.ash);
    openShed(K, 0, 99, 40, 24, 9, C.leafD); sacks(K, -11, 99, 4, 5, 3, 0xcdbf8e); sacks(K, 3, 99, 4, 5, 3, 0xb9c08a); sacks(K, 14, 99, 3, 5, 2, 0xcdbf8e);
    conveyor(K, -31, 126, 1.6, -21, 126, 5.0, 2.2, C.silver, 'shred'); rotaryDryer(K, -11, 126, 13, 1.7); conveyor(K, -1.5, 126, 1.6, 9, 126, 5.2, 2.2, C.silver, 'shred'); hopper65(K, 11.5, 126); sacks(K, 11, 138, 3, 3, 2, 0xb9c08a);
    for (const [x, z, s] of [[22, 146, 0.8], [-77, 82.5, 0.7], [21, 82.5, 0.75]]) tree(K, x, z, s);
    arrowTo(K, [-31, 67], [-31, 87], 3.4, C.fLoop, true);
    const w = 3.4, X = gxVao(-9) - 17.5, Z = 115, c = LM(C.fLoop); K.add(G.box, c, { p: [(X - 82) / 2, 0.115, Z], s: [-82 - X + w, 0.03, w], edge: false }); K.add(G.box, c, { p: [X, 0.115, (Z + 72) / 2], s: [w, 0.03, Z - 72], edge: false });
    arrow(K, X, 72, Math.PI / 2, 24, w, C.fLoop, true);
    K.flush(g);
    const t = compostTurner(); t.position.set(-60, 0.16, 103); g.add(t); movers.push({ o: t, k: 'shuttle', x0: -72, x1: -36, z: 103, sp: 1.6, p: 0 });
    const ld = makeLoader(); ld.position.set(-40, 0.18, 126); g.add(ld); movers.push({ o: ld, k: 'shuttle', x0: -58, x1: -38, z: 126, sp: 4, p: 3 });
}

function hopper65(K, x, z) { bx(K, C.offwhite, x, 5.6, z, 4.2, 2.2, 4.2); K.add(G.cone, LM(C.silver), { p: [x, 3.6, z], r: [Math.PI, 0, 0], s: [2.0, 2.2, 2.0] }); for (const a of [-1, 1]) for (const b of [-1, 1]) tube(K, [x + a * 1.9, 0.2, z + b * 1.9], [x + a * 1.9, 4.6, z + b * 1.9], 0.18, C.steelD); }
