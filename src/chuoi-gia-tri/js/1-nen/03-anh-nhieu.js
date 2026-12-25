const NOISE = (() => {
    const N = 512, d = new Uint8Array(N * N * 4), lat = (n, sd) => { const R = rng(sd), a = new Float32Array(n * n); for (let i = 0; i < 7; i++) R(); for (let i = 0; i < a.length; i++) a[i] = R(); return a; };
    const layer = (n0, oct, sd, gain) => {
        const o = new Float32Array(N * N); let amp = 1;
        for (let k = 0, n = n0; k < oct; k++, n *= 2, amp *= gain) {
            const L = lat(n, sd + k * 131), st = n / N;
            for (let y = 0; y < N; y++) { const v = y * st, j = v | 0, g = v - j, fy = g * g * (3 - 2 * g), a = j * n, b = (j + 1) % n * n; for (let x = 0; x < N; x++) { const u = x * st, i = u | 0, f = u - i, fx = f * f * (3 - 2 * f), i1 = (i + 1) % n; const p = L[a + i] + (L[a + i1] - L[a + i]) * fx, q = L[b + i] + (L[b + i1] - L[b + i]) * fx; o[y * N + x] += amp * (p + (q - p) * fy); } }
        }
        let m = 0, s = 0; for (const v of o) m += v; m /= o.length; for (const v of o) s += (v - m) * (v - m); s = Math.sqrt(s / o.length); for (let i = 0; i < o.length; i++) o[i] = Math.max(0, Math.min(1, 0.5 + (o[i] - m) / s * 0.2)); return o;
    };
    const a = layer(4, 6, 11, 0.55), b = layer(64, 3, 23, 0.8), e = layer(5, 6, 57, 0.6), sp = new Float32Array(N * N).fill(1), R = rng(77);
    for (let i = 0; i < 5200; i++) { const cx = R() * N, cy = R() * N, r = 1.2 + R() * R() * 5, t = R() * 0.75; for (let y = -7; y <= 7; y++) for (let x = -7; x <= 7; x++) { const q = Math.hypot(x, y) / r; if (q < 1) { const k = ((cy + y + N) % N | 0) * N + ((cx + x + N) % N | 0); sp[k] = Math.min(sp[k], t + (1 - t) * q * q); } } }
    for (let i = 0; i < N * N; i++) { d[i * 4] = a[i] * 255; d[i * 4 + 1] = b[i] * 255; d[i * 4 + 2] = sp[i] * 255; d[i * 4 + 3] = e[i] * 255; }
    const t = new THREE.DataTexture(d, N, N); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t;
})();
