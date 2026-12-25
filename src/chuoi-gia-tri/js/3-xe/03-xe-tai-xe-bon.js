function makeTruck(col) {
    const truck = grp(kit => {
        kit.add(G.box, LM(C.steelD), { p: [0.35, 1.15, 0], s: [12.8, 0.45, 2.4] });
        vehicleCab(kit, 5.1, 1.4, 3.8, 2.95, 2.85, col || C.cBlue);
        kit.add(G.box, LM(C.offwhite), { p: [-1.5, 3.4, 0], s: [9.0, 3.6, 3.25] });
        kit.add(G.box, LM(C.silver), { p: [-1.5, 5.25, 0], s: [9.15, 0.14, 3.36] });
        for (const side of [-1, 1]) {
            kit.add(G.box, LM(col || C.cBlue), { p: [-1.5, 2.65, side * 1.635], s: [8.8, 0.34, 0.035] });
            for (let ribIndex = 0; ribIndex < 15; ribIndex++) kit.line([[-5.65 + ribIndex * 0.59, 1.75, side * 1.64], [-5.65 + ribIndex * 0.59, 5.1, side * 1.64]]);
            kit.add(G.box, LM(C.silver), { p: [-6.06, 3.4, side * 0.8], s: [0.1, 3.4, 1.53] });
            rod(kit, [-6.14, 2.0, side * 0.65], [-6.14, 4.8, side * 0.65], 0.045, C.steelD);
            kit.add(G.box, LM(C.cRed), { p: [-6.13, 1.43, side * 1.2], s: [0.15, 0.25, 0.38] });
        }
        kit.add(G.box, LM(C.steelD), { p: [-6.18, 0.78, 0], s: [0.35, 0.3, 3.1] });
        wheelSet(kit, [[5.15, 1.52], [5.15, -1.52], [-2.8, 1.57], [-2.8, -1.57], [-4.5, 1.57], [-4.5, -1.57]], 0.92, 0.6);
    });
    truck.name = 'Packaged sugar truck';
    return truck;
}

