const airLeaf = (() => {
    const p = [], ix = [], n = 5; for (let i = 0; i <= n; i++) { const t = i / n, w = 0.5 * Math.pow(Math.sin(clamp(t * 0.9 + 0.06) * 3.14), 0.6); p.push(t - 0.5, 0, -w, t - 0.5, 0, w); if (i < n) { const a = i * 2; ix.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } }
    return { p, ix };
})();
function flying(N, P, kind, seed) {
    const g = new THREE.InstancedBufferGeometry(), R = rng(seed), a = new Float32Array(N * 4); for (let i = 0; i < N * 4; i++) a[i] = R(); g.setAttribute('position', new THREE.Float32BufferAttribute(airLeaf.p, 3)); g.setIndex(airLeaf.ix); g.setAttribute('iR', new THREE.InstancedBufferAttribute(a, 4)); g.instanceCount = N;
    const ho = new THREE.Vector3(-1.10, 0.78, 0).applyAxisAngle(UP, FAN.yaw).add(new THREE.Vector3(FAN.x, 2.93, 0)), hd = new THREE.Vector3(-0.92, -0.2, 0).applyAxisAngle(UP, FAN.yaw), f = v => `vec3(${v.x.toFixed(3)},${v.y.toFixed(3)},${v.z.toFixed(3)})`;
    const body = kind === 'leaf' ? `
        float dl=.42; vec3 a0=vec3(${(CH.x - 0.15).toFixed(3)},${CH.y.toFixed(3)},(r.y-.5)*.7), a1=vec3(${(FAN.x + 0.15).toFixed(3)}+(r.z-.5)*.7,2.25,(r.y-.5)*.8), a2=vec3(${FAN.x.toFixed(2)}+(r.z-.5)*1.1,3.2,(r.y-.5)*1.1), a3=${f(ho)}+vec3(0.,(r.z-.5)*.8,(r.y-.5)*.95);
        if(age<dl){ float u=age/dl, w=1.-u; c=w*w*w*a0+3.*w*w*u*a1+3.*w*u*u*a2+u*u*u*a3; } else { float t=age-dl, k=1.9, e=(1.-exp(-k*t))/k; vec3 v0=${f(hd)}*(6.+4.*r.w)+vec3((r.y-.5)*2.,(r.z-.5)*2.6+.6,(r.z-.5)*3.4); c=a3+v0*e; c.y-=(1.0+.9*r.y)*(t-e); c.x-=${V.toFixed(2)}*(t-e); c+=.16*(1.-exp(-t*2.))*vec3(sin(t*5.+r.x*40.),sin(t*7.+r.y*40.)*.6,cos(t*6.+r.z*40.)); if(c.y<.05){ c.y=.05; land=1.; } }
        sc=vec3(.10+.30*r.z,1.,.010+.022*r.w);` : `
        float t=age; vec3 a0=vec3(${TOPX.toFixed(2)}+(r.y-.5)*.3,${(TOPH + 0.15).toFixed(2)}+r.z*.3,(r.w-.5)*.3); float k=1.6,e=(1.-exp(-k*t))/k; vec3 v0=vec3(1.4*(r.y-.5),1.6+2.2*r.z,-3.4-3.6*r.w); c=a0+v0*e; c.y-=2.6*(t-e); c.x-=${V.toFixed(2)}*t; if(c.y<.06){ c.y=.06; land=1.; } sc=vec3(.12+.3*r.z,1.,.02+.03*r.w);`;
    const V2 = `attribute vec4 iR; uniform float uTau; uniform vec2 uGate; varying float vC,vU;
      void fly(inout vec3 p, inout vec3 n){ vec4 r=iR; float P=${P.toFixed(2)}, q=uTau/P+r.x, age=fract(q)*P, b=uTau-age, land=0.; r=fract(r+floor(q)*vec4(0.,.618,.414,.732)); vC=r.y; vU=p.z*2.; vec3 c=vec3(0.),sc=vec3(1.); ${body}
        if(b>uGate.x&&b<uGate.y) sc*=0.; float cu=p.x*p.x; p*=sc; p.y+=cu*.12*sc.x*8.*.4; float w=(land>.5?0.:1.)*age*(5.+9.*r.z)+r.w*6.28, tl=land>.5?.15:w*.8+r.x*6.;
        mat2 A=mat2(cos(w),-sin(w),sin(w),cos(w)), B=mat2(cos(tl),-sin(tl),sin(tl),cos(tl)); n=vec3(0.,1.,0.); p.xy=B*p.xy; n.xy=B*n.xy; p.xz=A*p.xz; n.xz=A*n.xz; if(land<.5){ p.yz=B*p.yz; n.yz=B*n.yz; } p+=c; }`;
    const vert = s => { s.uniforms.uTau = uTau; s.uniforms.uGate = uGate; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + V2); if (s.fragmentShader.includes('roughness')) s.vertexShader = s.vertexShader.replace('#include <beginnormal_vertex>', 'vec3 cP=position,objectNormal=vec3(0.,1.,0.); fly(cP,objectNormal);').replace('#include <begin_vertex>', 'vec3 transformed=cP;'); else s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', 'vec3 transformed=position,cN=vec3(0.,1.,0.); fly(transformed,cN);'); };
    const m = new THREE.MeshStandardMaterial({ roughness: 0.8, side: THREE.DoubleSide }); m.onBeforeCompile = s => { vert(s); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vC,vU;').replace('#include <color_fragment>', kind === 'leaf' ? 'vec3 c=mix(vec3(.56,.42,.23),vec3(.80,.69,.47),vC); c=mix(c,vec3(.34,.42,.14),step(.80,vC)*.8); diffuseColor.rgb=c*(1.+.25*(1.-smoothstep(.1,.25,abs(vU))));' : 'vec3 c=mix(vec3(.14,.26,.05),vec3(.32,.44,.12),vC); diffuseColor.rgb=mix(c,vec3(.6,.62,.36),1.-smoothstep(.1,.25,abs(vU)));'); }; m.customProgramCacheKey = () => 'fly' + kind;
    const dm = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, side: THREE.DoubleSide }); dm.onBeforeCompile = vert; dm.customProgramCacheKey = () => 'flyD' + kind;
    const me = new THREE.Mesh(g, m); me.customDepthMaterial = dm; me.castShadow = me.receiveShadow = true; me.frustumCulled = false; scene.add(me);
}
flying(1900, 3.1, 'leaf', 11); flying(260, 1.9, 'top', 12);

