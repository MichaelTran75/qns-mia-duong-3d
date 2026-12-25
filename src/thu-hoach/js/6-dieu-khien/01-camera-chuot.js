const $ = id => document.getElementById(id);
const STEPS = [
    { t: 'Toàn cảnh', p: [9.6, 2.7, -8.9], a: [-0.7, 1.95, -0.8], d: 'Mỗi lượt xong một hàng: cắt, chặt, tách lá, đổ sang xe chạy kèm.', n: [['≈ 35 t/giờ', 'ở năng suất 65 t/ha']] },
    { t: 'Cắt ngọn', p: [8.5, 3.75, -2.7], a: [5.7, 2.35, 0.05], d: 'Ngọn nhiều nước, ít đường: bị băm và hất sang dải đất đã gặt.', n: [['2,2 m', 'chiều cao cắt ở cảnh này'], ['5,2 m', 'tầm với tối đa của cần']] },
    { t: 'Rẽ hàng', p: [7.4, 1.75, -2.75], a: [3.9, 0.95, -0.1], d: 'Vít xoắn nâng cây ngả, gỡ khỏi hàng bên; trục đè xô cây chúi để gốc vào máy trước.', n: [['46°', 'độ nghiêng vít'], ['4 vít', 'hai mỗi bên']] },
    { t: 'Cắt gốc', p: [3.35, 0.80, -1.85], a: [2.74, 0.33, 0], x: 1, d: 'Hai mâm quay ngược chiều, lưỡi xen kẽ nhau, chém sát đất, nơi mía ngọt nhất. Gốc sạch thì vụ sau nảy chồi.', n: [['56 cm', 'đường kính mâm'], ['5 lưỡi', 'mỗi mâm']] },
    { t: 'Cuốn vào', p: [2.5, 1.75, -3.25], a: [0.85, 0.95, 0], x: 1, d: 'Dãy trục có gân kẹp cây đẩy dốc lên; đất cát rơi qua khe giữa các trục.', n: [['11 trục', 'trên dưới so le'], ['1,7 ×', 'nhanh hơn tốc độ tiến']] },
    { t: 'Chặt khúc', p: [-0.75, 2.2, -2.45], a: [-1.78, 1.55, 0], x: 1, d: 'Hai trống lưỡi quay khớp nhau, cắt mía thành khúc rồi ném vào buồng tách.', n: [['2 × 4 lưỡi', 'lưỡi bản 95 mm'], ['38 cm', 'khoảng cách tâm trống'], ['≈ 20 cm', 'chiều dài khúc']] },
    { t: 'Thổi lá', p: [-6.7, 4.75, 3.1], a: [-2.7, 2.75, -0.1], d: 'Quạt hút lá khô ra ngoài phủ ruộng giữ ẩm; khúc mía nặng rơi xuống phễu.', n: [['152 cm', 'đường kính quạt'], ['4 cánh', 'chụp xoay được hướng']] },
    { t: 'Băng chuyền', p: [-2.0, 5.0, -3.35], a: [-4.15, 2.25, -2.05], d: 'Thanh gạt kéo khúc mía lên dốc; sàn đục lỗ cho đất lọt, quạt phụ hút nốt lá sót.', n: [['2 m/s', 'tốc độ xích'], ['≈ 160 khúc', 'lên băng mỗi giây']] },
    { t: 'Đổ thùng', p: [-9.3, 5.6, -7.9], a: [-5.6, 2.45, -4.4], d: 'Thùng đầy thì máy dừng, xe sau vào thế chỗ. Mía nên tới nhà máy trong ngày kẻo mất đường.', n: [['≈ 17 m³', 'thể tích thùng'], ['tua nhanh', 'mức đầy, khoảng 4 lần']] }
];

