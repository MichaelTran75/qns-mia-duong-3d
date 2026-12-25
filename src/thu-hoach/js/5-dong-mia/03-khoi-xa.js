function khoiXa(N, d, seed) {
    const R = rng(seed), a = new Float32Array(N * 4).map(() => R()), g = new THREE.BufferGeometry(); for (let i = 0; i < N; i++) a[i * 4] = i / N; g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 3), 3)); g.setAttribute('iR', new THREE.BufferAttribute(a, 4));
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { ...SOU, uTau, uH: { value: 800 }, uE: { value: new THREE.Vector3() }, uD: { value: d }, uV: { value: 0 }, uK: { value: 0.4 }, uSunV: G.uSunV }, vertexShader: `attribute vec4 iR; uniform float uTau,uH,uV,uK; uniform vec3 uE,uD; varying vec4 vS;
      void main(){ const float P=2.6; float q=uTau/P+iR.x, u=fract(q), t=u*P, b=uTau-t; vec3 r=fract(iR.yzw+floor(q)*vec3(.618,.414,.732));
        float nap=.5+.3*sin(b*9.7)*sin(b*3.1)+.2*sin(b*23.), k=4.2, e=(1.-exp(-k*t))/k, w=t-e*.6;
        vec3 c=uE+uD*(3.4+1.*r.x+1.6*uK)*e; c.x-=(${V.toFixed(2)}+uV+.55)*w; c.z-=.34*w; c.y+=.62*w-.05*w*w;
        float s=.05+.10*t; c+=s*2.*vec3(sin(b*5.+t*2.6+r.x*2.),sin(b*4.+t*3.1+r.y*2.)*.7,cos(b*6.+t*2.3+r.z*2.))+(r-.5)*s*1.6;
        vec4 mv=modelViewMatrix*vec4(c,1.); gl_Position=projectionMatrix*mv; float sz=.17+.64*pow(t,.8)*(.75+.5*r.y);
        gl_PointSize=min(uH*sz/max(.3,-mv.z),520.); float den=(.15+.55*uK)*(.35+.9*nap)*exp(-1.5*t)*(1.-u)*(1.+.9*exp(-7.*t)); vS=vec4(clamp(den,0.,.8)*smoothstep(.4,1.4,-mv.z),r.x,t,uK); }`,
      fragmentShader: 'varying vec4 vS; uniform vec3 uSunV; ' + NOISE_A + ` void main(){ vec2 p=gl_PointCoord*2.-1.; p.y=-p.y; float r2=dot(p,p); if(r2>1.) discard; vec2 q=p*1.5+vec2(vS.y*41.,vS.y*17.+vS.z*.5); float n=fbm2(q), n2=fbm2(q*2.3+n*2.);
        float a=vS.x*pow(1.-r2,1.3)*smoothstep(.05,.75,n*.65+n2*.45); if(a<.003) discard; vec3 nn=normalize(vec3(p+(vec2(n,n2)-.45)*1.4,sqrt(1.-r2)+.15)); float l=.5+.5*dot(nn,uSunV);
        vec3 c=mix(vec3(.085,.08,.076),vec3(.42,.42,.43),smoothstep(0.,1.1,vS.z)*(1.-.35*vS.w))*(.55+.95*l*l); gl_FragColor=vec4(c,a);
        #include <colorspace_fragment>
      }` });
    const o = new THREE.Points(g, m); o.frustumCulled = false; o.renderOrder = 6; scene.add(o); return o;
}
const DX = new THREE.Vector3(-0.80, 0.60, 0).normalize(), KHOI = [khoiXa(190, DX, 61), khoiXa(150, DX, 62), khoiXa(150, DX, 63)];
const phaKhoi = () => {
    KHOI[0].material.uniforms.uE.value.set(-0.13, 1.01, 0).applyMatrix4(PIPE.matrixWorld); KHOI[0].material.uniforms.uK.value = 0.30 + 0.42 * spd * (tau > gate[0] && tau < gate[1] ? 0.4 : 1);
    trains.forEach((t, i) => { const u = KHOI[i + 1].material.uniforms; KHOI[i + 1].visible = Math.abs(t.off) < 40; u.uE.value.set(-0.09, 1.39, 0).applyMatrix4(t.X.matrixWorld); u.uV.value = clamp(t.v, -1, 5); u.uK.value = clamp(0.22 + 0.10 * spd + 0.75 * t.ga); });
};

