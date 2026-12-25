const THC = 0.90;
const LEAN = new THREE.Vector2(Math.sin(THC), Math.cos(THC));
const PATH = (() => {
    const C = new THREE.Vector3(CUT, 0.13, 0), f = d => new THREE.Vector3(C.x + LEAN.x * d, C.y + LEAN.y * d, 0);
    const crv = new THREE.CatmullRomCurve3([f(3.4), f(2.4), f(1.5), f(0.8), f(0.35), new THREE.Vector3(2.52, 0.2, 0), new THREE.Vector3(2.2, 0.3, 0), new THREE.Vector3(1.5, 0.56, 0), new THREE.Vector3(0.4, 0.97, 0), new THREE.Vector3(-0.6, 1.33, 0), new THREE.Vector3(-1.42, 1.6, 0)], false, 'centripetal');
    crv.arcLengthDivisions = 1200; const L = crv.getLength(), n = 256, pts = crv.getSpacedPoints(n - 1);
    let i0 = 0, best = 9; pts.forEach((p, i) => { const d = Math.hypot(p.x - CUT, p.y - 0.16); if (d < best) { best = d; i0 = i; } });
    const dq = L / (n - 1), q0 = -i0 * dq, arr = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)], t = a.clone().sub(b).normalize(); arr.set([pts[i].x, pts[i].y, t.x, t.y], i * 4); }
    const tex = new THREE.DataTexture(arr, n, 1, THREE.RGBAFormat, THREE.FloatType); tex.needsUpdate = true;
    const at = q => { const f = clamp((q - q0) / dq, 0, n - 1.001), i = Math.floor(f), t = f - i, k = j => lerp(arr[i * 4 + j], arr[i * 4 + 4 + j], t); return { x: k(0), y: k(1), tx: k(2), ty: k(3) }; };
    return { tex, q0, dq, QC: q0 + L - 0.02, at };
})();

const CANE_V = `
 attribute vec4 aK; attribute vec4 iA; attribute vec4 iB;
 uniform float uS,uT,uL,uX0,uRow0; uniform highp sampler2D uPath;
 varying vec4 vK; varying vec4 vI;
 vec4 pathAt(float q){ float f=clamp((q-(${PATH.q0.toFixed(5)}))/${PATH.dq.toFixed(6)},0.,254.99); int i=int(f); return mix(texelFetch(uPath,ivec2(i,0),0),texelFetch(uPath,ivec2(i+1,0),0),f-float(i)); }
 void caneXf(inout vec3 pos, inout vec3 nor){
   float c=cos(iA.z), s=sin(iA.z); vec3 o=vec3(c*pos.x+s*pos.z,pos.y,-s*pos.x+c*pos.z); nor=vec3(c*nor.x+s*nor.z,nor.y,-s*nor.x+c*nor.z);
   float leaf=aK.y, h=aK.x*iA.w, xr=mod(iA.x-uS-uX0,uL)+uX0; vK=aK; vI=vec4(iB.z,iB.w,h,xr);
   float gx=xr+uS, g=sin(uT*1.15+gx*.32+iA.y*.45)+.45*sin(uT*2.7+gx*.8+iB.z*6.28);
   vec2 ln=iB.xy+vec2(.016,.026)*g; float yy=iA.y;
   if(leaf>.5) o.y+=length(o.xz)*.05*sin(uT*4.1+iB.z*40.+aK.x*9.)*(.5+.5*g);
   vec3 C,T;
   if(uRow0>.5){
     if(xr<${TOPX.toFixed(2)}){ if(leaf>.5){ if(h>${(TOPH - 0.12).toFixed(2)}) o*=0.; else o.y=min(o.y,${(TOPH + 0.05).toFixed(2)}-h);} else h=min(h,${TOPH.toFixed(2)}+.06*(iB.z-.5)); }
     float t=clamp((5.15-xr)/${(5.15 - CUT).toFixed(3)},0.,1.); float th=${THC.toFixed(3)}*pow(t,1.35), k=1.-smoothstep(0.,.35,t); float gz=mix(1.,.72,smoothstep(0.,.8,t));
     if(xr>${CUT.toFixed(2)}){
       float bend=th*mix(1.,smoothstep(0.,.9,h),.55*(1.-t)); vec2 d=vec2(sin(bend),cos(bend));
       C=vec3(xr+ln.x*k*h*h*.5+d.x*h,.07+d.y*h,yy*gz+ln.y*k*h*h*.5); T=normalize(vec3(ln.x*k*h+d.x,d.y,ln.y*k*h));
       if(leaf>.5) o*=mix(1.,.72,t);
     } else {
       float dd=(${CUT.toFixed(2)}-xr), q=dd*${KF.toFixed(2)}-h, bl=smoothstep(0.,.22,dd);
       if(q>${PATH.QC.toFixed(3)}){ q=${PATH.QC.toFixed(3)}; o*=0.; }
       vec4 P=pathAt(q); vec3 A=vec3(xr+${LEAN.x.toFixed(4)}*h,.07+${LEAN.y.toFixed(4)}*h,0.);
       C=vec3(mix(A.xy,P.xy+vec2(0.,(iB.w-.5)*.16*smoothstep(-.4,.4,q)),bl),yy*gz); T=vec3(normalize(mix(vec2(${LEAN.x.toFixed(4)},${LEAN.y.toFixed(4)}),P.zw,bl)),0.);
       float inn=smoothstep(-.9,.25,q); if(leaf>.5) o*=vec3(mix(.72,.22,inn),mix(.72,.5,inn),mix(.72,.42,inn));
     }
   } else { C=vec3(xr+ln.x*h*h*.5,.07+h,yy+ln.y*h*h*.5); T=normalize(vec3(ln.x*h,1.,ln.y*h)); }
   vec3 F=normalize(cross(T,vec3(0.,0.,1.))), Z=cross(F,T);
   pos=C+F*o.x+T*o.y+Z*o.z; nor=F*nor.x+T*nor.y+Z*nor.z;
 }`;
