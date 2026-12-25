function grp(fn, opacity) {
    const group = new THREE.Group(), kit = new Kit();
    fn(kit); kit.flush(group, opacity);
    if (kit.parts) kit.parts.forEach(part => group.add(part));
    return group;
}
function rod(kit, start, end, radius, color) { tube(kit, start, end, radius, color, { edge: undefined, ang: 42 }); }
function profilePart(kit, points, depth, color, position) {
    const shape = new THREE.Shape(points.map(point => new THREE.Vector2(point[0], point[1])));
    const geometry = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false }).translate(0, 0, -depth / 2);
    kit.add(geometry, LM(color), { p: position || [0, 0, 0] });
}
function wheelParts(wheelKit, radius, width) {
    const tire = new THREE.TorusGeometry(radius * 0.76, radius * 0.24, 7, 20);
    wheelKit.add(tire, LM(C.dark), { s: [1, 1, width / (radius * 0.48)], edge: false });
    for (const side of [-1, 1]) {
        wheelKit.add(G.cyl12, LM(C.silver), { p: [0, 0, side * width * 0.36], r: [Math.PI / 2, 0, 0], s: [radius * 0.53, width * 0.18, radius * 0.53] });
        wheelKit.add(G.cyl12, LM(C.steelD), { p: [0, 0, side * width * 0.5], r: [Math.PI / 2, 0, 0], s: [radius * 0.23, width * 0.18, radius * 0.23] });
        for (let boltIndex = 0; boltIndex < 6; boltIndex++) {
            const angle = boltIndex * Math.PI / 3;
            wheelKit.add(G.cyl8, LM(C.steelD), { p: [Math.cos(angle) * radius * 0.37, Math.sin(angle) * radius * 0.37, side * width * 0.47], r: [Math.PI / 2, 0, 0], s: [radius * 0.055, 0.05, radius * 0.055], edge: false });
        }
    }
    for (let treadIndex = 0; treadIndex < 16; treadIndex++) {
        const angle = treadIndex * Math.PI / 8;
        for (const side of [-1, 1]) wheelKit.add(G.box, LM(C.dark), {
            p: [Math.cos(angle) * radius * 0.96, Math.sin(angle) * radius * 0.96, side * width * 0.24],
            r: [0, side * 0.46, angle + Math.PI / 2], s: [radius * 0.22, radius * 0.12, width * 0.57], edge: false
        });
    }
}
const wheelTemplates = new Map();
function wheelSet(kit, list, radius, width) {
    width = width || radius * 0.64;
    const key = radius + '|' + width;
    if (!wheelTemplates.has(key)) {
        const template = grp(wheelKit => wheelParts(wheelKit, radius, width), 0.58);
        template.userData.wheelRadius = radius;
        wheelTemplates.set(key, template);
    }
    for (const [wheelX, wheelZ] of list) {
        const wheel = wheelTemplates.get(key).clone();
        wheel.position.set(wheelX, radius, wheelZ);
        (kit.parts || (kit.parts = [])).push(wheel);
    }
}
function vehicleCab(kit, centerX, floor, length, width, height, color) {
    const rear = centerX - length / 2, front = centerX + length / 2;
    profilePart(kit, [[rear, floor], [front, floor], [front, floor + height * 0.43],
        [front - length * 0.18, floor + height], [rear + length * 0.06, floor + height]], width, color);
    for (const side of [-1, 1]) {
        profilePart(kit, [[rear + 0.16, floor + height * 0.42], [front - 0.12, floor + height * 0.42],
            [front - length * 0.21, floor + height * 0.89], [rear + length * 0.1, floor + height * 0.89]],
            0.04, C.glass, [0, 0, side * (width / 2 + 0.025)]);
        kit.line([[centerX - length * 0.12, floor + height * 0.42, side * (width / 2 + 0.05)],
            [centerX - length * 0.12, floor + height * 0.91, side * (width / 2 + 0.05)]]);
        kit.add(G.box, LM(C.steelD), { p: [rear + length * 0.26, floor + height * 0.31, side * (width / 2 + 0.08)], s: [0.4, 0.09, 0.09] });
        kit.add(G.box, LM(C.steelD), { p: [centerX, floor - 0.22, side * (width / 2 + 0.16)], s: [length * 0.65, 0.16, 0.45] });
        rod(kit, [front - 0.3, floor + height * 0.6, side * width / 2],
            [front - 0.1, floor + height * 0.68, side * (width / 2 + 0.48)], 0.05, C.steelD);
        kit.add(G.box, LM(C.steelD), { p: [front - 0.1, floor + height * 0.67, side * (width / 2 + 0.5)], s: [0.18, 0.45, 0.25] });
    }
    const glassAngle = Math.atan2(length * 0.18, height * 0.57);
    kit.add(G.box, LM(C.glass), { p: [front - length * 0.09 + 0.035, floor + height * 0.68, 0], r: [0, 0, glassAngle], s: [0.07, height * 0.48 / Math.cos(glassAngle), width * 0.86] });
    kit.add(G.box, LM(C.glass), { p: [rear + 0.015, floor + height * 0.67, 0], s: [0.07, height * 0.42, width * 0.78] });
    kit.add(G.box, LM(C.offwhite), { p: [centerX - length * 0.06, floor + height + 0.12, 0], s: [length * 0.95, 0.24, width + 0.24] });
    kit.add(G.box, LM(C.steelD), { p: [front + 0.035, floor + height * 0.22, 0], s: [0.1, height * 0.2, width * 0.53] });
    for (const side of [-1, 1]) {
        kit.add(G.box, LM(C.sugar), { p: [front + 0.09, floor + height * 0.25, side * width * 0.36], s: [0.13, 0.26, 0.36] });
        kit.add(G.box, LM(C.cYel), { p: [front + 0.09, floor + height * 0.13, side * width * 0.4], s: [0.14, 0.1, 0.18] });
        kit.line([[front - length * 0.04, floor + height * 0.47, side * width * 0.22],
            [front - length * 0.13, floor + height * 0.72, side * width * 0.32]]);
    }
    kit.add(G.box, LM(C.silver), { p: [front + 0.13, floor + 0.04, 0], s: [0.28, 0.3, width + 0.12] });
    for (let i = 1; i < 5; i++) kit.fine([[front + 0.09, floor + height * (0.12 + i * 0.04), -width * 0.26], [front + 0.09, floor + height * (0.12 + i * 0.04), width * 0.26]]);
    kit.add(G.box, LM(C.offwhite), { p: [front + 0.28, floor + 0.04, 0], s: [0.03, 0.2, 0.7], edge: 'fine' });
    kit.add(G.box, LM(C.steelD), { p: [front - length * 0.13, floor + height * 0.97, 0], r: [0, 0, -0.35], s: [0.6, 0.06, width * 0.9], edge: 'fine' });
    for (const side of [-1, 1]) {
        kit.fine([[rear + length * 0.14, floor + 0.12, side * (width / 2 + 0.03)], [rear + length * 0.14, floor + height * 0.9, side * (width / 2 + 0.03)]]);
        kit.fine([[front - length * 0.24, floor + 0.12, side * (width / 2 + 0.03)], [front - length * 0.24, floor + height * 0.42, side * (width / 2 + 0.03)], [front - length * 0.3, floor + height * 0.88, side * (width / 2 + 0.03)]]);
        kit.fine([[rear, floor + height * 0.4, side * (width / 2 + 0.03)], [front, floor + height * 0.4, side * (width / 2 + 0.03)]]);
    }

}
function tractorBody(kit, color) {
    kit.add(G.box, LM(C.steelD), { p: [0.4, 1.35, 0], s: [6.5, 0.65, 1.6] });
    profilePart(kit, [[0.1, 1.7], [4.35, 1.7], [4.35, 2.9], [3.6, 3.2], [0.1, 3.2]], 2.05, color);
    vehicleCab(kit, -1.0, 2.25, 2.9, 2.45, 2.55, color);
    kit.add(G.box, LM(C.dark), { p: [4.39, 2.4, 0], s: [0.09, 0.84, 1.6] });
    for (let ventIndex = 0; ventIndex < 6; ventIndex++) kit.line([[4.45, 2.06 + ventIndex * 0.13, -0.7], [4.45, 2.06 + ventIndex * 0.13, 0.7]]);
    for (const side of [-1, 1]) {
        kit.add(G.box, LM(color), { p: [-1.6, 3.72, side * 1.63], s: [3.3, 0.22, 0.92] });
        kit.add(G.box, LM(C.sugar), { p: [4.47, 2.95, side * 0.68], s: [0.13, 0.25, 0.3] });
        kit.add(G.box, LM(C.steelD), { p: [-0.5, 1.43, side * 1.48], s: [1.05, 0.17, 0.64] });
        rod(kit, [-3, 1.3, side * 0.65], [-3.7, 0.85, side * 0.52], 0.09, C.steelD);
    }
    kit.add(G.cyl12, LM(C.steelD), { p: [1.6, 4.0, -0.87], s: [0.16, 2.6, 0.16] });
    kit.add(G.cyl12, LM(C.cYel), { p: [-1.3, 5.07, 0], s: [0.23, 0.27, 0.23] });
    kit.add(G.box, LM(C.steelD), { p: [4.65, 1.3, 0], s: [0.65, 0.55, 1.9] });
    wheelSet(kit, [[-1.6, 1.6], [-1.6, -1.6]], 1.75, 1.05);
    wheelSet(kit, [[3.3, 1.3], [3.3, -1.3]], 1.05, 0.68);
}

function makeTractor(col) {
    const tractor = grp(kit => tractorBody(kit, col || C.cGrn));
    tractor.name = 'Field tractor';
    return tractor;
}
