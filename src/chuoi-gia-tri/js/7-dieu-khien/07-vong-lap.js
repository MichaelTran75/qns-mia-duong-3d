for (const mover of movers) {
    mover.wheels = [];
    mover.o.traverse(part => { if (part.userData.wheelRadius) mover.wheels.push(part); });
}

const sunX = new THREE.Vector3(0, 1, 0).cross(sunZ).normalize(), sunY = sunZ.clone().cross(sunX);
const BOARD_C = new THREE.Vector3(205, 0, -68), _sc = new THREE.Vector3();
let shadowR = 0, bongLan = 0;

const _tam = new THREE.Vector3();
function ppuTai(o, ppu, k) {
    if (!o.frustumCulled) return ppu; if (o.isInstancedMesh && !o.boundingSphere) o.computeBoundingSphere(); const s = o.isInstancedMesh ? o.boundingSphere : o.geometry.boundingSphere; if (!s) return ppu;
    return Math.min(ppu, k / Math.max(1, _tam.copy(s.center).applyMatrix4(o.matrixWorld).distanceTo(camera.position) - s.radius));
}
function applyDetail() {
    const ppu = camera.zoom * (Hv() || 720) / (2 * camera.top);
    const k = Math.min(1, Math.max(0, (ppu - 2.4) / 3.4)), xa = (Hv() || 720) / (2 * TAN);
    fineMat.opacity = 0.34 * k; if (ppu > 1.5 !== zoneOn) { zoneOn = !zoneOn; labShow(); } if (zoneOn) zoneStep(ppu);
    for (const o of detailObjs) o.visible = ppu > 2.4 && ppuTai(o, ppu, xa) > 2.4; for (const o of midObjs) o.visible = ppu > 1.5 && ppuTai(o, ppu, xa) > 1.5; for (const o of liObjs) o.visible = ppu > 1.2 && ppuTai(o, ppu, xa) > 1.2;
    for (const [m, g, f, x] of caneLod) { const q = ppuTai(m, ppu, xa), near = q > 2.4; m.geometry = near ? g : q > 1.2 ? f : x; if (g === CANE.gs) { m.castShadow = near; m.visible = q > 1.2; } }
    const hw = camera.right / camera.zoom, hh = Math.min(camera.top / camera.zoom / Math.max(0.12, Math.cos(phi)), 700);
    let R = Math.pow(1.25, Math.ceil(Math.log(Math.hypot(hw, hh) + 45) / Math.log(1.25)));
    const whole = R > 420, rx = whole ? 690 + RA * 0.86 : R, ry = whole ? 590 + RA * 0.55 : R, texel = 2 * rx / 2560;
    renderer.shadowMap.needsUpdate = shadowR !== rx || ++bongLan % 2 === 0;
    if (shadowR !== rx) {
        shadowR = rx; sc.left = -rx; sc.right = rx; sc.top = ry; sc.bottom = -ry; sc.updateProjectionMatrix();
        sun.shadow.normalBias = Math.max(0.05, texel * 0.8); sun.shadow.bias = -texel / 1500;
    }
    _sc.copy(whole ? BOARD_C : target);
    const a = Math.round(_sc.dot(sunX) / texel) * texel, b = Math.round(_sc.dot(sunY) / texel) * texel, c = _sc.dot(sunZ);
    sun.target.position.set(0, 0, 0).addScaledVector(sunX, a).addScaledVector(sunY, b).addScaledVector(sunZ, c);
    sun.position.copy(sun.target.position).addScaledVector(sunZ, 640);
}

window.__info = () => renderer.info.render;
window.__mia = {
    camera, scene, renderer, target, D0, gStage, gLabels, movers, gat, openGat, closeGat, phim, doan, mb, vien: VIEN,
    setView: (tx, tz, zoom, tilt, heading) => {
        target.set(tx, 0, tz); camera.zoom = zoom;
        if (tilt !== undefined) phi = tPhi = Math.max(0.001, Math.min(TILT_MAX, tilt));
        if (heading !== undefined) theta = tTheta = heading;
        camera.updateProjectionMatrix();
    }
};
document.getElementById('loading').style.display = 'none';
renderer.shadowMap.autoUpdate = false;
(function loop() {
    requestAnimationFrame(loop);
    if (gat.open) return;
    const cw2 = W(), ch2 = Hv(); if (cw2 && ch2 && (cw2 !== _lw || ch2 !== _lh)) { _lw = cw2; _lh = ch2; resize(); }
    const raw = clock.getDelta(), dt = Math.min(raw, 0.05), t = clock.elapsedTime;
    mbStep(dt); if (autoRotate) tTheta += 0.0011;
    theta += (tTheta - theta) * 0.1; phi += (tPhi - phi) * 0.1;
    const pan = 90 * dt / camera.zoom;
    if (keys['w'] || keys['arrowup']) { target.x -= Math.cos(theta) * pan; target.z -= Math.sin(theta) * pan; }
    if (keys['s'] || keys['arrowdown']) { target.x += Math.cos(theta) * pan; target.z += Math.sin(theta) * pan; }
    if (keys['a'] || keys['arrowleft']) { target.x += Math.sin(theta) * pan; target.z -= Math.cos(theta) * pan; }
    if (keys['d'] || keys['arrowright']) { target.x -= Math.sin(theta) * pan; target.z += Math.cos(theta) * pan; }
    const radius = camDist(); scene.fog.near = radius * 1.25; scene.fog.far = radius * 1.25 + 5200; U.uTime.value = t;
    camera.position.set(target.x + radius * Math.sin(phi) * Math.cos(theta), target.y + radius * Math.cos(phi), target.z + radius * Math.sin(phi) * Math.sin(theta));
    camera.lookAt(target);

    for (const m of movers) {
        if (m.k === 'shuttle') {
            const span = m.x1 - m.x0, per = span / m.sp;
            let u = ((t / per) + m.p) % 2;
            const back = u > 1; if (back) u = 2 - u;
            m.o.position.x = m.x0 + span * u;
            if (m.laneOffset) {
                const lSign = back ? -1 : 1;
                m.o.position.z = m.z + lSign * m.laneOffset;
            }
            m.o.rotation.y = back ? Math.PI : 0;
        }
        for (const wheel of m.wheels) wheel.rotation.z -= m.sp * dt / wheel.userData.wheelRadius;
    }
    smokeMat.uniforms.uSunV.value.copy(sunZ).transformDirection(camera.matrixWorldInverse);
    applyDetail(); spStep(); liveStep(dt, t); gatStep(dt); phimStep();
    doNet(raw); renderer.render(scene, camera); vienStep(dt);
})();
