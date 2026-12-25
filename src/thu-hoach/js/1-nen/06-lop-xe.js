{
    const DEF = `{ vec4 wp=modelMatrix*vec4(position,1.), wc=modelMatrix*vec4(0.,0.,0.,1.); float R=uv.x, rr=uv.y, rad=length(position.xy), gc=gnd(wc.xz), d=clamp(gc+R-wc.y,0.,.12);
      float low=smoothstep(.25,1.,(wc.y-wp.y)/R), side=smoothstep(rr,rr+.45*(R-rr),rad)*(1.-.6*smoothstep(.93,1.,rad/R)); wp.xyz+=normalize(mat3(modelMatrix)*vec3(0.,0.,1.))*sign(position.z)*d*.85*low*low*side*smoothstep(0.,.08,abs(position.z));
      wp.y=max(wp.y,gnd(wp.xz)-.010); transformed=(wp.xyz-wc.xyz)*mat3(modelMatrix); }
`;
    const m = MAT.tyre, old = m.onBeforeCompile;
    m.onBeforeCompile = s => {
        old.call(m, s); Object.assign(s.uniforms, DATU);
        s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vTy;' + DAT).replace('#include <begin_vertex>', '#include <begin_vertex>\n' + 'vTy=uv; ' + DEF);
        s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vTy;').replace('#include <roughnessmap_fragment>', `{ float rd=length(vOP.xy), q=rd/vTy.x, k=clamp((rd-vTy.y)/(vTy.x-vTy.y),0.,1.), an=atan(vOP.y,vOP.x)*vTy.x;
              float top=smoothstep(.978,.992,q), gr=smoothstep(.925,.94,q)*(1.-top), n1=vn3(vOP*9.), n2=vn3(vOP*31.), n3=vn3(vOP*120.);
              float n0=vn3(vOP*3.3); vec3 rub=vec3(.040,.038,.036)*(.85+.35*n3); float mud=mix(.16+.12*n1+.10*n3+.30*k*k*smoothstep(.25,.8,n0*.6+n2*.4),.50+.30*n1+.15*(n2-.5),gr); mud=mix(mud,.12+.14*n1+.22*smoothstep(.55,.8,n2),top);
              vec3 soil=mix(vec3(.20,.115,.075),vec3(.37,.245,.165),n2*.5+n3*.5); float st=vn2(vec2(an*16.+vOP.z*30.,vOP.z*210.-an*60.))*vn2(vec2(an*7.,vOP.z*13.)); soil=mix(soil,vec3(.60,.47,.28),smoothstep(.36,.6,st)*.55*gr);
              diffuseColor.rgb=mix(rub,soil,mud); gD=mud; }
#include <roughnessmap_fragment>`);
    };
    m.customProgramCacheKey = () => 'lop';
}