{
    const N = 260, R = rng(83), g = new THREE.InstancedBufferGeometry(), a = new Float32Array(N * 4).map(() => R()); g.setAttribute('position', new THREE.Float32BufferAttribute(airLeaf.p, 3)); g.setIndex(airLeaf.ix); g.setAttribute('iR', new THREE.InstancedBufferAttribute(a, 4)); g.instanceCount = N;
    const vz = { value: new THREE.Vector3() }, m = new THREE.MeshStandardMaterial({ roughness: 0.9, side: THREE.DoubleSide }); m.onBeforeCompile = s => { Object.assign(s.uniforms, DATU, { uTau, uTv: vz }); s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
      attribute vec4 iR; uniform float uTau; uniform vec3 uTv; varying float vC;${DAT}
      void hat(inout vec3 p, inout vec3 n){ const float P=1.5; float q=uTau/P+iR.x, t=fract(q)*P; vec4 r=fract(iR+floor(q)*vec4(0.,.618,.414,.732)); vC=r.y; float ax=r.z*8.; vec4 A=ax<4.?uAx:uAx2; ax=mod(ax,4.); float x0=ax<1.?A.x:ax<2.?A.y:ax<3.?A.z:A.w, R=ax<1.?.60:ax<2.?.86:.58, v=r.z*8.<4.?uTv.x:uTv.y;
        float z=${TZ.toFixed(2)}+(fract(r.y*7.)<.5?-1.:1.)*${LANE.z}+(r.w-.5)*.46, f0=.25+.95*r.w*r.y+.2*r.y, tl=f0*R/max(.05,v), t0=min(t,tl), f=t0*v/R, dt2=max(0.,t-tl);
        vec3 c=vec3(x0-R*sin(f)-(v*cos(f0))*dt2*step(tl,t),0.,z); float y=R*(1.-cos(f))+v*sin(f0)*dt2-4.9*dt2*dt2; float gy=gnd(c.xz)+.008; bool nam=y<.004&&dt2>0.; c.y=gy+max(y,0.);
        float sc=(v<.12?0.:1.)*(1.-smoothstep(1.2,1.5,t))*smoothstep(0.,.08,t); vec3 s=vec3(.03+.10*r.w,1.,.006+.012*r.y)*sc; float wx=dt2*(6.+14.*r.x)+f, wy=r.x*6.28+dt2*5.; if(nam) wx=.1; p*=s; mat2 M=mat2(cos(wx),-sin(wx),sin(wx),cos(wx)), Y=mat2(cos(wy),-sin(wy),sin(wy),cos(wy)); n=vec3(0.,1.,0.); p.xy=M*p.xy; n.xy=M*n.xy; p.xz=Y*p.xz; n.xz=Y*n.xz; p+=c; }`)
      .replace('#include <beginnormal_vertex>', 'vec3 cP=position,objectNormal=vec3(0.,1.,0.); hat(cP,objectNormal);').replace('#include <begin_vertex>', 'vec3 transformed=cP;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vC;').replace('#include <color_fragment>', 'diffuseColor.rgb=mix(vec3(.24,.13,.07),mix(vec3(.50,.38,.21),vec3(.76,.65,.44),vC),step(.28,vC));'); };
    m.customProgramCacheKey = () => 'hat'; const o = new THREE.Mesh(g, m); o.frustumCulled = false; o.receiveShadow = true; scene.add(o); G.hat = vz.value;
}
