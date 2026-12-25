const NOISE = `
float h31(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
float h21(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float vn3(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z); }
float vn2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
float fbm2(vec2 p){ float a=.5,s=0.; for(int i=0;i<4;i++){ s+=a*vn2(p); p=mat2(1.6,1.2,-1.2,1.6)*p; a*=.5; } return s; }
`;

const SO = (() => { const n = 256, R = rng(97), t = new THREE.DataTexture(Uint16Array.from({ length: n * n }, () => THREE.DataUtils.toHalfFloat(R())), n, n, THREE.RedFormat, THREE.HalfFloatType); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true; return t; })();
const SO3 = (() => { const n = 32, R = rng(98), t = new THREE.Data3DTexture(Uint16Array.from({ length: n * n * n }, () => THREE.DataUtils.toHalfFloat(R())), n, n, n); t.format = THREE.RedFormat; t.type = THREE.HalfFloatType; t.wrapS = t.wrapT = t.wrapR = THREE.RepeatWrapping; t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true; return t; })();
const NOISE_A = NOISE.replace(/float vn2\(vec2 p\)\{.*\}/, 'uniform sampler2D uSo; float vn2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return textureLod(uSo,(i+f+.5)/256.,0.).r; }')
    .replace(/float vn3\(vec3 p\)\{[\s\S]*?f\.z\); \}/, 'uniform highp sampler3D uSo3; float vn3(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return textureLod(uSo3,(i+f+.5)/32.,0.).r; }');
const SOU = { uSo: { value: SO }, uSo3: { value: SO3 } };
const DUST = new THREE.Color(0xa07c5c);
const shellMats = [];
function M(color, o = {}) {
    const m = new (o.clear ? THREE.MeshPhysicalMaterial : THREE.MeshStandardMaterial)({ color, roughness: o.rough ?? 0.5, metalness: o.metal ?? 0, side: o.side || THREE.FrontSide });
    if (o.clear) { m.clearcoat = o.clear; m.clearcoatRoughness = 0.22; }
    const U = { ...SOU, uDust: { value: o.dust ?? 0.5 }, uChip: { value: o.chip ?? 0.4 }, uDC: { value: DUST }, uY: { value: o.y0 ?? 0 } };
    m.onBeforeCompile = s => {
        Object.assign(s.uniforms, U);
        s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vOP; varying vec3 vON; varying float vWY;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvOP=position; vON=mat3(modelMatrix)*normal; vWY=(modelMatrix*vec4(position,1.)).y;');
        s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vOP; varying vec3 vON; varying float vWY; uniform float uDust,uChip,uY; uniform vec3 uDC;' + NOISE_A + 'float gD; const mat3 RT=mat3(.36,.48,-.8,-.8,.6,0.,.48,.64,.6);')
            .replace('#include <color_fragment>', `#include <color_fragment>
              { float y=vWY+uY, n1=vn3(vOP*2.7), n2=vn3(RT*vOP*11.)*.55+vn3(RT*RT*vOP*27.)*.45, n3=vn3(RT*vOP*83.), st=vn3(vec3(vOP.x*16.,y*1.1,vOP.z*16.));
                float up=clamp(vON.y,0.,1.), low=1.-smoothstep(.05,2.2,y);
                diffuseColor.rgb*=.9+.16*n1+.07*(n3-.5);
                float ch=smoothstep(.655,.70,n2*.7+n3*.3+low*.04)*uChip;
                diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.13,.11,.10),ch*.85);
                gD=clamp(uDust*(low*.95+up*.55+.12)*(.45+1.1*n1)+uDust*.45*(st-.55)*(1.-up)+uDust*.3*(n2-.5),0.,.92);
                diffuseColor.rgb=mix(diffuseColor.rgb,uDC*(.75+.4*n3),gD); }`)
            .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.96,gD*.9);')
            .replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\nmetalnessFactor*=1.-gD*.9;');
        if (o.clear) s.fragmentShader = s.fragmentShader.replace('#include <clearcoat_pars_fragment>', '#include <clearcoat_pars_fragment>').replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\nmaterial.clearcoat*=1.-gD;');
    };
    m.customProgramCacheKey = () => 'weather' + (o.clear ? 1 : 0);
    if (o.shell) { shellMats.push(m); m.userData.shell = o.shell; }
    return m;
}
const YEL = 0xd99a10;
const MAT = {
    paint: M(YEL, { rough: 0.42, clear: 0.7, dust: 0.5, chip: 0.35, shell: 0.1 }),
    paintS: M(YEL, { rough: 0.42, clear: 0.7, dust: 0.5, chip: 0.4 }),
    frame: M(0x2b2d2f, { rough: 0.6, metal: 0.3, dust: 0.45, chip: 0.4, shell: 0.12 }),
    dark: M(0x26282a, { rough: 0.5, metal: 0.35, dust: 0.32, chip: 0.3 }),
    steel: M(0x9a9a96, { rough: 0.36, metal: 0.92, dust: 0.45, chip: 0.25 }),
    tiny: M(0x9a9a96, { rough: 0.36, metal: 0.92, dust: 0.45, chip: 0.25 }),
    bolt: M(0x9a9a96, { rough: 0.36, metal: 0.92, dust: 0.4, chip: 0.2, shell: 0.05 }),
    worn: M(0xc4c0b8, { rough: 0.24, metal: 1, dust: 0.22, chip: 0.1 }),
    chrome: M(0xe8e8e8, { rough: 0.08, metal: 1, dust: 0.08, chip: 0 }),
    red: M(0xa81f14, { rough: 0.45, metal: 0.1, dust: 0.45, chip: 0.7 }),
    rubber: M(0x17171a, { rough: 0.7, dust: 0.2, chip: 0 }),
    hose: M(0x17171a, { rough: 0.7, dust: 0.2, chip: 0, shell: 0.06 }),
    tyre: M(0x1b1a1a, { rough: 0.86, dust: 0.3, chip: 0 }),
    rom: new THREE.MeshStandardMaterial({ color: 0xa88b5c, roughness: 0.9, side: THREE.DoubleSide }),
    track: M(0x4a4541, { rough: 0.5, metal: 0.8, dust: 0.75, chip: 0.2, shell: 0.22 }),
    plastic: M(0x1d1f21, { rough: 0.62, dust: 0.26, chip: 0.05, shell: 0.12, side: THREE.DoubleSide }),
    grille: M(0x111213, { rough: 0.8, dust: 0.7, chip: 0, shell: 0.12 }),
    white: M(0xd9d6cc, { rough: 0.5, dust: 0.4, chip: 0.2 }),
    seat: M(0x33312e, { rough: 0.95, dust: 0.15, chip: 0 }),
    blue: M(0x1d4a72, { rough: 0.4, clear: 0.7, dust: 0.45, chip: 0.3 }),
    rim: M(0xcfcabc, { rough: 0.5, dust: 0.55, chip: 0.4, side: THREE.DoubleSide }),
    bin: M(0x6d7f86, { rough: 0.55, metal: 0.35, dust: 0.6, chip: 0.6 }),
    brass: M(0xb58a3a, { rough: 0.35, metal: 1, dust: 0.3, chip: 0 }),
    glass: new THREE.MeshPhysicalMaterial({ color: 0x2c3a38, roughness: 0.04, metalness: 0, transparent: true, opacity: 0.42, envMapIntensity: 1.7, specularIntensity: 1, depthWrite: false, side: THREE.DoubleSide }),
    lamp: new THREE.MeshStandardMaterial({ color: 0xfff6dc, emissive: 0xfff0c8, emissiveIntensity: 0.55, roughness: 0.15 }),
    amber: new THREE.MeshStandardMaterial({ color: 0xff9a1a, emissive: 0xff7a00, emissiveIntensity: 0.9, roughness: 0.25 }),
    tail: new THREE.MeshStandardMaterial({ color: 0xb01212, emissive: 0x600505, roughness: 0.3 })
};
MAT.glass.userData.noCast = true;

