const wrap = document.getElementById('stage');
const renderer = new THREE.WebGLRenderer({ antialias: true, stencil: false, powerPreference: 'high-performance' });
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.92;
wrap.appendChild(renderer.domElement);
const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(38, 1, 0.08, 900);
const HAZE = new THREE.Color(0.70, 0.74, 0.74); scene.fog = new THREE.FogExp2(HAZE, 0.0046);

const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, toneMapped: false, uniforms: { uSun: { value: SUN }, uHaze: { value: HAZE }, uEnv: { value: 0 } },
    vertexShader: 'varying vec3 vD; void main(){ vD=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: 'varying vec3 vD; uniform vec3 uSun,uHaze; uniform float uEnv;' + NOISE + `
    float fb(vec2 p){ float a=.5,s=0.; for(int i=0;i<6;i++){ s+=a*vn2(p); p=mat2(1.6,1.2,-1.2,1.6)*p; a*=.5; } return s; }
    void main(){ vec3 d=normalize(vD); float y=max(d.y,0.), mu=max(dot(d,uSun),0.);
      vec3 c=mix(uHaze*1.05,vec3(.17,.34,.62),pow(y,.52)); c+=vec3(1.,.78,.5)*(pow(mu,7.)*.18+pow(mu,60.)*.5);
      vec2 p=d.xz/(d.y+.14)*1.15; float w=fb(p*.5+3.), n=fb(p+w*1.4), cl=smoothstep(.50,.74,n)*smoothstep(.015,.2,d.y);
      float shade=smoothstep(.45,.85,fb(p+w*1.4+uSun.xz*.16)); vec3 cc=mix(vec3(1.04,1.,.95),vec3(.56,.61,.68),shade*.8)+vec3(1.,.8,.55)*pow(mu,9.)*.3;
      c=mix(c,cc,cl*.86);
      if(uEnv>.5) c+=vec3(1.,.86,.66)*smoothstep(.9975,.9995,mu)*36.;
      if(d.y<0.) c=mix(uHaze*.9,uEnv>.5?vec3(.27,.20,.13):uHaze,smoothstep(0.,-.12,d.y));
      gl_FragColor=vec4(c,1.); }`
});
{
    const sc = new THREE.Scene(); sc.add(new THREE.Mesh(new THREE.SphereGeometry(50, 48, 32), skyMat));
    const tm = renderer.toneMapping; renderer.toneMapping = THREE.NoToneMapping;
    const bg = new THREE.WebGLCubeRenderTarget(768, { type: THREE.HalfFloatType, generateMipmaps: false, depthBuffer: false }), cam = new THREE.CubeCamera(0.1, 100, bg); cam.update(renderer, sc);
    skyMat.uniforms.uEnv.value = 1; const pm = new THREE.PMREMGenerator(renderer), env = pm.fromScene(sc, 0.01); pm.dispose();
    renderer.toneMapping = tm; scene.background = bg.texture; scene.environment = env.texture; scene.environmentIntensity = 0.62;
}
const OB = 2560, sun = new THREE.DirectionalLight(0xffe3bd, 4.1); sun.castShadow = true; sun.shadow.mapSize.set(OB, OB); sun.shadow.bias = -0.00025; sun.shadow.radius = 2.2;
scene.add(sun, sun.target);
const _sx = new THREE.Vector3().crossVectors(UP, SUN).normalize(), _sy = new THREE.Vector3().crossVectors(SUN, _sx); let _sr = 0;
function fitShadow(c, dist) {
    const R = Math.pow(1.3, Math.ceil(Math.log(clamp(dist * 0.95 + 2.5, 6, 30)) / Math.log(1.3))), cam = sun.shadow.camera;
    if (R !== _sr) { _sr = R; cam.left = -R; cam.right = R; cam.top = R; cam.bottom = -R; cam.near = 1; cam.far = 140; cam.updateProjectionMatrix(); sun.shadow.normalBias = R * 0.0016; }
    const t = 2 * R / OB, a = Math.round(c.dot(_sx) / t) * t, b = Math.round(c.dot(_sy) / t) * t;
    sun.target.position.set(0, 0, 0).addScaledVector(_sx, a).addScaledVector(_sy, b).addScaledVector(SUN, c.dot(SUN)); sun.position.copy(sun.target.position).addScaledVector(SUN, 70);
}
