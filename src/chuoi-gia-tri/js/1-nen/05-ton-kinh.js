const SONG_TON = `
            if (uRib.x > 0.) { bool sideX = abs(vGrainN.x) > abs(vGrainN.z) + .02; float ac = sideX ? vGrainP.z : vGrainP.x, u = ac / uRib.x, f = fract(u), wu = fwidth(u), k = 1. - smoothstep(.2, .48, wu);
              float a = smoothstep(.16, .22, f) * (1. - smoothstep(.3, .36, f)), dn = smoothstep(.64, .7, f) * (1. - smoothstep(.78, .84, f));
              vec3 T = (viewMatrix * vec4(sideX ? vec3(0., 0., 1.) : vec3(1., 0., 0.), 0.)).xyz;
              if (abs(vGrainN.y) < .9995) { normal = normalize(normal + T * (dn - a) * .75 * k); diffuseColor.rgb *= 1. - k * .16 * max(a, dn);
                float mai = step(.05, abs(vGrainN.y)), run = mai > .5 ? (sideX ? vGrainP.x * sign(vGrainN.x) : vGrainP.z * sign(vGrainN.z)) : -vGrainP.y;
                float s1 = texture2D(uN, vec2(ac * .15, run * .011)).g, s2 = texture2D(uN, vec2(ac * .52, run * .026)).b, big = texture2D(uN, vec2(ac, run) / 57. + .31).r;
                float ru = smoothstep(.50, .78, s1 * .6 + texture2D(uN, vGrainP.xz / 31.).a * .45); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.19, .075, .035), ru * uRib.y);
                float sheet = fract(sin(dot(floor(vec2(u / 6., run / 6.)), vec2(12.99, 78.2))) * 43758.5); diffuseColor.rgb *= .88 + .20 * sheet;
                float mu = smoothstep(.36, .72, s1 * .40 + s2 * .24 + big * .40) * uRib.z * (mai > .5 ? .86 : .42); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.105, .096, .084), mu); roughnessFactor = min(1., roughnessFactor + .3 * mu);
                float lp = fract(run / 6.), wl = fwidth(run / 6.), gan = 1. - smoothstep(.02, .10, wl); diffuseColor.rgb *= 1. - .34 * gan * (1. - smoothstep(.004, .009 + wl, lp));
                diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.24, .105, .05), gan * (1. - smoothstep(.0, .26, lp)) * smoothstep(.52, .74, s2) * (.10 + .55 * uRib.y));
                float px = wu * uRib.x; if (px < .05) { vec2 v = vec2(fract(u + .25) - .5, 0.) * uRib.x; v.y = (fract(run / 1.2) - .5) * 1.2; float d = length(v), vit = 1. - smoothstep(.022, .034 + px, d); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.20, .19, .18), vit * .8 * (1. - px * 20.)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.20, .09, .045), (1. - smoothstep(.02, .10, abs(v.x))) * smoothstep(.0, .05, v.y) * (1. - smoothstep(.05, .42, v.y)) * smoothstep(.45, .7, s2) * .5 * (1. - px * 20.)); }
              } }`;
const ribs = {}, rib = (c, gap, rust = 0.5, soot = 0.3) => {
    const k = c + '|' + gap + '|' + rust + '|' + soot; if (ribs[k]) return ribs[k];
    const m = realize(new THREE.MeshStandardMaterial({ color: c, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 }), KIND.gloss, null, new THREE.Vector3(gap, rust, soot)); m.userData.fam = 'rib' + gap + '|' + rust + '|' + soot; return ribs[k] = m;
};

function addGlass(m) {
    m.roughness = 0.06; m.metalness = 0; m.envMapIntensity = 1.35;
    m.onBeforeCompile = sh => {
        sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vGrainP; varying vec3 vGrainN;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvGrainP = position; vGrainN = normal;');
        sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vGrainP; varying vec3 vGrainN;')
            .replace('#include <color_fragment>', `#include <color_fragment>
              { vec3 p = vGrainP; float a = abs(vGrainN.x) > .6 ? p.z : p.x, b = abs(vGrainN.y) > .6 ? p.z : p.y, c = fract(sin(dot(floor(vec2(a, b) / 1.7), vec2(12.99, 78.2))) * 43758.5);
                diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.36, .34, .30), step(.8, c) * .55) * (.6 + .8 * c); }`)
            .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n{ vec2 q = floor(vGrainP.xy / 1.7 + vGrainP.zz * .31); normal = normalize(normal + (fract(sin(vec3(dot(q, vec2(3.1, 7.7)), dot(q, vec2(9.2, 1.3)), 0.)) * 4375.5) - .5) * vec3(.05, .05, 0.)); }');
    };
    m.customProgramCacheKey = () => 'glass';
    return m;
}

const mats = {}, LM = (c, o) => {
    const k = c + '|' + JSON.stringify(o || 0);
    if (mats[k]) return mats[k];
    const m = new THREE.MeshStandardMaterial(Object.assign({ color: c, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 }, o));
    if (c === C.glass) return mats[k] = addGlass(m);
    const kind = kindOf.has(c) ? kindOf.get(c) : KIND.paint; if (!o || Object.keys(o).join() === 'side') m.userData.fam = 'k' + kind + '/' + (o ? o.side : '');
    return mats[k] = realize(m, kind);
};

const famMat = {}, sangTrung = c => { const a = Math.max(c.r, c.g, c.b), b = Math.min(c.r, c.g, c.b); return b > 0.2 && b / a > 0.68; }, famOf = (m, k = 1) => { const f = m.userData.fam + (k === 1 ? '' : '|' + k); if (!famMat[f]) { const w = famMat[f] = m.clone(); w.color.setScalar(k); w.vertexColors = true; w.onBeforeCompile = m.onBeforeCompile; w.customProgramCacheKey = m.customProgramCacheKey; } return famMat[f]; };
function tint(g, c) { const n = g.attributes.position.count, a = new Uint16Array(n * 4), v = [c.r, c.g, c.b, 1].map(x => Math.round(x * 65535)); for (let i = 0; i < a.length; i++) a[i] = v[i & 3]; g.setAttribute('color', new THREE.BufferAttribute(a, 4, true)); return g; }