const traCanvas = t => { t.onUpdate = () => { t.image.width = t.image.height = 0; t.onUpdate = null; }; return t; };
function canvasTex(w, h, draw, srgb = true) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = traCanvas(new THREE.CanvasTexture(c)); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
const decal = (w, h, draw, rough = 0.5) => { const m = new THREE.MeshStandardMaterial({ map: canvasTex(w, h, draw), roughness: rough, transparent: true, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }); m.userData.noCast = true; return m; };
MAT.hazard = decal(256, 64, (x, w, h) => { x.fillStyle = '#e3b21a'; x.fillRect(0, 0, w, h); x.fillStyle = '#17171a'; for (let i = -2; i < 10; i++) { x.beginPath(); x.moveTo(i * 40, h); x.lineTo(i * 40 + 20, h); x.lineTo(i * 40 + 52, 0); x.lineTo(i * 40 + 32, 0); x.fill(); } });
MAT.number = decal(512, 128, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = '#1a1b1c'; x.font = '800 92px "Arial Narrow", Arial, sans-serif'; x.textBaseline = 'middle'; x.fillText('MÍA  08', 14, h / 2 + 4); x.fillRect(0, h - 8, w, 5); });
MAT.warn = decal(128, 160, (x, w, h) => { x.fillStyle = '#e8b51c'; x.fillRect(0, 0, w, h); x.fillStyle = '#111'; x.beginPath(); x.moveTo(64, 14); x.lineTo(112, 92); x.lineTo(16, 92); x.fill(); x.fillStyle = '#e8b51c'; x.fillRect(59, 36, 10, 32); x.fillRect(59, 74, 10, 9); x.fillStyle = '#111'; for (let i = 0; i < 4; i++) x.fillRect(16, 106 + i * 12, 96 - (i % 2) * 22, 5); });

const meshTex = (n, bar) => { const t = canvasTex(128, 128, (x, w) => { x.clearRect(0, 0, w, w); x.fillStyle = '#fff'; for (let i = 0; i < n; i++) { x.fillRect(i * w / n, 0, bar, w); x.fillRect(0, i * w / n, w, bar); } }, false); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
MAT.mesh = new THREE.MeshStandardMaterial({ color: 0x77807f, roughness: 0.55, metalness: 0.5, map: null, alphaMap: null, side: THREE.DoubleSide });
{ const t = meshTex(4, 9); const m = MAT.mesh; m.map = t; m.alphaTest = 0.4; m.color.set(0x7c8482); }
MAT.chu = ['520/70 R38', '380/70 R28', '500/60 R22.5'].map(co => { const m = decal(2048, 64, (x, w, h) => { x.clearRect(0, 0, w, h); x.font = '700 40px "Arial Narrow", Arial, sans-serif'; x.textBaseline = 'middle'; for (let i = 0; i < 2; i++) for (const [t, u] of [['AGRI  RADIAL', 0.03], [co, 0.30]]) { x.fillStyle = 'rgba(120,108,92,.55)'; x.fillText(t, (i / 2 + u) * w, h / 2 - 1.5); x.fillStyle = 'rgba(13,12,12,.95)'; x.fillText(t, (i / 2 + u) * w, h / 2 + 1); } }, 0.7); m.side = THREE.DoubleSide; m.map.wrapS = THREE.RepeatWrapping; m.map.repeat.x = -1; return m; });
