const blades = (k, c, n, r0, r1, chord, tilt, y) => { for (let i = 0; i < n; i++) k.add(G.box, LM(c), { p: [Math.cos(i / n * 6.28319) * (r0 + r1) / 2, y || 0, -Math.sin(i / n * 6.28319) * (r0 + r1) / 2], q: new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), i / n * 6.28319).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), tilt)), s: [r1 - r0, 0.035, chord], edge: false }); };
Object.assign(TPL_FN, {
    fan5: k => { blades(k, C.offwhite, 5, 0.16, 0.94, 0.34, 0.5); k.add(G.cyl12, LM(C.steelD), { p: [0, 0.02, 0], s: [0.2, 0.22, 0.2], edge: false }); k.add(G.cyl12, LM(C.cRed), { p: [0, 0.14, 0], s: [0.09, 0.04, 0.09], edge: false }); },
    fanBig: k => { blades(k, C.offwhite, 7, 0.14, 0.96, 0.2, 0.42); for (let i = 0; i < 7; i++) { const a = i / 7 * 6.28319; k.add(G.box, LM(C.cYel), { p: [Math.cos(a) * 0.91, 0.005, -Math.sin(a) * 0.91], q: new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), a).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), 0.42)), s: [0.1, 0.045, 0.205], edge: false }); } k.add(G.dome, LM(C.steel), { p: [0, 0, 0], s: [0.2, 0.16, 0.2], edge: false }); k.add(G.cyl12, LM(C.steelD), { p: [0, -0.05, 0], s: [0.2, 0.1, 0.2], edge: false }); },

    vent: k => {
        k.add(G.cyl12, LM(C.steelD), { p: [0, 0, 0], s: [0.62, 1.0, 0.62], edge: false });
        for (let i = 0; i < 16; i++) {
            const g = new THREE.BufferGeometry(), v = [], ix = []; for (let j = 0; j <= 6; j++) { const u = (j / 6 - 0.5) * 2.5, r = Math.cos(u * 0.82), y = Math.sin(u) * 0.62; for (const e of [0, 1]) { const a = i / 16 * 6.28319 + e * 0.3 + u * 0.12, q = r * (e ? 1 : 0.86); v.push(Math.cos(a) * q, y, Math.sin(a) * q); } if (j) { const b = j * 2; ix.push(b - 2, b - 1, b, b - 1, b + 1, b); } }
            g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.setIndex(ix); g.computeVertexNormals(); k.add(g, LM(i % 4 ? C.silver : C.offwhite, { side: THREE.DoubleSide }), { edge: false });
        }
        k.add(G.dome, LM(C.silver), { p: [0, 0.56, 0], s: [0.46, 0.14, 0.46], edge: false });
    },

    impeller: k => { for (let i = 0; i < 12; i++) { const a = i / 12 * 6.28319; k.add(G.box, LM(i % 3 ? C.silver : C.cYel), { p: [Math.cos(a) * 0.66, 0, -Math.sin(a) * 0.66], r: [0, a + 0.5, 0], s: [0.55, 0.3, 0.05], edge: false }); } k.add(G.cyl12, LM(C.steelD), { p: [0, 0, 0], s: [0.3, 0.42, 0.3], edge: false }); k.add(G.cyl12, LM(C.dark), { p: [0, -0.17, 0], s: [1, 0.04, 1], edge: false }); },

    drum: k => { k.add(G.cyl12, LM(C.dark), { s: [0.95, 1, 0.95], edge: false }); for (let i = 0; i < 10; i++) { const a = i / 10 * 6.28319; k.add(G.box, LM(C.steelD), { p: [Math.cos(a) * 0.95, 0, -Math.sin(a) * 0.95], r: [0, a, 0], s: [0.12, 1, 0.16], edge: false }); for (const e of [-1, 1]) if (i % 2) k.add(G.box, LM(C.silver), { p: [Math.cos(a) * 0.5, e * 0.51, -Math.sin(a) * 0.5], r: [0, a, 0], s: [0.8, 0.03, 0.16], edge: false }); } },

    roll: k => { k.add(G.cyl, LM(C.steel), { s: [0.94, 1, 0.94], edge: false }); for (let j = 0; j < 9; j++) k.add(G.cyl12, LM(j % 2 ? C.steelD : C.silver), { p: [0, (j + 0.5) / 9 - 0.5, 0], s: [0.985, 0.055, 0.985], edge: false }); for (let i = 0; i < 14; i++) for (const e of [-1, 1]) { const a = i / 14 * 6.28319 + e * 0.09; k.add(G.box, LM(C.steelD), { p: [Math.cos(a) * 0.965, e * 0.25, -Math.sin(a) * 0.965], q: new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), a).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), e * 0.12)), s: [0.09, 0.48, 0.1], edge: false }); } },
    gear: k => { k.add(G.cyl, LM(C.steelD), { s: [0.9, 1, 0.9], edge: false }); for (let i = 0; i < 26; i++) { const a = i / 26 * 6.28319; k.add(G.box, LM(C.steel), { p: [Math.cos(a) * 0.95, 0, -Math.sin(a) * 0.95], r: [0, a, 0], s: [0.13, 1, 0.11], edge: false }); } for (let i = 0; i < 6; i++) { const a = i / 6 * 6.28319; k.add(G.cyl12, LM(C.dark), { p: [Math.cos(a) * 0.55, 0, -Math.sin(a) * 0.55], s: [0.17, 1.04, 0.17], edge: false }); } k.add(G.cyl12, LM(C.cYel), { s: [0.22, 1.5, 0.22], edge: false }); },

    coupling: k => { k.add(G.cyl12, LM(C.steelD), { s: [0.6, 1, 0.6], edge: false }); for (let i = 0; i < 6; i++) { const a = i / 6 * 6.28319; k.add(G.box, LM(i % 2 ? C.cYel : C.silver), { p: [Math.cos(a) * 0.62, 0, -Math.sin(a) * 0.62], r: [0, a, 0], s: [0.42, 0.7, 0.42], edge: false }); } },

    rake: k => { for (const e of [-1, 1]) { k.add(G.box, LM(C.steelD), { p: [e * 0.49, 0.1, 0], s: [0.94, 0.05, 0.05], edge: false }); k.add(G.box, LM(C.steelD), { p: [e * 0.49, 0.2, 0], r: [0, 0, -e * 0.1], s: [0.94, 0.03, 0.03], edge: false }); for (let i = 1; i < 8; i++) { k.add(G.box, LM(C.silver), { p: [e * i * 0.12, 0.02, 0], r: [0, 0.6, 0], s: [0.09, 0.14, 0.02], edge: false }); k.add(G.box, LM(C.steelD), { p: [e * i * 0.12, 0.14, 0], s: [0.012, 0.09, 0.012], edge: false }); } } k.add(G.cyl12, LM(C.cYel), { p: [0, 0.16, 0], s: [0.07, 0.34, 0.07], edge: false }); },

    dryer: k => {
        k.add(G.cyl, LM(C.silver), { s: [0.88, 1, 0.88], edge: false });
        for (const y of [-0.3, 0.3]) { k.add(G.cyl, LM(C.steelD), { p: [0, y, 0], s: [1, 0.045, 1], edge: false }); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.28319; for (const e of [-1, 1]) k.add(G.box, LM(C.steel), { p: [Math.cos(a) * 0.93, y + e * 0.032, -Math.sin(a) * 0.93], r: [0, a, 0], s: [0.09, 0.02, 0.12], edge: false }); } }
        k.add(G.cyl, LM(C.steel), { p: [0, 0.08, 0], s: [1, 0.05, 1], edge: false }); for (let i = 0; i < 48; i++) { const a = i / 48 * 6.28319; k.add(G.box, LM(C.steelD), { p: [Math.cos(a) * 1.02, 0.08, -Math.sin(a) * 1.02], r: [0, a, 0], s: [0.06, 0.05, 0.06], edge: false }); }
        for (const y of [-0.46, -0.15, 0.2, 0.46]) k.add(G.cyl, LM(C.offwhite), { p: [0, y, 0], s: [0.9, 0.012, 0.9], edge: false });
        for (let i = 0; i < 6; i++) { const a = i / 6 * 6.28319; k.add(G.box, LM(i % 3 ? C.steel : C.cYel), { p: [Math.cos(a) * 0.885, 0, -Math.sin(a) * 0.885], r: [0, a, 0], s: [0.02, 0.96, 0.05], edge: false }); }
    },

    filler: k => { k.add(G.cyl, LM(C.silver), { p: [0, 0, 0], s: [0.78, 0.08, 0.78], edge: false }); k.add(G.cyl, LM(C.steel), { p: [0, 1.5, 0], s: [0.95, 0.32, 0.95], edge: false }); k.add(G.cyl12, LM(C.steelD), { p: [0, 0.8, 0], s: [0.2, 1.6, 0.2], edge: false }); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.28319, c = Math.cos(a) * 0.86, s = Math.sin(a) * 0.86; k.add(G.cyl12, LM(C.syrup), { p: [c, 0.36, s], s: [0.13, 0.62, 0.13], edge: false }); k.add(G.cyl8, LM(C.syrup), { p: [c, 0.75, s], s: [0.05, 0.18, 0.05], edge: false }); k.add(G.cyl8, LM(i % 3 ? C.offwhite : C.cRed), { p: [c, 1.12, s], s: [0.045, 0.5, 0.045], edge: false }); } },
    stick: k => k.add(G.cyl5, LM(C.caneStalk), { edge: false }), stickD: k => k.add(G.cyl5, LM(C.caneStalkD), { edge: false }),
    shred: k => k.add(G.box, LM(C.bagasse), { edge: false }), shredD: k => k.add(G.box, LM(C.bagasseD), { edge: false }),
    grain: k => k.add(G.rock, LM(C.sugar), { edge: false }), grainD: k => k.add(G.rock, LM(C.sugarD), { edge: false }),
    slat: k => k.add(G.box, LM(C.steelD), { edge: false }), cleat: k => k.add(G.box, LM(0x565d64), { edge: false }),
    drop: k => k.add(G.sph, LM(0x9a9a52), { edge: false }),
    carton: k => { k.add(G.box, LM(KRAFT), { edge: false }); k.add(G.box, LM(C.offwhite), { p: [0, 0.505, 0], s: [1.0, 0.012, 0.12], edge: false }); }, crateB: k => { k.add(G.box, LM(MINB), { edge: false }); k.add(G.box, LM(C.white), { p: [0, 0.2, 0.505], s: [0.8, 0.3, 0.012], edge: false }); },
    bag: k => { k.add(SACK, LM(C.sugar), { edge: false }); k.add(G.box, LM(C.fSugar), { p: [0, 0.47, 0], s: [0.42, 0.04, 0.4], edge: false }); k.add(G.box, LM(C.leafD), { p: [0, 0.475, 0.26], s: [0.42, 0.04, 0.05], edge: false }); },
    baleBox: k => { k.add(G.box, LM(C.bagasse), { edge: false }); for (const t of [-0.28, 0.28]) k.add(G.box, LM(C.dark), { p: [t, 0, 0], s: [0.025, 1.02, 1.02], edge: false }); const R = rng(8); for (let i = 0; i < 40; i++) k.add(G.box, LM(i % 2 ? C.bagasseD : C.stubble), { p: [(R() - 0.5) * 0.9, (i % 2 ? 0.5 : (R() - 0.5) * 0.9), (i % 2 ? (R() - 0.5) * 0.9 : 0.5)], r: [0, (R() - 0.5) * 0.6, 0], s: [0.14, 0.02, 0.02], edge: false }); }
});

const BEACON = new THREE.MeshBasicMaterial({ color: 0xc2543f });
const beacon = (K, x, y, z, s) => K.add(G.sph, BEACON, { p: [x, y, z], s: [s || 0.22, s || 0.22, s || 0.22], edge: false });
function liveStep(dt, t) {
    BEACON.color.setHex(t % 1.6 < 0.7 ? 0xff5a3a : 0x7d3426);
    for (const l of LIVE) if (l.on()) l.step(dt, t);
}
