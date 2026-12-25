const G = { uS: { value: 0 }, uT: { value: 0 }, uSunV: { value: new THREE.Vector3() } };
const HT = (() => {
    const n = 512, L = 32, R = rng(411), a = new Float32Array(n * n), lat = m => { const v = Float32Array.from({ length: m * m }, R); return (x, y) => { const i = Math.floor(x), j = Math.floor(y), f = smooth(x - i), g = smooth(y - j), k = (p, q) => v[(q % m) * m + p % m]; return lerp(lerp(k(i, j), k(i + 1, j), f), lerp(k(i, j + 1), k(i + 1, j + 1), f), g) - 0.5; }; };
    const A = lat(54), B = lat(136); for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) a[j * n + i] = 0.052 * A(i / n * 54, j / n * 54) + 0.026 * B(i / n * 136, j / n * 136);
    const tex = new THREE.DataTexture(Uint16Array.from(a, v => THREE.DataUtils.toHalfFloat(v)), n, n, THREE.RedFormat, THREE.HalfFloatType); tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.magFilter = tex.minFilter = THREE.LinearFilter; tex.needsUpdate = true;
    const at = (i, j) => a[(((j % n) + n) % n) * n + ((i % n) + n) % n];
    return { L, tex, at(x, z) { const u = x / L * n - 0.5, v = z / L * n - 0.5, i = Math.floor(u), j = Math.floor(v), f = u - i, g = v - j; return lerp(lerp(at(i, j), at(i + 1, j), f), lerp(at(i, j + 1), at(i + 1, j + 1), f), g); } };
})();
const LANE = { z: 0.89, w: 0.245, rut: 0.022, hz: 0.86, hw: 0.225, hrut: 0.02, hx: 1.08, hx0: -1.78 };
const DATU = { ...SOU, uHT: { value: HT.tex }, uS: G.uS, uFr: { value: 0 }, uAx: { value: new THREE.Vector4(9, 9, 9, 9) }, uAx2: { value: new THREE.Vector4(-30, -30, -30, -30) } };
const DAT = `
 uniform sampler2D uHT; uniform float uS,uFr; uniform vec4 uAx,uAx2;
 float ridge(float z){ return ${RIDGE}*cos(6.28318*z/${ROW.toFixed(2)}); }
 float far(vec2 g){ return 1.-smoothstep(14.,44.,length(g)); }
 float hgt(vec2 g){ return texture2D(uHT,g/${HT.L.toFixed(1)}).r; }
 float laneT(float z){ return 1.-smoothstep(${(LANE.w - 0.03).toFixed(3)},${(LANE.w + 0.03).toFixed(3)},abs(abs(z-(${TZ.toFixed(2)}))-${LANE.z})); }
 float laneH(float z){ return 1.-smoothstep(${(LANE.hw - 0.025).toFixed(3)},${(LANE.hw + 0.025).toFixed(3)},abs(abs(z)-${LANE.hz})); }
 float passT(float x){ return 1.-smoothstep(uFr-.02,uFr+.2,x); }
 float passH(float x){ return 1.-smoothstep(${LANE.hx.toFixed(2)},${(LANE.hx + 0.16).toFixed(2)},x); }
 float gnd(vec2 w){ return (ridge(w.y)+hgt(vec2(w.x+uS,w.y)))*far(w)-${LANE.rut}*laneT(w.y)*passT(w.x)-${LANE.hrut}*laneH(w.y)*passH(w.x); }

 float gap(vec2 w){ const vec4 q=vec4(.833,.581,.862,.862); vec4 a=w.x-uAx,b=w.x-uAx2; a*=a*q; b*=b*q; float t=min(min(min(a.x,a.y),min(a.z,a.w)),min(min(b.x,b.y),min(b.z,b.w)));
   float d=max(max(w.x-${LANE.hx.toFixed(2)},${LANE.hx0.toFixed(2)}-w.x),0.); return min(mix(9.,t,laneT(w.y)),mix(9.,d*d*1.5,laneH(w.y))); }`;
const groundY = (x, z) => {
    const st = (a, b, v) => smooth((v - a) / (b - a)), T = 1 - st(LANE.w - 0.03, LANE.w + 0.03, Math.abs(Math.abs(z - TZ) - LANE.z)), Hh = 1 - st(LANE.hw - 0.025, LANE.hw + 0.025, Math.abs(Math.abs(z) - LANE.hz)), f = DATU.uFr.value;
    return RIDGE * Math.cos(6.28318 * z / ROW) + HT.at(x + G.uS.value, z) - LANE.rut * T * (1 - st(f - 0.02, f + 0.2, x)) - LANE.hrut * Hh * (1 - st(LANE.hx, LANE.hx + 0.16, x));
};
