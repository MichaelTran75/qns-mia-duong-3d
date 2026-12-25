function litter(geo, mat, inst, L, X0, cutX, colorCode, shadow = false, bend = 0, geoX = null, tam = 12) {
    let dm = null;
    const vert = s => {
        Object.assign(s.uniforms, DATU); s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
          attribute vec4 iA,iB; varying vec4 vR; varying vec3 vLP;${DAT}
          void lit(inout vec3 p, inout vec3 n){ vLP=p; float xr=mod(iA.x-uS-(${X0.toFixed(2)}),${L.toFixed(2)})+(${X0.toFixed(2)}); float r=fract(iA.x*7.31+iA.z*3.77+iA.w); vR=vec4(r,fract(r*17.3),xr,iA.y);
            float vis=(abs(iA.z)<.62&&xr>${cutX.toFixed(2)})?0.:1.; p*=iB.xyz*vis; ${bend === 2 ? 'float cr=max(laneT(iA.z)*passT(xr-.12),laneH(iA.z)*passH(xr-.12)); p*=vec3(1.+.12*cr,1.-.68*cr,1.+.9*cr); vR.w=cr;' : ''} n=normalize(n/max(iB.xyz,vec3(.001)));
            float ct=cos(iB.w),st=sin(iB.w),c=cos(iA.w),s=sin(iA.w); p=vec3(ct*p.x-st*p.y,st*p.x+ct*p.y,p.z); n=vec3(ct*n.x-st*n.y,st*n.x+ct*n.y,n.z);
            p=vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z)+vec3(xr,0.,iA.z);
            { vec2 w=${bend === 1 ? 'p.xz' : 'vec2(xr,iA.z)'}; float o=iA.y-ridge(iA.z), hh=p.y+o; ${bend === 1 ? `float la=laneT(w.y), lb=laneH(w.y), ps=max(la*passT(w.x-.1),lb*passH(w.x-.1)); hh=max(hh,.002)*(1.-.70*ps);
              float g=gap(w), e=(g-.05)/.03; hh+=(la+lb)*.045*r*r*exp(-e*e)*(1.-ps)*step(uFr-.1,w.x+9.*lb); hh=min(hh,g+.003+.005*r);` : bend === 2 ? 'hh=min(hh-o*.5*cr,gap(w)+.012);' : ''} p.y=gnd(w)+hh; } n=vec3(c*n.x+s*n.z,n.y,-s*n.x+c*n.z); }`);
        if (s.fragmentShader.includes('roughness')) s.vertexShader = s.vertexShader.replace('#include <beginnormal_vertex>', 'vec3 cP=position,objectNormal=normal; lit(cP,objectNormal);').replace('#include <begin_vertex>', 'vec3 transformed=cP;');
        else s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', 'vec3 transformed=position,cN=vec3(0.,1.,0.); lit(transformed,cN);');
    };
    mat.onBeforeCompile = s => { vert(s); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec4 vR; varying vec3 vLP;' + NOISE_A).replace('#include <color_fragment>', colorCode); };
    mat.customProgramCacheKey = () => 'lit' + bend + colorCode.length + '|' + cutX + '|' + L;
    if (shadow) { dm = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }); dm.onBeforeCompile = vert; dm.customProgramCacheKey = () => 'litD' + bend + cutX + '|' + L; }
    chiaO(inst.map(a => [...a, a[2]]), L, l => {
        const iA = new THREE.InstancedBufferAttribute(new Float32Array(l.flatMap(a => a.slice(0, 4))), 4), iB = new THREE.InstancedBufferAttribute(new Float32Array(l.flatMap(a => a.slice(4, 8))), 4);
        const lam = (src, n) => { const g = new THREE.InstancedBufferGeometry(); for (const k of ['position', 'normal', 'uv']) if (src.attributes[k]) g.setAttribute(k, src.attributes[k]); if (src.index) g.setIndex(src.index); g.setAttribute('iA', iA); g.setAttribute('iB', iB); g.instanceCount = n; return g; };
        const m = new THREE.Mesh(lam(geo, l.length), mat); if (geoX) m.userData.xa = [lam(geoX, l.length), tam]; m.receiveShadow = true; if (dm) { m.castShadow = true; m.customDepthMaterial = dm; } scene.add(m); return m;
    }, X0, 0.6);
}
const yRidge = z => RIDGE * Math.cos(6.28318 * z / ROW);
{
    const R = rng(77), X0 = -34, L = 60;

    const goc = n => mergeGeos([0, 1, 2, 3, 4].map(i => { const a = i * 1.3, d = 0.03 + 0.022 * (i % 3), h = 0.075 + 0.03 * ((i * 7) % 5) / 5; return new THREE.CylinderGeometry(0.0155, 0.017, h, n, 1).applyMatrix4(new THREE.Matrix4().makeRotationZ((i % 2 ? 1 : -1) * 0.13)).translate(Math.cos(a) * d * 2, h / 2 - 0.02, Math.sin(a) * d * 1.8); })), stub = goc(8);
    const st = []; for (let r = 0; r <= 12; r++) for (let x = 0; x < L - 0.1; x += 0.4) st.push([x + (R() - 0.5) * 0.12, yRidge(0) - 0.005, -r * ROW + (R() - 0.5) * 0.12, R() * 6.28, 1, 0.8 + R() * 0.7, 1, 0]);
    litter(stub, new THREE.MeshStandardMaterial({ roughness: 0.75 }), st, L, X0, CUT, 'float cp=smoothstep(.045,.06,vLP.y); vec3 col=mix(vec3(.20,.13,.07),mix(vec3(.40,.36,.14),vec3(.33,.17,.12),vR.x),smoothstep(-.02,.03,vLP.y)); if(abs(dFdx(vLP.y))+abs(dFdy(vLP.y))<.0004&&vLP.y>.03) col=vec3(.80,.72,.48)*(.8+.3*vn2(vLP.xz*900.)); diffuseColor.rgb=col;', true, 0, goc(4), 9);

    const strip = (len, w, n, c, phang) => { n += 1; const p = [], uv = [], ix = []; for (let i = 0; i <= n; i++) { const t = i / n, x = (t - 0.5) * len, y = c * Math.sin(t * 3.14) + 0.2 * c * Math.sin(t * 7), k = w * 0.5 * Math.pow(Math.sin(clamp(t * 0.92 + 0.05) * 3.14), 0.5); if (phang) { p.push(x, y, -k, x, y, k); uv.push(t, 0, t, 1); if (i < n) ix.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); continue; } p.push(x, y, -k, x, y + k * 0.35, 0, x, y, k); uv.push(t, 0, t, 0.5, t, 1); if (i < n) for (const u of [0, 1]) { const a = i * 3 + u; ix.push(a, a + 1, a + 3, a + 1, a + 4, a + 3); } } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); return g; };
    const LC = 'float mb=1.-smoothstep(.06,.16,abs(vUvL-.5)*2.); vec3 a=mix(vec3(.40,.28,.145),vec3(.68,.555,.36),vR.x); a=mix(a,vec3(.36,.38,.16),step(.93,vR.y)*.6); a=mix(a,vec3(.30,.19,.10),step(vR.y,.16)*.8); a=mix(a,a*1.25,mb*.5); { float so=vn2(vec2(vLP.x*22.,vLP.z*520.)), dom=vn2(vec2(vLP.x*26.+vR.x*60.,vLP.z*70.)); a*=.66+.55*so; a=mix(a,vec3(.20,.125,.07),smoothstep(.62,.80,dom)*.55); a*=mix(.55,1.,smoothstep(-.004,.03,vLP.y+.02)); } diffuseColor.rgb=a;'.replace(/vUvL/g, '(vLP.z/.045+.5)');
    const l1 = [], l2 = [];
    for (let i = 0; i < 15000; i++) { const q = R(), z = q < 0.17 ? (R() - 0.5) * 1.2 : -0.6 - Math.pow(R(), 1.35) * 25, x = R() * L; (i % 2 ? l1 : l2).push([x, yRidge(z) + 0.012 + R() * 0.035, z, R() * 6.28, 0.45 + R() * 0.85, 0.7 + R() * 0.9, 0.35 + R() * 0.65, (R() - 0.5) * 0.35]); }
    litter(strip(0.55, 0.045, 5, 0.03), new THREE.MeshStandardMaterial({ roughness: 0.85, side: THREE.DoubleSide }), l1, L, X0, -1.9, LC, true, 1, strip(0.55, 0.052, 3, 0.036, true), 14);
    litter(strip(0.34, 0.036, 4, 0.045), new THREE.MeshStandardMaterial({ roughness: 0.85, side: THREE.DoubleSide }), l2, L, X0, -1.9, LC, false, 1, strip(0.34, 0.042, 2, 0.054, true), 14);

    const l3 = []; for (let i = 0; i < 2600; i++) { const z = -0.5 + R() * 3.2; l3.push([R() * 40, yRidge(z) + 0.015 + R() * 0.03, z, R() * 6.28, 0.5 + R() * 0.8, 0.7 + R() * 0.8, 0.4 + R() * 0.5, (R() - 0.5) * 0.3]); }
    litter(strip(0.5, 0.04, 4, 0.03), new THREE.MeshStandardMaterial({ roughness: 0.85, side: THREE.DoubleSide }), l3, 40, -14, 99, LC, false, 1, strip(0.5, 0.04, 2, 0.036, true), 12);

    const l4 = []; for (let i = 0; i < 6500; i++) { const z = TZ + (R() + R() - 1) * 2.5, q = R(); l4.push([R() * L, yRidge(z) + 0.01 + q * q * 0.075, z, R() * 6.28, 0.3 + R() * 0.65, 0.6 + R() * 1.4, 0.22 + R() * 0.5, (R() - 0.5) * 0.7]); }
    litter(strip(0.5, 0.042, 6, 0.045), new THREE.MeshStandardMaterial({ roughness: 0.86, side: THREE.DoubleSide }), l4, L, X0, -1.9, LC, true, 1, strip(0.5, 0.042, 3, 0.052, true), 13);

    const l6 = []; for (let i = 0; i < 9000; i++) { const z = TZ + (R() + R() - 1) * 4.2; l6.push([R() * L, yRidge(z) + 0.006 + R() * 0.02, z, R() * 6.28, 0.35 + R() * 0.8, 0.5 + R() * 0.8, 0.16 + R() * 0.22, (R() - 0.5) * 0.16]); }
    litter(strip(0.42, 0.036, 3, 0.022), new THREE.MeshStandardMaterial({ roughness: 0.9, side: THREE.DoubleSide }), l6, L, X0, -1.9, LC, false, 1, strip(0.42, 0.043, 2, 0.026, true), 13);

    const khucX = new THREE.CylinderGeometry(0.0125, 0.0135, 0.13, 5, 1).rotateZ(Math.PI / 2), khuc = new THREE.CylinderGeometry(0.0125, 0.0135, 0.13, 9, 5).rotateZ(Math.PI / 2); { const p = khuc.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) * (1 + 0.10 * Math.sin(p.getX(i) * 90)) + 0.006 * Math.sin(p.getX(i) * 14)); khuc.computeVertexNormals(); }
    const l5 = []; for (let i = 0; i < 1500; i++) { const z = TZ + (R() + R() - 1) * 2.8; l5.push([R() * L, yRidge(z) + 0.013, z, R() * 6.28, 0.35 + R() * 1.1, 0.6 + R() * 0.5, 0.6 + R() * 0.5, (R() - 0.5) * 0.2]); }
    litter(khuc, new THREE.MeshStandardMaterial({ roughness: 0.7 }), l5, L, X0, -1.9, 'float fb=vn2(vec2(vLP.x*24.,(vLP.z+vLP.y)*620.)); vec3 a=mix(vec3(.44,.40,.17),vec3(.34,.19,.12),step(.6,vR.y)); a=mix(a,vec3(.60,.47,.28),step(vR.y,.3)); a*=.75+.45*fb; a=mix(a,mix(vec3(.50,.38,.20),vec3(.84,.75,.52),fb),vR.w*.8); diffuseColor.rgb=a;', true, 2, khucX, 8);

    const clod = new THREE.IcosahedronGeometry(1, 1); { const p = clod.attributes.position; for (let i = 0; i < p.count; i++) { const k = 0.78 + 0.4 * hash(Math.round(p.getX(i) * 50), Math.round(p.getY(i) * 50 + p.getZ(i) * 90)); p.setXYZ(i, p.getX(i) * k, p.getY(i) * k, p.getZ(i) * k); } clod.computeVertexNormals(); }
    const cl = []; for (let i = 0; i < 4200; i++) { const z = 3.4 - Math.pow(R(), 1.4) * 22, s = 0.006 + Math.pow(R(), 4) * 0.030; cl.push([R() * 48, yRidge(z) + s * 0.25, z, R() * 6.28, s * (1 + R() * 0.5), s * 0.75, s, R()]); }
    litter(clod, new THREE.MeshStandardMaterial({ roughness: 1 }), cl, 48, -22, 99, 'diffuseColor.rgb=mix(vec3(.20,.095,.052),vec3(.42,.24,.145),vR.x*.6+.4*vn3(vLP*5.));', false, 0, new THREE.IcosahedronGeometry(0.98, 0), 8);
}