const CANE_F = `
 varying vec4 vK; varying vec4 vI; uniform vec3 uSunV; ` + NOISE_A;
function caneMaterial(row0, L, X0) {
    const U = { ...SOU, uS: G.uS, uT: G.uT, uSunV: G.uSunV, uL: { value: L }, uX0: { value: X0 }, uRow0: { value: row0 ? 1 : 0 }, uPath: { value: PATH.tex } };
    const vert = s => {
        Object.assign(s.uniforms, U); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + CANE_V);
        if (s.vertexShader.includes('#include <beginnormal_vertex>') && s.fragmentShader.includes('roughness')) s.vertexShader = s.vertexShader.replace('#include <beginnormal_vertex>', 'vec3 cP=position,objectNormal=normal; caneXf(cP,objectNormal);').replace('#include <begin_vertex>', 'vec3 transformed=cP;');
        else s.vertexShader = s.vertexShader.replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>').replace('#include <begin_vertex>', 'vec3 transformed=position,cN=normal; caneXf(transformed,cN);');
    };
    const m = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.62, side: THREE.DoubleSide });
    m.onBeforeCompile = s => {
        vert(s);
        s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + CANE_F)
            .replace('#include <color_fragment>', `float lf=vK.y, dry=vK.z; vec3 col;
              if(lf>.5){ float u=abs(vK.w-.5)*2.; float v=vn2(vec2(vK.w*46.,vK.x*2.+vI.x*31.)), b=vn2(vec2(vK.w*5.+vI.x*17.,vI.z*4.+vI.y*9.));
                vec3 gr=mix(vec3(.085,.185,.030),vec3(.215,.335,.070),b*.75+vI.x*.35); gr=mix(gr,gr*.72,v*.5); gr=mix(gr,vec3(.55,.62,.36),(1.-smoothstep(.05,.13,u))*.75); gr=mix(gr,vec3(.42,.36,.13),smoothstep(.80,1.,u)*.35*b);
                vec3 br=mix(vec3(.44,.31,.16),vec3(.66,.53,.33),b)*(.75+.4*v); col=mix(gr,br,dry); }
              else { float n=vK.x/.132, f=fract(n), id=floor(n); float r=h21(vec2(id,vI.x*91.)); float a=vn2(vec2(vK.w*18.,vK.x*5.+vI.x*20.)), st=vn2(vec2(vK.w*80.,vK.x*2.));
                vec3 g1=mix(vec3(.38,.40,.11),vec3(.50,.42,.15),r), g2=vec3(.27,.115,.095); col=mix(g1,g2,smoothstep(.35,.85,vI.y*.8+a*.4)*.75); col*=.8+.3*st;
                col=mix(col,vec3(.70,.69,.60),(smoothstep(.70,.80,f)-smoothstep(.93,.96,f))*.60);
                col=mix(col,vec3(.20,.135,.07),smoothstep(.955,.975,f)+(1.-smoothstep(.02,.05,f)));
                col=mix(col,vec3(.62,.52,.22),smoothstep(.05,.07,f)-smoothstep(.12,.15,f));
                col=mix(col,vec3(.17,.09,.055),(1.-smoothstep(.0,.35,vK.x))*.55); }
              col*=mix(.42,1.,smoothstep(.0,1.7,vI.z+(lf>.5?.25:0.)));
              diffuseColor.rgb=col;`)
            .replace('#include <opaque_fragment>', `if(vK.y>.5){ vec3 L=normalize(uSunV); float b=max(dot(-normal,L),0.); outgoingLight+=diffuseColor.rgb*vec3(1.25,1.12,.55)*b*1.15*(1.-vK.z*.5)*smoothstep(.6,2.4,vI.z); }
              #include <opaque_fragment>`);
    };
    m.customProgramCacheKey = () => 'cane';
    const dm = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, side: THREE.DoubleSide }); dm.onBeforeCompile = vert; dm.customProgramCacheKey = () => 'caneD';
    return [m, dm];
}

