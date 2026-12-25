{
    const N = 520, g = SMOKE_QUAD.clone(), A = new THREE.InstancedBufferAttribute(new Float32Array(N * 4).fill(-99), 4), B = new THREE.InstancedBufferAttribute(new Float32Array(N * 4), 4), uT = { value: 0 }; let q = 0;
    A.setUsage(THREE.DynamicDrawUsage); B.setUsage(THREE.DynamicDrawUsage); g.setAttribute('aA', A); g.setAttribute('aB', B);
    const mat = new THREE.ShaderMaterial({
        transparent: true, depthWrite: false, uniforms: { uN: U.uN, uSunV: smokeMat.uniforms.uSunV, uT },

        vertexShader: `attribute vec4 aA, aB; uniform float uT; varying vec2 vQ; varying vec4 vS; void main(){ float bui = floor(aB.w), k = fract(aB.w), life = mix(2.6, 2.1, bui), t = uT - aA.w, u = t / life; vQ = position.xy; float sd = fract(aA.w * 7.13 + aA.x * .37); vS = vec4(u, sd, k, bui);
              if (u < 0. || u >= 1.) { gl_Position = vec4(2., 2., 2., 1.); return; }
              float e = (1. - exp(-3.2 * t)) / 3.2, w = t - e * .6; vec3 c = aA.xyz + aB.xyz * e; c.y += mix(1.05, .16, bui) * w; c.xz += vec2(${WIND[0].toFixed(2)}, ${WIND[1].toFixed(2)}) * 1.9 * w; c.x += sin(sd * 40. + t * 3.) * .12 * t;
              float r = mix(.30 + 1.15 * pow(t, .8), .45 + 1.05 * pow(t, .7), bui) * (.8 + .5 * sd), a = sd * 6.28 + t * .7, s = sin(a), o = cos(a); vec4 mv = modelViewMatrix * vec4(c, 1.); mv.xy += mat2(o, s, -s, o) * position.xy * r; gl_Position = projectionMatrix * mv; }`,
        fragmentShader: `uniform sampler2D uN; uniform vec3 uSunV; varying vec2 vQ; varying vec4 vS; void main(){ float d = dot(vQ, vQ); if (d > 1.) discard; vec2 q = vQ * .10 + vS.y * vec2(5.3, 9.1); float n = texture2D(uN, q).r * .6 + texture2D(uN, q * 2.6).a * .4;
              float a = pow(1. - d, 1.25) * (.35 + .65 * smoothstep(.30, .60, n)) * vS.z * pow(1. - vS.x, 1.2) * mix(1.7, 1., vS.w) * (1. + .8 * exp(-9. * vS.x)); if (a < .004) discard; float l = .5 + .5 * dot(vQ, uSunV.xy) + (n - .5) * .8;
              vec3 c = vS.w > .5 ? vec3(.60, .47, .34) : mix(vec3(.13, .125, .12), vec3(.46, .45, .44), smoothstep(0., .55, vS.x)); gl_FragColor = vec4(c * (.62 + .5 * clamp(l, 0., 1.)), min(a, .85));
              #include <tonemapping_fragment>
              #include <colorspace_fragment>
            }`
    });
    const m = new THREE.InstancedMesh(g, mat, N), I = new THREE.Matrix4(); for (let i = 0; i < N; i++) m.setMatrixAt(i, I); m.frustumCulled = false; m.renderOrder = 3; m.userData.live = true; gStage[0].add(m);
    const P = new THREE.Vector3(), D = new THREE.Vector3(), O = new THREE.Vector3(), phun = (t, loai, dam) => { A.setXYZW(q, P.x, P.y, P.z, t); B.setXYZW(q, D.x, D.y, D.z, loai + Math.min(0.99, Math.max(0.01, dam))); q = (q + 1) % N; A.needsUpdate = B.needsUpdate = true; };
    const src = [...doan.cars.map(c => ({ o: c.g, ong: [2.35, 0.95, -1.86], huong: [-1.2, 0.2, -1.6], banh: [[-6.1, 0.3, -1.42], [-6.1, 0.3, 1.42]], nho: 1 })), { o: doan.hv, ong: [1.02, 7.3, 0.74], huong: [-2.2, 3.4, 0], banh: [[-3.2, 0.3, -1.5], [-3.2, 0.3, 1.5]], nho: 0 }];
    for (const [i, s] of src.entries()) { s.t = i * 0.013; s.b = i * 0.021; s.x = s.o.position.x; s.z = s.o.position.z; s.v = 0; s.ga = 0; }
    let last = 0;
    LIVE.push({ on: () => gStage[0].visible, step: (dt, t) => {
        uT.value = t; if (Math.abs(t - last) > 1) for (const s of src) { s.t = t + (s.t % 0.2); s.b = t + (s.b % 0.2); } last = t; if (!(dt > 0)) return;
        for (const s of src) {
            const p = s.o.position, v = Math.min(14, Math.hypot(p.x - s.x, p.z - s.z) / dt), a = (v - s.v) / dt; s.x = p.x; s.z = p.z; s.v += (v - s.v) * Math.min(1, dt * 6); s.ga += (Math.min(1, Math.max(0, a) * 0.10 + (s.nho ? 0.05 * v : 0.55)) - s.ga) * Math.min(1, dt * 3);

            if (t >= s.t) { s.t = t + 0.20 - 0.09 * s.ga; P.set(...s.ong).applyQuaternion(s.o.quaternion).add(p); D.set(...s.huong).applyQuaternion(s.o.quaternion); phun(t, 0, (s.nho ? 0.16 : 0.34) + 0.5 * s.ga); }
            if (t >= s.b && s.v > 1.2 && p.x < -255 + VAO && p.z > -30) { s.b = t + 0.17; for (const w of s.banh) { P.set(...w).applyQuaternion(s.o.quaternion).add(p); D.set(-0.6, 0.7, w[2] * 0.4).applyQuaternion(s.o.quaternion); phun(t, 1, 0.08 + 0.035 * s.v); } }
        }
    } });
}
