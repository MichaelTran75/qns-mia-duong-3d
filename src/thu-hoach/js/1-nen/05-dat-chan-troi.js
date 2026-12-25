const EARTH = NOISE_A + `
 float fine(vec2 g){ float a=vn2(g*9.),b=vn2(g*23.+3.),c=vn2(g*57.+9.); return a*a*.030+b*b*.016+c*.005; }`;

const THAM_LA = (() => {
    const n = 1024, c = document.createElement('canvas'), x = c.getContext('2d'), R = rng(523), T = [[196, 170, 122], [180, 150, 100], [208, 188, 146], [160, 126, 80], [150, 104, 66], [172, 160, 104]]; c.width = c.height = n; x.fillStyle = '#4a2f1e'; x.fillRect(0, 0, n, n); x.lineCap = 'round';
    for (let i = 0; i < 1500; i++) {
        const u = i / 1500, X = R() * n, Y = R() * n, a = R() * 6.283, L = 60 + R() * 190, w = 2 + R() * R() * 13, b = (R() - 0.5) * 0.45 * L, k = (0.42 + 0.58 * u) * (0.78 + 0.3 * R()), t = T[Math.floor(R() * 6)], col = (m, o = 1) => `rgba(${t.map(v => Math.min(255, v * k * m) | 0).join()},${o})`, h = L / 2, r = L * 0.6;
        const la = (o, f) => { x.beginPath(); x.moveTo(-h, o * 0.2); x.quadraticCurveTo(0, b - w * f + o, h, o * 0.1); x.quadraticCurveTo(0, b + w * f + o, -h, o * 0.2); x.closePath(); }, vach = (o, d) => { x.beginPath(); x.moveTo(-h * d, o * 0.5 + b * (1 - d) * 0.9); x.quadraticCurveTo(0, b + o, h * d, o * 0.5 + b * (1 - d) * 0.9); x.stroke(); };
        for (const dx of X < r ? [0, n] : X > n - r ? [0, -n] : [0]) for (const dy of Y < r ? [0, n] : Y > n - r ? [0, -n] : [0]) {
            const co = Math.cos(a), si = Math.sin(a); x.setTransform(1, 0, 0, 1, X + dx + 2.5, Y + dy + 3); x.rotate(a); x.fillStyle = 'rgba(22,12,6,.42)'; la(0, 1.15); x.fill(); x.setTransform(co, si, -si, co, X + dx, Y + dy); x.fillStyle = col(1); la(0, 1); x.fill();
            if (w > 4) { x.lineWidth = 0.8; x.strokeStyle = col(0.72, 0.6); vach(-w * 0.28, 0.8); vach(w * 0.3, 0.75); x.lineWidth = 1.3; x.strokeStyle = col(1.22, 0.75); vach(0, 0.95); }
            if (i % 5 === 0) { x.fillStyle = 'rgba(62,36,20,.4)'; x.beginPath(); x.ellipse((((i * 37) % 100) / 100 - 0.5) * L * 0.6, b * 0.42, 3 + w * 0.7, w * 0.35, 0, 0, 6.3); x.fill(); }
        }
    }
    const t = traCanvas(new THREE.CanvasTexture(c)); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
})();
const groundMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.97 });
groundMat.onBeforeCompile = s => {
    Object.assign(s.uniforms, DATU, { uLa: { value: THAM_LA } });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vG; varying vec2 vW;' + DAT)
        .replace('#include <beginnormal_vertex>', `vec2 w0=position.xz; float ee=.07; vec3 objectNormal=normalize(vec3(gnd(w0-vec2(ee,0.))-gnd(w0+vec2(ee,0.)),2.*ee,gnd(w0-vec2(0.,ee))-gnd(w0+vec2(0.,ee))));`)
        .replace('#include <begin_vertex>', 'vec3 transformed=position; transformed.y+=gnd(w0); vG=vec2(position.x+uS,position.z); vW=w0;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vG; varying vec2 vW;' + EARTH + 'uniform sampler2D uLa;' + DAT)
        .replace('#include <color_fragment>', `float nr=1.-smoothstep(6.,26.,length(vViewPosition)); float big=fbm2(vG*.35), md=fbm2(vG*2.6), fi=fine(vG);
          float rz=cos(6.28318*vW.y/${ROW.toFixed(2)});
          vec3 soil=mix(vec3(.150,.070,.040),vec3(.355,.180,.100),clamp(md*.9+fi*11.*nr+.08*rz,0.,1.)); soil=mix(soil,vec3(.42,.27,.17),smoothstep(.45,.75,big)*.45); float n2=1.-smoothstep(1.5,6.,length(vViewPosition)), gA=vn2(vG*170.), gB=vn2(vG*430.); if(n2>.01) soil*=1.+n2*(.55*(gA-.5)+.5*(gB-.5));
          soil*=mix(1.,.5,smoothstep(.9,2.2,vW.y));

          float tr=laneH(vW.y)*passH(vW.x-.1), wt=laneT(vW.y)*passT(vW.x-.1), lt=abs(abs(vW.y-(${TZ.toFixed(2)}))-.89);
          float gro=smoothstep(.25,.5,abs(fract(vG.x/.19)-.5)*2.), che=smoothstep(.34,.62,abs(fract(vG.x/.27+(vW.y>${TZ.toFixed(2)}?1.:-1.)*(abs(vW.y-(${TZ.toFixed(2)}))-.89)*1.7+step(.89,abs(vW.y-(${TZ.toFixed(2)})))*.5)-.5)*2.);
          soil=mix(soil,soil*(.62+.3*gro),tr*.8); soil=mix(soil,soil*(.55+.4*che),wt*.85);

          float cutA=max(1.-smoothstep(-1.05,-.62,vW.y),(1.-smoothstep(.45,.62,abs(vW.y)))*(1.-smoothstep(-5.5,-3.2,vW.x)));
          if(cutA>.01){ float cov=(.35+.65*smoothstep(.22,.55,fbm2(vG*.9+4.)+.12))*cutA; vec3 st;
            { vec2 h1=vG/2.3, h2=mat2(.788,-.616,.616,.788)*vG/3.1+.37; vec3 a=texture2D(uLa,h1).rgb, b=texture2D(uLa,h2).rgb; st=mix(a,b,smoothstep(.42,.58,vn2(vG*1.3)+.35*(dot(b,vec3(.6))-dot(a,vec3(.6))))); st=mix(soil*.9,st*1.45,smoothstep(.01,.06,dot(st,vec3(.33)))); }
            st*=.80+.34*vn2(vG*vec2(61.,143.))*nr; st=mix(st,mix(soil,st,.45)*(.60+.42*max(che*wt,gro*tr)),max(wt,tr)*.72);
            soil=mix(soil,mix(st,vec3(.44,.335,.21),smoothstep(10.,45.,length(vViewPosition))*.55),cov); }
          { vec2 q=vW; float k=0.; vec4 a=q.x-uAx,b=q.x-uAx2; a=exp(-a*a*14.); b=exp(-b*b*14.); k=max(max(max(a.x,a.y),max(a.z,a.w)),max(max(b.x,b.y),max(b.z,b.w)))*(1.-smoothstep(.2,.42,lt)); soil*=1.-.62*k; }
          diffuseColor.rgb=soil;`)
        .replace('#include <normal_fragment_maps>', `{ vec2 gN=vec2(vn2((vG+vec2(.002,0.))*170.)-gA,vn2((vG+vec2(0.,.002))*170.)-gA)*n2*.9; float e=.012; float k=nr; vec2 gd=vec2(fine(vG+vec2(e,0.))-fi,fine(vG+vec2(0.,e))-fi)/e*k*.8; if(tr>.01) gd.x+=tr*.45*sign(fract(vG.x/.19)-.5)*(1.-gro); if(wt>.01){ float dc=clamp(dFdx(che)*dFdx(vG.x)+dFdy(che)*dFdy(vG.x),-1e4,1e4)/max(1e-7,dFdx(vG.x)*dFdx(vG.x)+dFdy(vG.x)*dFdy(vG.x)); gd.x+=clamp(dc*.02,-.7,.7)*wt*nr; }
          gd+=gN; normal=normalize(normal-(viewMatrix*vec4(gd.x,0.,gd.y,0.)).xyz); }`);
};
{

    const nx = 230, nz = 210, f = (i, n, R) => { const t = i / n * 2 - 1; return Math.sign(t) * (Math.abs(t) * 13 + Math.pow(Math.abs(t), 5) * (R - 13)); };
    const p = [], ix = []; for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) p.push(f(i, nx, 420), 0, f(j, nz, 420));
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i; ix.push(a, a + nx + 1, a + 1, a + 1, a + nx + 1, a + nx + 2); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(p.map((_, i) => i % 3 === 1 ? 1 : 0), 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.setIndex(ix);
    const m = new THREE.Mesh(g, groundMat); m.receiveShadow = true; m.renderOrder = 2; m.frustumCulled = false; scene.add(m);
}

for (const [R0, H, col, sd] of [[330, 34, 0x7f9490, 3], [250, 19, 0x62786a, 9], [185, 9, 0x40563c, 21]]) {
    const n = 420, p = [], ix = [], R = rng(sd), ph = [R() * 9, R() * 9, R() * 9];
    for (let i = 0; i <= n; i++) { const a = i / n * 6.28318, h = H * (0.45 + 0.3 * Math.sin(a * 3 + ph[0]) + 0.2 * Math.sin(a * 7 + ph[1]) + 0.08 * Math.sin(a * 19 + ph[2]) + (sd === 21 ? 0.42 * R() : 0.03 * R())); p.push(Math.cos(a) * R0, -2, Math.sin(a) * R0, Math.cos(a) * R0, Math.max(1, h), Math.sin(a) * R0); if (i < n) ix.push(i * 2, i * 2 + 2, i * 2 + 1, i * 2 + 1, i * 2 + 2, i * 2 + 3); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix);
    const c = new THREE.Color(col).lerp(HAZE, sd === 3 ? 0.74 : sd === 9 ? 0.58 : 0.42); scene.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: c, fog: false, side: THREE.DoubleSide })));
}
