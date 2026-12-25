const KIND = { paint: 0, metal: 1, concrete: 2, asphalt: 3, soil: 4, bulk: 5, plant: 6, rubber: 7, liquid: 8, gloss: 9, plaster: 10, yard: 11, rust: 12, tyre: 13 };
const kindOf = new Map(); const setKind = (k, ...cs) => cs.forEach(c => kindOf.set(c, KIND[k]));
setKind('metal', C.steel, C.steelD, C.silver, 0x565d64);
setKind('concrete', C.concrete, C.concreteD, C.concreteL, C.zoneMill, C.brick);
setKind('asphalt', C.road, C.roadD);
setKind('soil', C.soil, C.soilD, C.mud, C.mudD, C.compost, C.ash);
setKind('bulk', C.sugar, C.bagasse, C.bagasseD, C.sugarD, C.rawSugar, C.stubble, 0xcdbf8e, 0xb9c08a, 0xd8cba8, 0xcfc69c, 0x9a9a52);
setKind('plant', C.leaf, C.leafD, C.green, C.greenD, C.caneStalk, C.caneStalkD);
setKind('rubber', C.dark); setKind('tyre', C.tyre);
setKind('liquid', C.water, C.waterD, C.foam, C.syrup);
setKind('gloss', C.cBlue, C.cRed, C.cYel, C.cGrn, 0x4c78a8, 0x3f6f92, 0x2f7a74, 0xb5493a, 0xe4e0d6);

const KHE = 7, RA = 35 * (KHE - 4), VAO = -RA;
const BOARD = { x0: -730 + VAO, z0: -500, w: 1720 + 2 * RA, d: 860 };
const U = { uN: { value: NOISE }, uH: { value: null }, uG: { value: null }, uHB: { value: new THREE.Vector4(BOARD.x0, BOARD.z0, BOARD.w, BOARD.d) }, uTime: { value: 0 } };
const VERT_PARS = 'varying vec3 vGrainP; varying vec3 vGrainN; varying vec3 vWP; uniform float uTime;';
const FRAG_PARS = `varying vec3 vGrainP; varying vec3 vGrainN; varying vec3 vWP; uniform sampler2D uN, uH, uG; uniform vec4 uHB; uniform float uTime;
    float sR, sM, sB;
    vec4 tri(vec3 p, vec3 w){ return texture2D(uN, p.zy) * w.x + texture2D(uN, p.xz) * w.y + texture2D(uN, p.xy) * w.z; }
    vec2 occH(vec3 p){ vec2 u = (p.xz - uHB.xy) / uHB.zw; vec2 e = min(u, 1. - u); if (min(e.x, e.y) < 0.) return vec2(1., 0.); u.y = 1. - u.y;
      vec2 q = vGrainN.xz * vec2(1., -1.) / uHB.zw, a = textureLod(uH, u + q * 2.4, 1.3).rg, b = textureLod(uH, u + q * 7., 3.2).rg;
      float o = clamp((a.r - p.y) / 5., 0., 1.) * .5 + clamp((b.r - p.y) / 13., 0., 1.) * .42; return vec2(1. - o, b.g); }
    float cloud(vec2 p){ float c = texture2D(uN, p / 2300. + uTime * vec2(.0011, .0005)).r * .65 + texture2D(uN, p / 900. + uTime * vec2(.0016, .0009)).a * .35; return 1. - .42 * smoothstep(.54, .68, c); }
    vec3 bump(vec3 n, vec3 vp, float h, float k){ vec3 sx = dFdx(vp), sy = dFdy(vp), r1 = cross(sy, n), r2 = cross(n, sx); float det = dot(sx, r1);
      return normalize(abs(det) * n - k * sign(det) * (dFdx(h) * r1 + dFdy(h) * r2)); }`;