function makeTanker(col) {
    const tanker = grp(kit => {
        kit.add(G.box, LM(C.steelD), { p: [0.25, 1.2, 0], s: [13.0, 0.45, 2.6] });
        vehicleCab(kit, 5.45, 1.45, 3.5, 2.95, 2.9, C.offwhite);
        kit.add(G.cyl, LM(C.silver), { p: [-1.3, 3.1, 0], r: [0, 0, Math.PI / 2], s: [1.6, 8.4, 1.6] });
        for (const end of [-1, 1]) kit.add(G.dome, LM(C.silver), { p: [-1.3 + end * 4.2, 3.1, 0], r: [0, 0, -Math.PI / 2 * end], s: [1.6, 0.55, 1.6] });
        for (const bandX of [-4.5, -1.3, 1.9]) {
            const band = new THREE.TorusGeometry(1.62, 0.055, 5, 22);
            kit.add(band, LM(C.steelD), { p: [bandX, 3.1, 0], r: [0, Math.PI / 2, 0], edge: false });
            kit.add(G.cyl12, LM(C.steelD), { p: [bandX, 4.8, 0], s: [0.36, 0.25, 0.36] });
            kit.add(G.cyl12, LM(C.offwhite), { p: [bandX, 4.96, 0], s: [0.44, 0.12, 0.44] });
        }
        for (const side of [-1, 1]) {
            kit.add(G.box, LM(col || C.fEth), { p: [-1.3, 3.1, side * 1.605], s: [8.1, 0.22, 0.035] });
            kit.add(G.box, LM(C.steelD), { p: [-3.7, 1.95, side * 1.64], s: [3.8, 0.16, 0.78] });
            kit.add(G.box, LM(C.cYel), { p: [-5.3, 2.8, side * 1.62], s: [0.65, 0.5, 0.07] });
            kit.line([[-5.3, 5.55, side * 0.62], [2.6, 5.55, side * 0.62]]);
            for (const railX of [-5.2, -2.6, 0, 2.5]) rod(kit, [railX, 4.9, side * 0.62], [railX, 5.55, side * 0.62], 0.035, C.steelD);
            kit.add(G.box, LM(C.cRed), { p: [-6.2, 1.4, side * 1.24], s: [0.16, 0.25, 0.33] });
        }
        kit.add(G.box, LM(C.silver), { p: [-1.3, 4.89, 0], s: [8.0, 0.12, 1.13] });
        for (let rungIndex = 0; rungIndex < 9; rungIndex++) kit.line([[-6.08, 1.1 + rungIndex * 0.43, -0.43], [-6.08, 1.1 + rungIndex * 0.43, 0.43]]);
        for (const side of [-1, 1]) rod(kit, [-6.08, 1.0, side * 0.43], [-6.08, 4.8, side * 0.43], 0.045, C.steelD);
        kit.add(G.box, LM(C.steelD), { p: [-1.1, 1.1, 0], s: [3.2, 0.85, 1.5] });
        for (const valveX of [-2, -0.2]) rod(kit, [valveX, 1.1, 0], [valveX, 1.1, 1.85], 0.13, C.silver);
        wheelSet(kit, [[5.45, 1.52], [5.45, -1.52], [-2.65, 1.57], [-2.65, -1.57], [-4.65, 1.57], [-4.65, -1.57]], 0.92, 0.6);
    });
    tanker.name = 'Ethanol road tanker';
    return tanker;
}
function makeLoader() {
    const loader = grp(kit => {
        kit.add(G.box, LM(C.steelD), { p: [0, 1.1, 0], s: [4.8, 0.45, 1.9] });
        profilePart(kit, [[-2.9, 1.3], [-2.9, 2.35], [-1.5, 2.65], [1.7, 1.95], [1.7, 1.3]], 2.35, C.cYel);
        vehicleCab(kit, -0.65, 2.05, 2.25, 2.25, 2.15, C.cYel);
        kit.add(G.cyl12, LM(C.steelD), { p: [-2.5, 3.1, -0.82], s: [0.14, 1.8, 0.14] });
        kit.add(G.cyl12, LM(C.cYel), { p: [-0.8, 4.52, 0], s: [0.2, 0.3, 0.2] });
        for (const side of [-1, 1]) {
            rod(kit, [0.65, 1.5, side * 0.88], [2.55, 2.4, side * 0.88], 0.2, C.cYel);
            rod(kit, [2.55, 2.4, side * 0.88], [3.7, 1.15, side * 0.88], 0.2, C.cYel);
            rod(kit, [0.5, 1.4, side * 0.63], [1.75, 1.95, side * 0.63], 0.17, C.steelD);
            rod(kit, [1.75, 1.95, side * 0.63], [2.75, 2.4, side * 0.63], 0.09, C.silver);
            kit.add(G.box, LM(C.cYel), { p: [-1.7, 2.15, side * 1.4], s: [2.2, 0.17, 0.65] });
            profilePart(kit, [[3.35, 0.45], [5.7, 0.45], [5.4, 0.74], [3.7, 1.8], [3.35, 1.75]], 0.14, C.steelD, [0, 0, side * 1.52]);
        }
        kit.add(G.box, LM(C.steelD), { p: [4.55, 0.48, 0], s: [2.4, 0.16, 3.05] });
        kit.add(G.box, LM(C.steelD), { p: [3.52, 1.1, 0], r: [0, 0, 0.22], s: [0.18, 1.4, 3.05] });
        for (let toothIndex = 0; toothIndex < 6; toothIndex++) kit.add(G.box, LM(C.silver), { p: [5.9, 0.47, -1.3 + toothIndex * 0.52], r: [0, 0, -0.1], s: [0.5, 0.15, 0.19] });
        wheelSet(kit, [[1.4, 1.4], [1.4, -1.4], [-1.65, 1.4], [-1.65, -1.4]], 1.0, 0.76);
    });
    loader.name = 'Sugar yard wheel loader';
    return loader;
}