class Cane {
    constructor() { this.ghi = []; this.p = []; this.n = []; this.k = []; this.i = []; }
    stalk(ox, oz, H, r, seg, perNode, node = 0.132) {
        this.ghi.push(['stalk', ox, oz, H, r, seg, perNode]);
        const rings = []; if (perNode > 1) for (let y = 0; y < H; y += node) rings.push([y + 0.004, 1.02], [y + node * 0.12, 0.92], [y + node * 0.93, 0.92]); else for (let i = 0; i <= perNode * 0 + 4; i++) rings.push([H * i / 4, 0.95]);
        const b = this.p.length / 3;
        for (const [y, k] of rings) for (let s = 0; s <= seg; s++) { const a = s / seg * 6.28318; this.p.push(ox + Math.cos(a) * r * k, 0, oz + Math.sin(a) * r * k); this.n.push(Math.cos(a), 0, Math.sin(a)); this.k.push(y, 0, 0, s / seg); }
        for (let j = 0; j < rings.length - 1; j++) for (let s = 0; s < seg; s++) { const a = b + j * (seg + 1) + s; this.i.push(a, a + seg + 1, a + 1, a + 1, a + seg + 1, a + seg + 2); }
        return this;
    }
    leaf(ox, oz, h, yaw, len, w, e0, droop, dry, segs, twist = 0, phang = false) {
        this.ghi.push(['leaf', ox, oz, h, yaw, len, w, e0, droop, dry, segs, twist]); const U = phang ? [-1, 1] : [-1, 0, 1], nu = U.length;
        const b = this.p.length / 3, c = Math.cos(yaw), s = Math.sin(yaw); let r = 0.012, y = 0;
        for (let i = 0; i <= segs; i++) {
            const t = i / segs, e = e0 - droop * Math.pow(t, 1.25), ww = w * Math.min(1, 0.35 + t * 5) * Math.pow(1 - Math.pow(t, 2.2), 0.8) * 0.5, tw = twist * t;
            for (const u of U) {
                const lx = u * ww * Math.cos(tw), ly = (u === 0 ? -0.22 : 0.05) * ww + u * ww * Math.sin(tw), px = r - Math.sin(e) * ly, py = y + Math.cos(e) * ly;
                this.p.push(ox + c * px - s * lx, py, oz + s * px + c * lx);
                const nx = -Math.sin(e), ny = Math.cos(e), k = -u * 0.45; this.n.push(c * nx - s * k, ny, s * nx + c * k); this.k.push(h, 1, dry, 0.5 + u * 0.5);
            }
            r += Math.cos(e) * len / segs; y += Math.sin(e) * len / segs;
        }
        for (let i = 0; i < segs; i++) for (let u = 0; u < nu - 1; u++) { const a = b + i * nu + u; this.i.push(a, a + 1, a + nu, a + 1, a + nu + 1, a + nu); }
        return this;
    }
    xa(seg, segs) {
        if (this.X) return this.X; const c = this.X = new Cane(); for (const [k, ...a] of this.ghi) if (k === 'stalk') { a[4] = Math.min(a[4], seg); a[5] = 1; c.stalk(...a); } else { a[9] = Math.min(a[9], segs); c.leaf(...a, true); } return c;
    }
    geo(inst) {
        const A = this.A || (this.A = { position: new THREE.Float32BufferAttribute(this.p, 3), normal: new THREE.Float32BufferAttribute(this.n, 3), aK: new THREE.Float32BufferAttribute(this.k, 4), i: new THREE.BufferAttribute(new Uint16Array(this.i), 1) }), g = new THREE.InstancedBufferGeometry(); for (const k of ['position', 'normal', 'aK']) g.setAttribute(k, A[k]); g.setIndex(A.i);
        g.setAttribute('iA', new THREE.InstancedBufferAttribute(new Float32Array(inst.flatMap(a => a.slice(0, 4))), 4)); g.setAttribute('iB', new THREE.InstancedBufferAttribute(new Float32Array(inst.flatMap(a => a.slice(4, 8))), 4)); g.instanceCount = inst.length; return g;
    }
}
function crown(C, R, ox, oz, H, near) {
    const sg = near ? 7 : 3, nG = near ? 9 : 4; let a = R() * 6.28;
    for (let i = 0; i < nG; i++) { const t = i / (nG - 1); a += Math.PI + (R() - 0.5) * 0.9; C.leaf(ox, oz, H - 0.42 + t * 0.46, a, 1.0 + R() * 0.5 - t * 0.25, 0.046 + R() * 0.016 + (near ? 0 : 0.03), 0.95 + t * 0.5, 1.5 + R() * 0.8 - t * 0.7, R() < 0.12 ? 0.5 : 0, sg, (R() - 0.5) * 1.4); }
    for (let i = 0; i < (near ? 6 : 1); i++) { a += 2.4; C.leaf(ox, oz, 0.55 + R() * (H - 1.1), a, 0.6 + R() * 0.45, 0.032 + (near ? 0 : 0.03), 0.5 + R() * 0.4, 2.3 + R() * 0.7, 1, sg, (R() - 0.5) * 2.4); }
}
const CANE_H = 2.45;

