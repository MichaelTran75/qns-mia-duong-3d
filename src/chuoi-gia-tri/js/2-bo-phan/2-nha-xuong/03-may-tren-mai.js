function roofPlant(K, x, z, w, d, y, seed) {
    const unitWidth = w * 0.11, unitDepth = Math.min(d * 0.2, 5.2), unitHeight = 1.5;
    for (const row of [-1, 1]) {
        const unitX = x + w * 0.43, unitZ = z + row * d * 0.27;
        K.add(G.box, LM(C.steelD), { p: [unitX, y + 0.18, unitZ], s: [unitWidth + 0.18, 0.36, unitDepth + 0.18] });
        K.add(G.box, LM(C.silver), { p: [unitX, y + 0.4 + unitHeight / 2, unitZ], s: [unitWidth, unitHeight, unitDepth] });
        const fanRadius = Math.min(unitWidth, unitDepth) * 0.37;
        K.add(G.cyl12, LM(C.steelD), { p: [unitX, y + 1.98, unitZ], s: [fanRadius, 0.12, fanRadius] });
        K.line(ring(unitX, y + 2.07, unitZ, fanRadius * 1.1, 18));
        K.add(G.cyl, LM(C.dark), { p: [unitX, y + 2.05, unitZ], s: [fanRadius * 0.97, 0.03, fanRadius * 0.97], edge: false }); spin(K, 'fan5', [unitX, y + 2.2, unitZ], null, [fanRadius * 0.95, 0.7, fanRadius * 0.95], 5.4 + row);
        for (const k of [0.45, 0.72, 1.1]) K.fine(ring(unitX, y + 2.42, unitZ, fanRadius * k, 14)); for (let a = 0; a < 4; a++) { const c = Math.cos(a * 0.785) * fanRadius * 1.1, s = Math.sin(a * 0.785) * fanRadius * 1.1; K.fine([[unitX - c, y + 2.42, unitZ - s], [unitX + c, y + 2.42, unitZ + s]]); K.fine([[unitX + c, y + 2.05, unitZ + s], [unitX + c, y + 2.42, unitZ + s]]); K.fine([[unitX - c, y + 2.05, unitZ - s], [unitX - c, y + 2.42, unitZ - s]]); }
        for (let louverIndex = 0; louverIndex < 5; louverIndex++) K.line([[unitX + unitWidth / 2 + 0.02, y + 0.65 + louverIndex * 0.23, unitZ - unitDepth * 0.4],
            [unitX + unitWidth / 2 + 0.02, y + 0.65 + louverIndex * 0.23, unitZ + unitDepth * 0.4]]);

        const px = unitX - unitWidth / 2, qx = px - w * 0.055;
        for (const o of [-0.18, 0.18]) { tube(K, [px, y + 0.7, unitZ + o], [qx, y + 0.7, unitZ + o], 0.07, C.offwhite); tube(K, [qx, y + 0.7, unitZ + o], [qx, y, unitZ + o], 0.07, C.offwhite); }
        bx(K, C.concreteD, qx, y + 0.14, unitZ, 0.6, 0.28, 0.9);
        bx(K, C.steel, unitX, y + 0.85, unitZ + unitDepth / 2 + 0.16, 0.6, 0.8, 0.28);
    }
    for (const row of [-1, 1]) {
        const vx = x - w * 0.43, vz = z + row * d * 0.3;
        K.add(G.cyl12, LM(C.steelD), { p: [vx, y + 1.25, vz], s: [0.35, 2.5, 0.35] });
        K.add(G.cone8, LM(C.silver), { p: [vx, y + 2.7, vz], s: [0.65, 0.4, 0.65] });
        bx(K, C.concreteD, vx, y + 0.16, vz, 1.1, 0.32, 1.1);
        for (const [ax, az] of [[1, 0.6], [-1, 0.6], [0, -1.1]]) K.fine([[vx, y + 2.0, vz], [vx + ax * 1.3, y, vz + az * 1.3]]);
    }
}
