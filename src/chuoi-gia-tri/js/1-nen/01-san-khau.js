const container = document.getElementById('scene');
const W = () => container.clientWidth, Hv = () => container.clientHeight;
const clock = new THREE.Clock();
const renderer = new THREE.WebGLRenderer({ antialias: true, stencil: false, powerPreference: 'high-performance' });

const NET = { max: Math.min(window.devicePixelRatio || 1, 1.75), n: 0, t: 0, cham: 0, nhanh: 0, cho: 8 };
renderer.setPixelRatio(NET.max);
function doNet(raw) {
    if (raw > 0.25) { NET.n = NET.t = 0; return; }
    NET.n++; NET.t += raw; if (NET.n < 45) return; const f = NET.n / NET.t, pr = renderer.getPixelRatio(); NET.n = NET.t = 0;
    NET.cham = f < 48 ? NET.cham + 1 : 0; NET.nhanh = f > 57 ? NET.nhanh + 1 : 0; let k = pr;
    if (NET.cham >= 2) { k = Math.max(1, pr * 0.85); NET.cho = Math.min(64, NET.cho * 2); } else if (NET.nhanh >= NET.cho) k = Math.min(NET.max, pr / 0.85); else return;
    NET.cham = NET.nhanh = 0; if (k !== pr) renderer.setPixelRatio(k);
}

const traCanvas = tex => { tex.onUpdate = () => { tex.image.width = tex.image.height = 0; tex.onUpdate = null; }; return tex; };
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.02;
container.appendChild(renderer.domElement);

renderer.domElement.addEventListener('webglcontextlost', e => e.preventDefault());
renderer.domElement.addEventListener('webglcontextrestored', () => location.reload());

const scene = new THREE.Scene();
const HAZE = new THREE.Color(0.66, 0.73, 0.78);
const BE = new THREE.Color(0xE2D6C0);
scene.fog = new THREE.Fog(BE, 2000, 7000);

const FOV = 26, TAN = Math.tan(FOV * Math.PI / 360);
const camera = new THREE.PerspectiveCamera(FOV, 1, 1, 12000);
camera.zoom = 1; camera.top = 310; camera.right = 650;
const camDist = () => camera.top / TAN / camera.zoom;
camera.updateProjectionMatrix = function () {
    const z = this.zoom, d = camDist(); this.zoom = 1; this.near = Math.max(0.4, d * 0.06); this.far = d + 11000;
    THREE.PerspectiveCamera.prototype.updateProjectionMatrix.call(this); this.zoom = z;
};

const SUN_OFF = new THREE.Vector3(-150, 205, 128), sunZ = SUN_OFF.clone().normalize();
const sun = new THREE.DirectionalLight(0xffe6c4, 4.3);
sun.castShadow = true; sun.shadow.mapSize.set(2560, 2560); sun.shadow.radius = 1.6;
const sc = sun.shadow.camera; sc.near = 1; sc.far = 1500; scene.add(sun, sun.target);
{
    const sky = new THREE.ShaderMaterial({
        side: THREE.BackSide, depthWrite: false, toneMapped: false, uniforms: { uSun: { value: sunZ }, uHaze: { value: HAZE } },
        vertexShader: 'varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
        fragmentShader: `varying vec3 vD; uniform vec3 uSun, uHaze;
            float h(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
            float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
            float fb(vec2 p){ float a = .5, s = 0.; for (int i = 0; i < 6; i++) { s += a * n(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p; a *= .5; } return s; }
            void main(){ vec3 d = normalize(vD); float y = max(d.y, 0.), mu = max(dot(d, uSun), 0.);
              vec3 c = mix(uHaze * 1.08, vec3(.16, .34, .66), pow(y, .5)); c += vec3(1., .8, .55) * (pow(mu, 6.) * .2 + pow(mu, 50.) * .7);
              vec2 p = d.xz / (d.y + .16) * 1.1; float w = fb(p * .5 + 3.), m = fb(p + w * 1.4), cl = smoothstep(.5, .74, m) * smoothstep(.01, .2, d.y);
              vec3 cc = mix(vec3(1.12, 1.08, 1.02), vec3(.58, .63, .70), smoothstep(.45, .85, fb(p + w * 1.4 + uSun.xz * .16)) * .8);
              c = mix(c, cc, cl * .85); if (d.y < 0.) c = mix(uHaze, vec3(.20, .19, .13), smoothstep(0., -.16, d.y));
              gl_FragColor = vec4(c, 1.); }`
    });
    const s2 = new THREE.Scene(); s2.add(new THREE.Mesh(new THREE.SphereGeometry(50, 48, 32), sky));
    const tm = renderer.toneMapping; renderer.toneMapping = THREE.NoToneMapping;
    const bg = new THREE.WebGLCubeRenderTarget(512, { type: THREE.HalfFloatType, generateMipmaps: false }); new THREE.CubeCamera(0.1, 100, bg).update(renderer, s2);
    const pm = new THREE.PMREMGenerator(renderer), env = pm.fromScene(s2, 0.01); pm.dispose();
    renderer.toneMapping = tm; bg.dispose(); scene.background = BE; scene.environment = env.texture;
}