function addCane(geoms, insts, mat, L, X0, cast = true, W = 8, xa = null) { geoms.forEach((c, v) => chiaO(insts.filter((_, i) => i % geoms.length === v).map(a => [...a, a[1]]), L, l => { const g = c.geo(l), m = new THREE.Mesh(g, mat[0]); if (xa) { const x = c.xa(xa[0], xa[1]).geo([]); x.setAttribute('iA', g.attributes.iA); x.setAttribute('iB', g.attributes.iB); x.instanceCount = l.length; m.userData.xa = [x, xa[2]]; } m.customDepthMaterial = mat[1]; m.castShadow = cast; m.receiveShadow = true; scene.add(m); return m; }, X0, L < 30 ? 4 : 1.6, W, 12)); }
{
    const R = rng(41), near = [0, 1, 2, 3].map(() => { const c = new Cane(); c.stalk(0, 0, CANE_H, 0.0165, 6, 4); crown(c, R, 0, 0, CANE_H, true); return c; });
    const rowOf = (z, X0, L) => { const o = []; for (let x = 0; x < L - 0.05; x += 0.40) { const n = 5 + (R() * 2 | 0); for (let i = 0; i < n; i++) { const a = R() * 6.28, d = 0.04 + R() * 0.11; o.push([x + Math.cos(a) * d * 1.3, z + Math.sin(a) * d, R() * 6.28, 0.9 + R() * 0.2, Math.cos(a) * 0.07 + (R() - 0.5) * 0.06, Math.sin(a) * 0.09 + (R() - 0.5) * 0.06, R(), R()]); } } return o; };
    const L0 = 28.8; addCane(near, rowOf(0, -2, L0), caneMaterial(true, L0, -1.9), L0, -1.9, true, 7.2, [5, 4, 7]);
    const L1 = 36; addCane(near, rowOf(ROW, -14, L1), caneMaterial(false, L1, -13), L1, -13, true, 7.2, [5, 4, 7]);

    const far = [0, 1, 2].map(() => { const c = new Cane(); for (let i = 0; i < 6; i++) { const a = i * 1.05 + R(), d = 0.05 + R() * 0.12, x = Math.cos(a) * d * 1.4, z = Math.sin(a) * d; c.stalk(x, z, CANE_H * (0.9 + R() * 0.15), 0.017, 5, 1); crown(c, R, x, z, CANE_H * (0.92 + R() * 0.12), false); } return c; });
    const thin = [0, 1].map(() => { const c = new Cane(); for (let i = 0; i < 4; i++) { const a = i * 1.57 + R(), x = Math.cos(a) * 0.17, z = Math.sin(a) * 0.13; c.stalk(x, z, CANE_H * 0.95, 0.02, 3, 1); for (let k = 0; k < 4; k++) c.leaf(x, z, CANE_H - 0.5 + k * 0.17, a + k * 2.6, 1.15 + R() * 0.4, 0.095, 0.95 + k * 0.17, 1.6 + R() * 0.6 - k * 0.2, 0, 3, R() - 0.5); c.leaf(x, z, 0.8 + R(), a, 0.7, 0.07, 0.6, 2.4, 1, 2, 1); } return c; });
    const L2 = 96, b = [], b2 = []; for (let r = 2; r < 17; r++) for (let x = 0; x < L2 - 0.1; x += r < 6 ? 0.44 : 0.64) (r < 5 ? b : b2).push([x + (R() - 0.5) * 0.14, r * ROW + (R() - 0.5) * 0.12, R() * 6.28, 0.88 + R() * 0.22, (R() - 0.5) * 0.09, (R() - 0.5) * 0.09, R(), R()]);
    addCane(far, b, caneMaterial(false, L2, -42), L2, -42, true, 12, [3, 3, 16]); addCane(thin, b2, caneMaterial(false, L2, -42), L2, -42, false, 12, [3, 2, 14]);

    const f0 = []; for (const z of [0, ROW]) for (let x = 0; x < 30; x += 0.44) f0.push([x, z + (R() - 0.5) * 0.12, R() * 6.28, 0.9 + R() * 0.2, 0, 0, R(), R()]);
    addCane(far, f0, caneMaterial(false, 30, 24), 30, 24, true, 10, [3, 3, 16]);
}

{
    const c = new Cane(), R = rng(8), l = []; for (let i = 0; i < 12; i++) { const x = (R() - 0.5) * 2.4, z = (R() - 0.5) * 2.4; for (let k = 0; k < 4; k++) c.leaf(x, z, CANE_H - 0.6 + k * 0.2, R() * 6.28, 1.2 + R() * 0.4, 0.16, 0.95 + k * 0.17, 1.6 + R() * 0.5 - k * 0.2, 0, 2, R() - 0.5, true); }
    for (let r = 0; r < 20; r++) for (let x = 0; x < 150; x += 2.4) l.push([x + R(), 26 + r * 2.4 + R(), R() * 6.28, 0.9 + R() * 0.25, 0, 0, R(), R()]);
    for (let r = 0; r < 7; r++) for (let x = 0; x < 150; x += 2.4) l.push([x + R(), -62 - r * 2.4 - R(), R() * 6.28, 0.9 + R() * 0.25, 0, 0, R(), R()]);
    const [m] = caneMaterial(false, 150, -75); chiaO(l.map(a => [...a, a[1]]), 150, l => { const me = new THREE.Mesh(c.geo(l), m); scene.add(me); return me; }, -75, 4, 25, 40);
}