const cam = { th: 0, ph: 0, r: 10, tg: new THREE.Vector3(), Tth: 0, Tph: 0, Tr: 10, Ttg: new THREE.Vector3(), fly: 0 };
const sph = s => { const a = v3(s.a), d = v3(s.p).sub(a), k = innerWidth < 720 ? (s === STEPS[0] ? 1.95 : 1.5) : 1; const r = d.length(); return { th: Math.atan2(d.z, d.x), ph: Math.asin(d.y / r), r: r * k, a }; };
let step = 0, xray = false, xk = 0, userX = false;
function go(i, snap) {
    step = i; const s = STEPS[i], c = sph(s); let dt = (c.th - cam.th) % 6.28318; if (dt > Math.PI) dt -= 6.28318; if (dt < -Math.PI) dt += 6.28318;
    cam.Tth = cam.th + dt; cam.Tph = c.ph; cam.Tr = c.r; cam.Ttg.copy(c.a); if (snap) { cam.th = cam.Tth; cam.ph = c.ph; cam.r = c.r; cam.tg.copy(c.a); }
    if (!userX) setX(!!s.x);
    [...$('steps').children].forEach((b, k) => { b.classList.toggle('on', k === i); b.setAttribute('aria-current', k === i ? 'step' : 'false'); }); const on = $('steps').children[i]; $('steps').scrollTo({ left: on.offsetLeft - $('steps').clientWidth / 2 + on.clientWidth / 2, behavior: snap ? 'auto' : 'smooth' });
    $('ttl').textContent = s.t; $('dsc').textContent = s.d; $('num').innerHTML = s.n.map(a => `<span><b>${a[0]}</b> ${a[1]}</span>`).join('');
}
STEPS.forEach((s, i) => { const b = document.createElement('button'); b.textContent = s.t; b.onclick = () => { userX = false; go(i); }; $('steps').appendChild(b); });
function setX(v) { xray = v; $('bX').classList.toggle('on', v); $('bX').setAttribute('aria-pressed', v); }
const shellMeshes = []; scene.traverse(o => { if (o.isMesh && shellMats.includes(o.material)) shellMeshes.push(o); });
function applyX(k) { for (const m of shellMats) { const t = k > 0.01; if (m.transparent !== t) { m.transparent = t; m.needsUpdate = true; } m.depthWrite = k < 0.5; m.opacity = lerp(1, m.userData.shell, k); } for (const o of shellMeshes) { o.castShadow = k < 0.5; o.renderOrder = k > 0.01 ? 3 : 0; } }
let paused = false;
$('bX').onclick = () => { userX = true; setX(!xray); };
$('bP').onclick = () => { paused = !paused; $('bP').classList.toggle('on', paused); $('bP').setAttribute('aria-label', paused ? 'Chạy tiếp' : 'Dừng'); };