{
    const N = 460, R = rng(31), a = new Float32Array(N * 4), b = new Float32Array(N * 4), g = new THREE.BufferGeometry(); const src = [[2.6, 0.1, 0, 0.7, 0.16], [-1.9, 0.05, 0.86, 0.35, 0.2], [-1.9, 0.05, -0.86, 0.35, 0.2], [-2.6, 3.2, -0.4, 0.5, 0.6], [-5.6, 0.2, -1.6, 2.2, 0.5], [-7.2, 0.1, -4.5, 0.9, 0.3], ...[1.45, -1.05, -5.4, -6.75].flatMap(x => [-0.89, 0.89].map(z => [x, 0.0, TZ + z, 0.4, 0.13]))];
    for (let i = 0; i < N; i++) { const s = src[i >= 340 ? 6 + i % 8 : i % 10 < 3 ? 0 : i % 10 < 4 ? 1 : i % 10 < 5 ? 2 : i % 10 < 7 ? 3 : i % 10 < 9 ? 4 : 5]; a.set([s[0] + (R() - 0.5) * s[3], s[1], s[2] + (R() - 0.5) * s[3] * 1.4, R()], i * 4); b.set([R(), R(), s[1] > 1 ? 1 : 0, s[4]], i * 4); }
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 3), 3)); g.setAttribute('iA', new THREE.BufferAttribute(a, 4)); g.setAttribute('iB', new THREE.BufferAttribute(b, 4));
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { ...SOU, uTau, uGate, uH: { value: 800 }, uSunV: G.uSunV }, vertexShader: `attribute vec4 iA,iB; uniform float uTau,uH; uniform vec2 uGate; varying float vA; varying vec2 vR;
      void main(){ float P=2.2+1.8*iB.x, q=uTau/P+iA.w, u=fract(q), t=u*P, b=uTau-t; vec3 c=iA.xyz; float r=fract(iB.y+floor(q)*.618);
        if(iB.z>.5){ float e=(1.-exp(-1.4*t))/1.4; c+=vec3(-6.5*e-1.*t,.5*sin(r*6.)*e-.35*t+.6*e,-1.6*e+(r-.5)*2.4*e); } else c+=vec3(-t*(.9+.3*r),.18+iB.w*1.6*sqrt(t)*(.4+r),(r-.5)*t*.9);
        vec4 mv=modelViewMatrix*vec4(c,1.); gl_Position=projectionMatrix*mv; float sz=(.25+.75*r)*(.35+1.1*u)*1.5; gl_PointSize=min(uH*sz/max(.4,-mv.z),420.); vA=sin(u*3.1416)*(iB.z>.5?.07:.085)*smoothstep(.6,2.5,-mv.z); if(b>uGate.x&&b<uGate.y) vA=0.; vR=vec2(r,u*1.5); }`,
        fragmentShader: `varying float vA; varying vec2 vR; ` + NOISE_A + ` void main(){ vec2 p=gl_PointCoord*2.-1.; float d=1.-smoothstep(.1,1.,length(p)); if(d*vA<.002) discard; float n=fbm2(p*1.6+vR.x*37.+vR.y); float a=vA*d*smoothstep(.15,.75,n)*2.; gl_FragColor=vec4(vec3(.80,.66,.50),a); #include <colorspace_fragment>
        }` });
    m.fragmentShader = m.fragmentShader.replace('a); #include', 'a);\n#include'); const pts = new THREE.Points(g, m); pts.frustumCulled = false; pts.renderOrder = 5; scene.add(pts); G.dust = m;
}
