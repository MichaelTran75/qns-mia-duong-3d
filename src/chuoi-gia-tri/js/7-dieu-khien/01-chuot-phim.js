const TILT_MAX = 1.44;
let theta = Math.PI * 0.5, phi = 0.38, tTheta = theta, tPhi = phi, autoRotate = false;

const target = new THREE.Vector3(172, 0, -172);
const D0 = { th: theta, ph: phi, zoom: 0.95, tg: target.clone() };
camera.zoom = D0.zoom;
const keys = {};
window.addEventListener('keydown', e => { const k = e.key.toLowerCase(); if ('wasd'.includes(k) || k.startsWith('arrow')) { keys[k] = true; autoRotate = false; } });
window.addEventListener('keyup', e => { keys[e.key.toLowerCase()] = false; });

window.addEventListener('blur', () => { for (const k in keys) keys[k] = false; });
const dom = renderer.domElement; dom.style.touchAction = 'none';

dom.style.cursor = 'grab';
let dragMode = null, dragPointerId = null, lx = 0, ly = 0;
const panRay = new THREE.Raycaster(), panPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
const pointerNdc = new THREE.Vector2(), panAnchor = new THREE.Vector3(), panPoint = new THREE.Vector3();
function groundPoint(event, point) {
    const bounds = dom.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return null;
    pointerNdc.set((event.clientX - bounds.left) / bounds.width * 2 - 1, 1 - (event.clientY - bounds.top) / bounds.height * 2);
    panRay.setFromCamera(pointerNdc, camera);
    return panRay.ray.intersectPlane(panPlane, point);
}
function finishDrag(event) {
    if (event && event.pointerId !== dragPointerId) return;
    const pointerId = dragPointerId;
    dragMode = null; dragPointerId = null; dom.style.cursor = 'grab';
    if (pointerId !== null && dom.hasPointerCapture(pointerId)) dom.releasePointerCapture(pointerId);
}
dom.addEventListener('contextmenu', event => event.preventDefault());
dom.addEventListener('pointerdown', event => {
    if (dragPointerId !== null || (event.button !== 0 && event.button !== 2)) return;
    const mode = event.button === 2 ? 'pan' : 'orbit';
    if (mode === 'pan' && !groundPoint(event, panAnchor)) return;
    event.preventDefault(); autoRotate = false; bRot.classList.remove('on');
    if (mode === 'pan') { tTheta = theta; tPhi = phi; }
    dragMode = mode; dragPointerId = event.pointerId;
    lx = event.clientX; ly = event.clientY;
    dom.style.cursor = 'grabbing'; dom.setPointerCapture(event.pointerId);
});
dom.addEventListener('pointermove', event => {
    if (!dragMode || event.pointerId !== dragPointerId) return;
    if (dragMode === 'pan') {
        if (groundPoint(event, panPoint)) {
            panPoint.subVectors(panAnchor, panPoint);
            target.add(panPoint); camera.position.add(panPoint); camera.updateMatrixWorld();
        }
    } else {
        tTheta -= (event.clientX - lx) * 0.005; tPhi -= (event.clientY - ly) * 0.005;
        tPhi = Math.max(0.001, Math.min(TILT_MAX, tPhi));
    }
    lx = event.clientX; ly = event.clientY;
});
window.addEventListener('pointerup', finishDrag);
dom.addEventListener('pointercancel', finishDrag);
dom.addEventListener('lostpointercapture', finishDrag);
window.addEventListener('blur', () => finishDrag());
dom.addEventListener('wheel', e => { e.preventDefault(); camera.zoom *= (e.deltaY > 0 ? 0.92 : 1.08); camera.zoom = Math.max(0.15, Math.min(9, camera.zoom)); camera.updateProjectionMatrix(); }, { passive: false });
