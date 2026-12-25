const SMOKE_QUAD = new THREE.PlaneGeometry(2, 2), WIND = [0.40, 0.13];
const smokeMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, uniforms: { ...U, uSunV: { value: new THREE.Vector3() }, uHazeC: { value: HAZE } },
    vertexShader: `attribute vec4 aA, aB; attribute vec3 aC; uniform float uTime; varying vec2 vQ; varying float vU, vS; varying vec3 vC; varying float vK;
        void main(){ float u = fract(uTime / aB.x + aB.y); vU = u; vS = aB.y * 7.31; vQ = position.xy; vC = aC; vK = aB.w; float r = aA.w * (1. + aB.z * pow(u, .8));
          vec3 c = aA.xyz; float rise = instanceMatrix[3][0]; c.y += rise * (1. - (1. - u) * (1. - u)) * .9; c.x += ${WIND[0].toFixed(2)} * rise * u * (.6 + u) + sin(u * 5. + vS) * r * .16; c.z += ${WIND[1].toFixed(2)} * rise * u * (.6 + u) + cos(u * 4. + vS * 1.7) * r * .16;
          vec4 mv = modelViewMatrix * vec4(c, 1.); float a = vS + u * .9, s = sin(a), k = cos(a); mv.xy += mat2(k, s, -s, k) * position.xy * r * 1.5; gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `uniform sampler2D uN; uniform vec3 uSunV; uniform float uTime; varying vec2 vQ; varying float vU, vS, vK; varying vec3 vC;
        void main(){ float d = length(vQ); if (d > 1.) discard; vec2 q = vQ * .11 + vec2(vS, vS * .7); float n = texture2D(uN, q + uTime * .004).r * .62 + texture2D(uN, q * 2.7 - uTime * .006).a * .38;
          float m = smoothstep(.0, .55, (1. - d) * 1.15 + (n - .5) * 1.5 - vU * .42), a = m * vK * smoothstep(0., .06, vU) * pow(1. - vU, 1.25);
          float an = vS + vU * .9; vec2 sl = mat2(cos(an), -sin(an), sin(an), cos(an)) * uSunV.xy; float l = .5 + .5 * dot(vQ, sl) + (n - .5) * .9; gl_FragColor = vec4(vC * mix(vec3(.50, .54, .60), vec3(1.18, 1.12, 1.04), clamp(l, 0., 1.)), a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`
});
function smokeStack(parent, x, z, h, r, o) {
    o = o || {}; const n = (o.n || 3) * 5, g = SMOKE_QUAD.clone(), A = [], B = [], D = [], c = new THREE.Color(o.col || 0xd3cfc6), m = new THREE.InstancedMesh(g, smokeMat, n), M = new THREE.Matrix4(), rise = (o.rise || h * 0.66) * 1.35;
    for (let i = 0; i < n; i++) { A.push(x, h + r * 0.2, z, r * 0.8); B.push((o.per || 5.2) * 1.5, (i + 0.5 * ((i * 7) % 3) / 3) / n, (o.grow || 2.6) * 1.15, (o.peak || 0.4) * 0.95); D.push(c.r, c.g, c.b); m.setMatrixAt(i, M.makeTranslation(rise, 0, 0)); }
    g.setAttribute('aA', new THREE.InstancedBufferAttribute(new Float32Array(A), 4)); g.setAttribute('aB', new THREE.InstancedBufferAttribute(new Float32Array(B), 4)); g.setAttribute('aC', new THREE.InstancedBufferAttribute(new Float32Array(D), 3));
    m.frustumCulled = false; m.renderOrder = 3; m.userData.live = true; parent.add(m);
}

const [ETX, ETZ] = NODE.ethanol, STEAM = 0xf6f4ee;
AK_STACKS.forEach(([sx, sz, r, h], i) => smokeStack(gStage[3], ...ak(sx, sz), h, r, { n: 4, per: 6.4 - i * 0.5, rise: 32, grow: 2.9, peak: 0.44 }));
smokeStack(gStage[1], ...ak(AK_OLDSTACK[0], AK_OLDSTACK[1]), AK_OLDSTACK[3], AK_OLDSTACK[2], { n: 2, per: 5.2, rise: 14, grow: 2.2, peak: 0.2 });

for (const [x, z, h, r] of COOL) smokeStack(gStage[1], x, z, h, r, r > 4 ? { n: 5, per: 6.2, rise: 46, grow: 2.2, peak: 0.5, col: STEAM } : { n: 2, per: 4.6, rise: 9, grow: 1.4, peak: 0.3, col: STEAM });
for (const i of [0, 1, 2, 3]) smokeStack(gStage[1], AK.nauHoi.x - 12 + i * 8, AK.nauHoi.z + 4, AK.nauHoi.h + 3, 1.5, { n: 3, per: 4.8 + i * 0.4, rise: 17, grow: 2.4, peak: 0.36, col: STEAM });
for (const z of [-65, -80.5]) for (const s of [-1, 1]) smokeStack(gStage[3], 340 + s * 7.3, z, 9.6, 5, { n: 3, per: 5.4, rise: 17, grow: 1.6, peak: 0.36, col: STEAM });
for (const [s, x, z, h, r] of [[5, gx(14) - 26, gz(-7) - 25, 19, 0.8], [6, gx(14) + 57, gz(-4) - 11, 24.6, 1.0], [6, gx(14) - 19, gz(-1) - 13, 16, 0.9], [6, gx(14) + 14, gz(-1) - 13, 15, 0.9], [2, gx(14) + 34, gz(-9.5) - 9, 14.5, 0.9]]) smokeStack(gStage[s], x, z, h, r, { n: 2, per: 5, rise: 13, grow: 2, peak: 0.26, col: STEAM });
smokeStack(gStage[4], ETX + 26.2, ETZ + 20, 7.0, 1.8, { n: 2, per: 4.6, rise: 8, grow: 1.3, peak: 0.3, col: STEAM });
smokeStack(gStage[4], ETX - 22, ETZ - 14, 22, 1.10, { n: 3, per: 4.2, rise: 16, grow: 2.2, peak: 0.26, col: 0xe9e4d8 });