const SURF = `{ vec3 p = vGrainP, an = pow(abs(vGrainN), vec3(4.)); an /= an.x + an.y + an.z; float up = vGrainN.y;
    vec4 n0 = tri(p / 47., an), n1 = tri(p / 7.3, an), n2 = tri(p / 1.7, an); float wall = 1. - smoothstep(.25, .6, abs(up)); sR = .6; sM = 0.; sB = 0.;
    float low = wall * (1. - smoothstep(.1, 2.8, p.y + (n1.r - .5) * 3.)) * step(-.5, p.y);
    float st = wall * smoothstep(.52, .8, texture2D(uN, vec2((p.x + p.z) * .21, p.y * .013 + n0.r * .1)).g * .7 + n0.r * .4);
  #if KIND == 0 || KIND == 9
    diffuseColor.rgb *= .86 + .28 * n0.r + .10 * (n1.g - .5);
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.20, .115, .07), low * .42 + st * .16 + smoothstep(.55, .8, n1.r) * max(up, 0.) * .16);
    float ch = smoothstep(.70, .76, n1.r * .55 + n2.r * .45 + low * .05) * (1. - .85 * max(up, 0.)) * (KIND == 9 ? .45 : 1.); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.12, .055, .028), ch * .55);
    sR = (KIND == 9 ? .34 : .58) + .22 * (n1.a - .3) + ch * .3 + low * .25; sM = KIND == 9 ? .12 : .04; sB = -.02 * ch;
  #elif KIND == 1
    diffuseColor.rgb *= .80 + .36 * n0.a + .16 * (n1.g - .5); float ru = smoothstep(.56, .74, n0.r * .45 + n1.r * .55 + low * .1 + st * .08);
    diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(.22, .085, .035), vec3(.10, .045, .025), n2.r), ru * .55); sR = .36 + .3 * n1.a + ru * .4; sM = .72 * (1. - ru); sB = .015 * ru * n2.g;
  #elif KIND == 2
    float sp = n2.b, big = n0.r * .6 + n0.a * .4; diffuseColor.rgb *= .70 + .62 * big; diffuseColor.rgb *= .90 + .20 * n1.r; diffuseColor.rgb *= mix(.80, 1.04, sp);
    float oil = smoothstep(.60, .82, n1.a * .5 + n2.a * .5) * max(up, 0.); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.055, .05, .045), oil * .20);
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.33, .19, .11), smoothstep(.5, .75, n0.r) * .30 * max(up, 0.) + low * .35 + st * .1); sR = .92 - oil * .3; sB = .05 * sp + .03 * n2.g;
  #elif KIND == 3
    diffuseColor.rgb *= .74 + .5 * n0.r; diffuseColor.rgb *= .72 + .5 * n2.g; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.30, .29, .27), (1. - n2.b) * .35);
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.31, .235, .16), smoothstep(.44, .84, n0.a * .6 + n1.r * .4) * .34); float cr = (1. - smoothstep(.0, .010, abs(n0.r * .7 + n1.r * .3 - .5))) * smoothstep(.70, .84, n0.b); diffuseColor.rgb *= 1. - cr * .20; sR = .88; sB = .035 * n2.g - .03 * cr;
  #elif KIND == 4
    diffuseColor.rgb *= .62 + .7 * n1.r; diffuseColor.rgb *= .75 + .5 * n2.r; diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.35, 1.22, 1.1), smoothstep(.5, .75, n0.r)); sR = .97; sB = .16 * n1.r + .09 * n2.g + .05 * n2.b;
  #elif KIND == 5
    diffuseColor.rgb *= .74 + .42 * n1.r; diffuseColor.rgb *= .66 + .62 * n2.g; sR = .9; sB = .10 * n2.g + .06 * n1.r;
  #elif KIND == 6
    vec4 nw = texture2D(uN, vWP.xz / 61.); diffuseColor.rgb *= .62 + .72 * nw.r; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.36, .29, .10), smoothstep(.56, .82, nw.a) * .45); diffuseColor.rgb *= .8 + .4 * n2.r; sR = .52;
  #elif KIND == 7
    diffuseColor.rgb *= .8 + .4 * n1.r; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.24, .14, .09), .10 + .25 * smoothstep(.5, .8, n1.a) + low * .2); sR = .74;
  #elif KIND == 13

    float r = length(p.xy), an2 = atan(p.y, p.x), tr = smoothstep(.55, .85, length(vGrainN.xy)), fr = 1. - smoothstep(.004, .02, fwidth(r) + fwidth(p.z)), z = abs(p.z); float ran = max(max(1. - smoothstep(.010, .018, z), 1. - smoothstep(.010, .018, abs(z - .095))), smoothstep(.42, .5, abs(fract(an2 * 7.) - .5)) * smoothstep(.12, .14, z)) * tr;
    float go = (smoothstep(.006, .0, abs(r - .63)) + smoothstep(.006, .0, abs(r - .52))) * (1. - tr); float dat = clamp(.20 + .25 * n1.a + .20 * n2.r * (1. - tr) + .6 * ran + .15 * go * fr, 0., 1.); diffuseColor.rgb = mix(diffuseColor.rgb * (.8 + .4 * n2.g), mix(vec3(.13, .072, .046), vec3(.25, .165, .11), n2.r), dat); diffuseColor.rgb *= 1. - .45 * ran; sR = .82 + .1 * dat; sB = (.012 * go - .022 * ran + .004 * n2.g) * fr;
  #elif KIND == 10
    diffuseColor.rgb *= .86 + .26 * n0.r + .08 * (n1.g - .5); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.17, .145, .11), low * .30 + st * .24 + smoothstep(.52, .8, n1.a) * .10); sR = .9; sB = .008 * n2.g;
  #elif KIND == 11

    vec2 g = p.xz, q = (g - vec2(60., 10.)) / 5.83333, f = fract(q), e2 = min(f, 1. - f) * 5.83333, e3 = abs(fract((g - vec2(60., 10.)) / 35. - .5) - .5) * 35.; float h = fract(sin(dot(floor(q), vec2(12.99, 78.23))) * 43758.5), pw = fwidth(g.x) + fwidth(g.y);
    vec4 m0 = texture2D(uN, g / 63.), m1 = texture2D(uN, vec2(g.y, -g.x) / 11.7), m2 = texture2D(uN, g / 2.6), m3 = texture2D(uN, vec2(-g.y, g.x) / .83);
    float bai = smoothstep(-34., -66., g.x) * smoothstep(-160., -96., g.y), d1 = distance(g, vec2(-80., 24.)), d2 = distance(g, vec2(-80., -48.)), ranh = exp(-d1 * d1 / 330.) + exp(-d2 * d2 / 330.);
    vec3 c = vec3(1.045) * (1. - .035 * h) * (1. - .05 * smoothstep(.5, .75, m0.r)); c *= 1. - .07 * (1. - smoothstep(.02, .10 + pw * .5, min(e2.x, e2.y))) * (1. - smoothstep(.3, 1.2, pw));
    c -= vec3(.17, .19, .24) * (1. - smoothstep(.12, .12 + max(.25, pw * .7), min(e3.x, e3.y)));
    c *= mix(vec3(1.), vec3(.60, .50, .38) * (.8 + .4 * m2.g), smoothstep(.34, .74, m0.a * .5 + m1.b * .3 + m2.r * .2) * .55 * bai);
    c *= mix(vec3(1.), vec3(.80, .68, .36) * (.6 + .8 * m3.r), smoothstep(.52, .66, m3.b * .5 + m2.a * .2 + m1.a * .3) * clamp(ranh * .95 + bai * .12, 0., .85));
    c *= 1. - .30 * smoothstep(.60, .78, m1.a * .5 + m2.a * .5) * (.10 + .60 * bai);
    beS = c; diffuseColor.rgb = vec3(.5); sR = .96; sB = 0.;
  #elif KIND == 12

    float s1 = texture2D(uN, vec2((p.x - p.z) * .19, p.y * .016)).g, s2 = texture2D(uN, vec2((p.x + p.z) * .52, p.y * .028)).b; vec3 c = mix(vec3(.052, .028, .018), diffuseColor.rgb * 1.08, smoothstep(.22, .80, n0.r * .34 + n1.r * .34 + mix(n2.r, s1, wall) * .32));
    c = mix(c, vec3(.20, .098, .048), smoothstep(.42, .86, n1.g * .5 + mix(n1.a, s2, wall) * .3 + n2.b * .2) * .5); c = mix(c, vec3(.33, .30, .265), smoothstep(.50, .84, n0.a * .5 + n1.a * .3 + n2.a * .2) * .32); c *= .82 + .36 * n2.g; c = mix(c, vec3(.09, .065, .045), low * .5);
    diffuseColor.rgb = c; sR = .84 + .12 * n2.b; sM = .10; sB = .014 * n2.g + .008 * n1.r;
  #else
    vec2 w1 = vWP.xz / 9. + uTime * vec2(.012, .02), w2 = vWP.xz / 5.3 - uTime * vec2(.017, .009); sR = .07; sB = .05 * (texture2D(uN, w1).r + texture2D(uN, w2).a);
  #endif
}`;