const dom = renderer.domElement; dom.style.touchAction = 'none'; dom.style.cursor = 'grab';
const keys = {}; addEventListener('keydown', e => { const k = e.key.toLowerCase(); if (['w', 'a', 's', 'd'].includes(k) || k.startsWith('arrow')) { keys[k] = 1; } }); addEventListener('keyup', e => { keys[e.key.toLowerCase()] = 0; });
const ray = new THREE.Raycaster(), plane = new THREE.Plane(), ndc = new THREE.Vector2(), anchor = new THREE.Vector3(), pt = new THREE.Vector3(), nn = new THREE.Vector3();
function setPlane() { camera.getWorldDirection(nn); if (Math.abs(nn.y) > 0.2) nn.set(0, 1, 0); plane.setFromNormalAndCoplanarPoint(nn, cam.tg); }
function onPlane(x, y, out) { const b = dom.getBoundingClientRect(); if (!b.width) return null; ndc.set((x - b.left) / b.width * 2 - 1, 1 - (y - b.top) / b.height * 2); ray.setFromCamera(ndc, camera); return ray.ray.intersectPlane(plane, out); }
function limit(v) { v.x = clamp(v.x, -26, 26); v.z = clamp(v.z, -22, 14); v.y = clamp(v.y, 0.05, 5); }
let mode = null, pid = null, lx = 0, ly = 0; const touch = new Map(); let pinch = 0;
function finish(e) { if (e) touch.delete(e.pointerId); if (e && e.pointerId !== pid) return; const id = pid; mode = null; pid = null; dom.style.cursor = 'grab'; if (id !== null && dom.hasPointerCapture(id)) dom.releasePointerCapture(id); }
const hold = () => { cam.Tth = cam.th; cam.Tph = cam.ph; cam.Tr = cam.r; cam.Ttg.copy(cam.tg); };
dom.addEventListener('contextmenu', e => e.preventDefault());
dom.addEventListener('pointerdown', e => {
    if (e.pointerType === 'touch') { touch.set(e.pointerId, [e.clientX, e.clientY]); if (touch.size === 2) { const [a, b] = [...touch.values()]; pinch = Math.hypot(a[0] - b[0], a[1] - b[1]); mode = 'pinch'; hold(); setPlane(); onPlane((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, anchor); return; } }
    if (pid !== null || (e.button !== 0 && e.button !== 2)) return; e.preventDefault(); hold(); const m = e.button === 2 ? 'pan' : 'orbit'; if (m === 'pan') { setPlane(); if (!onPlane(e.clientX, e.clientY, anchor)) return; }
    mode = m; pid = e.pointerId; lx = e.clientX; ly = e.clientY; dom.style.cursor = 'grabbing'; dom.setPointerCapture(e.pointerId);
});
const shift = () => { pt.subVectors(anchor, pt); const o = cam.tg.clone(); cam.tg.add(pt); limit(cam.tg); camera.position.add(cam.tg).sub(o); cam.Ttg.copy(cam.tg); camera.updateMatrixWorld(); };
dom.addEventListener('pointermove', e => {
    if (touch.has(e.pointerId)) { touch.set(e.pointerId, [e.clientX, e.clientY]); if (mode === 'pinch' && touch.size === 2) { const [a, b] = [...touch.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); cam.Tr = cam.r = clamp(cam.r * pinch / d, 1.2, 42); pinch = d; if (onPlane((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, pt)) shift(); return; } }
    if (!mode || e.pointerId !== pid) return;
    if (mode === 'pan') { if (onPlane(e.clientX, e.clientY, pt)) shift(); } else { cam.Tth += (e.clientX - lx) * 0.005; cam.Tph = clamp(cam.Tph + (e.clientY - ly) * 0.005, -0.12, 1.5); }
    lx = e.clientX; ly = e.clientY;
});
addEventListener('pointerup', finish); dom.addEventListener('pointercancel', finish); dom.addEventListener('lostpointercapture', finish); addEventListener('blur', () => { finish(); touch.clear(); for (const k in keys) keys[k] = 0; });
dom.addEventListener('wheel', e => { e.preventDefault(); cam.Tr = clamp(cam.Tr * Math.exp(clamp(e.deltaY, -80, 80) * 0.0016 * (e.ctrlKey ? 3 : 1)), 1.2, 42); }, { passive: false });

let W = 1, HH = 1, pr = Math.min(devicePixelRatio || 1, 1.75);
function resize() { W = wrap.clientWidth || 1; HH = wrap.clientHeight || 1; renderer.setPixelRatio(pr); renderer.setSize(W, HH); camera.aspect = W / HH; camera.updateProjectionMatrix(); for (const m of [G.dust, ...KHOI.map(k => k.material)]) m.uniforms.uH.value = HH * pr / (2 * Math.tan(camera.fov * Math.PI / 360)); }
new ResizeObserver(resize).observe(wrap); resize();
function placeCam(dt) {
    const k = 1 - Math.exp(-dt * (mode ? 22 : 3.2)); const sp = dt * cam.r * 0.55, f = (keys.w || keys.arrowup ? 1 : 0) - (keys.s || keys.arrowdown ? 1 : 0), g = (keys.d || keys.arrowright ? 1 : 0) - (keys.a || keys.arrowleft ? 1 : 0);
    if (f || g) { cam.Ttg.x += (-Math.cos(cam.th) * f - Math.sin(cam.th) * g) * sp; cam.Ttg.z += (-Math.sin(cam.th) * f + Math.cos(cam.th) * g) * sp; limit(cam.Ttg); }
    cam.th += (cam.Tth - cam.th) * k; cam.ph += (cam.Tph - cam.ph) * k; cam.r *= Math.pow(cam.Tr / cam.r, k); cam.tg.lerp(cam.Ttg, k);
    const c = Math.cos(cam.ph); camera.position.set(cam.tg.x + Math.cos(cam.th) * c * cam.r, Math.max(0.12, cam.tg.y + Math.sin(cam.ph) * cam.r), cam.tg.z + Math.sin(cam.th) * c * cam.r); camera.lookAt(cam.tg); camera.near = clamp(cam.r * 0.02, 0.03, 0.4); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
}
