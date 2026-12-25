const NODE = {

    rawSugar: [164, -338.5], packSugar: [307.5, -341], city: [830 + RA, 8],
    molasses: [305, 150], ethanol: [585, 150], fuelOut: [795 + RA, 150]
};
const gx = k => 60 + 35 * k, gz = k => 10 + 35 * k, gxVao = k => gx(k) + VAO, gxRa = k => gx(k) + RA;

const YARDS = [];
const padGrid = (K, i0, i1, j0, j1, col, plain, holes) => { YARDS.push([gx(i0), gx(i1), gz(j0), gz(j1)]); return pad(K, (gx(i0) + gx(i1)) / 2, (gz(j0) + gz(j1)) / 2, gx(i1) - gx(i0), gz(j1) - gz(j0), col, plain, holes); };

const YARD = { xh: -84.2, xc: -79, zb: [24.4, -48], dir: [-1, 1], deck: 16.2, half: 2.55, flat: 8.1, trench: 14.2, yb: -2.3 };
const PITS = YARD.zb.flatMap((z, i) => { const f = YARD.dir[i], e = [z + f * YARD.flat, z + f * YARD.trench]; return [[YARD.xh - YARD.deck - 0.2, YARD.xh, z - YARD.half, z + YARD.half], [YARD.xh, -73.8, z - YARD.flat, z + YARD.flat], [YARD.xc - 3.1, YARD.xc + 3.1, Math.min(...e), Math.max(...e)]]; });

function floorPlane(w, d, cx, cz) {
    const p = [], uv = [], ix = [];
    for (const [a, b, c, e] of cutRects([cx - w / 2, cx + w / 2, cz - d / 2, cz + d / 2], PITS)) {
        const n = p.length / 3; for (const [x, z] of [[a, c], [b, c], [b, e], [a, e]]) { p.push(x - cx, cz - z, 0); uv.push((x - cx) / w + 0.5, (cz - z) / d + 0.5); } ix.push(n, n + 3, n + 1, n + 1, n + 3, n + 2);
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); return g;
}

{
    const m = new THREE.MeshStandardMaterial({ color: 0xffffff, envMapIntensity: 0.7, polygonOffset: true, polygonOffsetFactor: 3, polygonOffsetUnits: 60 });
    m.onBeforeCompile = sh => {
        Object.assign(sh.uniforms, U, { uBe: { value: BE } });
        sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\n' + VERT_PARS).replace('#include <begin_vertex>', '#include <begin_vertex>\nvGrainP = position; vGrainN = normal;').replace('#include <project_vertex>', '#include <project_vertex>\nvWP = (modelMatrix * vec4(transformed, 1.)).xyz;');
        sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\n' + FRAG_PARS + 'uniform vec3 uBe; vec3 beS; float phu;')
            .replace('#include <color_fragment>', `
              vec2 g = vWP.xz; mat2 R1 = mat2(.8, .6, -.6, .8); vec4 n0 = texture2D(uN, g / 710.), n1 = texture2D(uN, R1 * g / 113.), n2 = texture2D(uN, g / 41.) * .5 + texture2D(uN, R1 * R1 * g / 67.) * .5, n3 = texture2D(uN, R1 * g / 9.1); n2 = .5 + (n2 - .5) * 1.35; n3 = mix(n3, vec4(.5), smoothstep(.5, 1.6, fwidth(g.x)) * .75);
              vec2 gu = (g - uHB.xy) / uHB.zw, ge = min(gu, 1. - gu); vec2 mk = min(ge.x, ge.y) < 0. ? vec2(0.) : texture2D(uG, gu).rg; float ga = mk.r;
              float gr = smoothstep(.0, .92, ga + (n3.g - .5) * .9 * ga + (n2.r - .5) * .16) * smoothstep(0., .25, ga);
              gr *= smoothstep(.40, .62, n3.r * .55 + n2.a * .45 + (ga - .75) * .22);
              vec3 grass = mix(vec3(.42, .36, .20), vec3(.146, .188, .062), smoothstep(.20, .90, ga + (n1.r - .5) * .3)); grass *= .80 + .40 * n2.r; grass *= .74 + .52 * n2.g; grass *= .60 + .80 * n3.g;
              vec2 e = abs(fract((g - vec2(60., 10.)) / 35. - .5) - .5) * 35.; float gl = min(e.x, e.y), pxw = fwidth(g.x) + fwidth(g.y);
              vec2 bx = abs(g - vec2(165., -150.)) - vec2(${(885 + RA).toFixed(1)}, 450.); float outB = length(max(bx, 0.));
              float line = (1. - smoothstep(.12, .12 + max(.25, pxw * .7), gl)) * (1. - smoothstep(0., 900., outB)); beS = vec3(1.) - vec3(.17, .19, .24) * line;
              vec2 oc0 = occH(vec3(g.x, 0., g.y)); sR = .96; sM = 0.;
              float dat = smoothstep(.34, .60, mk.g + (n2.r - .5) * .42 + (n3.g - .5) * .26) * step(.02, mk.g), vet = texture2D(uN, vec2(g.x / 5.3, g.y / 97.)).g;
              vec3 nen = vec3(.470, .358, .245) * (.70 + .56 * n2.r) * (.84 + .32 * n3.g) * (.76 + .46 * vet); nen = mix(nen, vec3(.25, .185, .12), smoothstep(.56, .78, n1.a * .5 + n2.b * .5) * .5);
              phu = max(gr * .65, dat * .94); sB = (.10 * n2.r + .09 * n3.g + .05 * n3.b) * max(gr, dat * .8); diffuseColor.rgb = max(mix(grass, nen, dat), vec3(.02));`)
            .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = sR;')
            .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal = bump(normal, -vViewPosition, sB, 1.6);')
            .replace('#include <aomap_fragment>', `{ float lit = clamp(reflectedLight.directDiffuse.g / (diffuseColor.g * RECIPROCAL_PI * directionalLights[0].color.g * ${sunZ.y.toFixed(4)}), 0., 1.); beS *= mix(vec3(.47, .46, .47), vec3(1.), lit) * mix(mix(.62, 1., oc0.x), 1., smoothstep(0., .3, ga)); }
              float cs = cloud(vWP.xz); reflectedLight.indirectDiffuse *= mix(1., oc0.x, .5); reflectedLight.directDiffuse *= mix(1., cs, .5); reflectedLight.directSpecular *= cs;`)
            .replace('#include <tonemapping_fragment>', '#include <tonemapping_fragment>\ngl_FragColor.rgb = mix(uBe * beS, gl_FragColor.rgb, phu);');
    };
    const o = new THREE.Mesh(floorPlane(16000, 16000, 0, 0), m); o.rotation.x = -Math.PI / 2; o.receiveShadow = true; o.userData.live = true; scene.add(o);
}

const gStage = [0, 1, 2, 3, 4, 5, 6].map(() => new THREE.Group());
gStage.forEach(g => scene.add(g));
const gLink = new THREE.Group(); scene.add(gLink);
const movers = [];

const roadW = 10, arcR = 17.5, roadXv = -129, roadZh = gz(1.5), roadZe = gz(-11);
const arcXc = roadXv - arcR, arcZc = roadZh - arcR;

const CONG = { z0: -92.5, z1: -61.5, zi: -85, zj: -77, x: -94, tuong: -115.9 };