const SURF_UB = '{ bool rb = uRib.x > 0.;\n' + SURF.replace(/ *#elif KIND == (6|11)\n[\s\S]*?(?= *#elif| *#else)/g, '').replace('#if KIND == 0 || KIND == 9', 'if (uKind == 0 || uKind == 9) {')
    .replace(/#elif KIND == (\d+)/g, '} else if (uKind == $1) {').replace('#else', '} else {').replace('#endif', '}').replace(/\bKIND == 9 \?/g, 'uKind == 9 ?')
    .replace('smoothstep(.70, .76, n1.r * .55', 'smoothstep(rb ? .75 : .70, rb ? .82 : .76, n1.r * .55').replace('vec3(.12, .055, .028), ch * .55)', 'rb ? vec3(.22, .13, .08) : vec3(.12, .055, .028), ch * (rb ? .3 : .55))') + ' }';

const UCAM = { value: camera.matrixWorld };
function nheDinh(sh) {
    const F = THREE.ShaderChunk, r = (k, a, b) => { if (!sh[k].includes(a)) throw new Error('nheDinh: ' + a); sh[k] = sh[k].replace(a, b); }; sh.uniforms.uCam = UCAM;
    r('vertexShader', 'varying vec3 vWP;', ''); r('vertexShader', ' vWP = wp0.xyz;', ''); for (const k of ['shadowmap_pars_vertex', 'shadowmap_vertex', 'fog_pars_vertex', 'fog_vertex']) r('vertexShader', '#include <' + k + '>', '');
    r('fragmentShader', 'varying vec3 vWP;', 'uniform mat4 uCam; vec3 vWP;'); r('fragmentShader', 'void main() {', 'void main() {\nvWP = (uCam * vec4(-vViewPosition, 1.)).xyz;');
    r('fragmentShader', '#include <shadowmap_pars_fragment>', F.shadowmap_pars_fragment.replace('varying vec4 vDirectionalShadowCoord', 'uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];\n vec4 vDirectionalShadowCoord'));
    r('fragmentShader', '#include <lights_fragment_begin>', `#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
          vDirectionalShadowCoord[0] = directionalShadowMatrix[0] * vec4(vWP + inverseTransformDirection(normalize(vNormal), viewMatrix) * directionalLightShadows[0].shadowNormalBias, 1.);
        #endif
        #include <lights_fragment_begin>`);
    r('fragmentShader', '#include <fog_pars_fragment>', F.fog_pars_fragment.replace('varying float vFogDepth;', 'float vFogDepth;')); r('fragmentShader', '#include <fog_fragment>', 'vFogDepth = vViewPosition.z;\n#include <fog_fragment>');
}
const KHONG_SONG = { value: new THREE.Vector3() };
function realize(m, kind, extra, song) {
    const ub = !extra && kind !== KIND.plant && kind !== KIND.yard;
    m.onBeforeCompile = sh => {
        Object.assign(sh.uniforms, U); if (ub) { sh.uniforms.uKind = { value: kind }; sh.uniforms.uRib = song ? { value: song } : KHONG_SONG; }
        sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\n' + VERT_PARS)
            .replace('#include <begin_vertex>', '#include <begin_vertex>\nvGrainP = position; vGrainN = normal;')
            .replace('#include <project_vertex>', `vec4 wp0 = vec4(transformed, 1.);
              #ifdef USE_INSTANCING
                wp0 = instanceMatrix * wp0;
              #endif
              wp0 = modelMatrix * wp0; vWP = wp0.xyz;` + (kind === KIND.plant ? `
              float sw = smoothstep(.6, 9., wp0.y); sw *= .42 * sin(uTime * 1.25 + wp0.x * .06 + wp0.z * .045) + .16 * sin(uTime * 3.1 + wp0.x * .7 + wp0.z * .9);
              wp0.x += sw; wp0.z += sw * .4;` : '') + `
              vec4 mvPosition = viewMatrix * wp0; gl_Position = projectionMatrix * mvPosition;`);
        sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\n' + (ub ? 'uniform int uKind; uniform vec3 uRib;' : '#define KIND ' + kind) + '\n' + FRAG_PARS)
            .replace('#include <color_fragment>', '#include <color_fragment>\n' + (ub ? SURF_UB : SURF))
            .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = clamp(sR, .04, 1.);')
            .replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\nmetalnessFactor = clamp(sM, 0., 1.);')
            .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n' + (kind === KIND.plant ? 'normal = normalize(mix(normal, (viewMatrix * vec4(0., 1., 0., 0.)).xyz, .45));' : 'normal = bump(normal, -vViewPosition, sB, 1.);'))
            .replace('#include <aomap_fragment>', `{ vec2 oc = occH(vWP); float cs = cloud(vWP.xz); reflectedLight.indirectDiffuse *= oc.x; reflectedLight.indirectSpecular *= oc.x * oc.x; reflectedLight.directDiffuse *= cs * mix(1., oc.x, .3); reflectedLight.directSpecular *= cs; }`);
        if (kind === KIND.yard) {
            sh.uniforms.uBe = { value: BE }; sh.fragmentShader = sh.fragmentShader.replace('#define KIND 11', '#define KIND 11\nuniform vec3 uBe; vec3 beS;')
                .replace('#include <aomap_fragment>', '').replace('{ vec2 oc = occH(vWP);', `{ float lit = vGrainN.y > .5 ? clamp(reflectedLight.directDiffuse.g / (diffuseColor.g * RECIPROCAL_PI * directionalLights[0].color.g * ${sunZ.y.toFixed(4)}), 0., 1.) : 1.; beS *= mix(vec3(.47, .46, .47), vec3(1.), lit) * mix(.62, 1., occH(vWP).x); }\n{ vec2 oc = occH(vWP);`)
                .replace('#include <tonemapping_fragment>', '#include <tonemapping_fragment>\ngl_FragColor.rgb = uBe * max(beS, vec3(0.));');
        }
        if (ub) sh.fragmentShader = sh.fragmentShader.replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\n' + SONG_TON);
        if (extra) extra(sh); else nheDinh(sh);
    };
    m.envMapIntensity = kind === KIND.plant ? 0.55 : 0.8;
    m.customProgramCacheKey = () => ub ? 'dac' : 'k' + kind + '/' + (extra ? extra.key : '');
    return m;
}
