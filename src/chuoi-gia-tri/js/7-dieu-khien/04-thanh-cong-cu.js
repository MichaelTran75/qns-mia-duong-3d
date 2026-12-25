const bRot = document.getElementById('btnRotate');
bRot.addEventListener('click', () => { autoRotate = !autoRotate; bRot.classList.toggle('on', autoRotate); });
document.getElementById('btnReset').addEventListener('click', () => {
    tTheta = D0.th; tPhi = D0.ph; camera.zoom = D0.zoom; target.copy(D0.tg); camera.updateProjectionMatrix(); autoRotate = false; bRot.classList.remove('on');
});

const pWeather = document.getElementById('weatherPanel');
const bWeather = document.getElementById('btnWeather');
const bCloseW = document.getElementById('closeWeather');
let weatherOpen = false;
function toggleWeather(open) {
    weatherOpen = (open !== undefined) ? open : !weatherOpen;
    if (pWeather) pWeather.classList.toggle('collapsed', !weatherOpen);
    if (bWeather) bWeather.classList.toggle('on', weatherOpen);
}
toggleWeather(weatherOpen);
if (bWeather) bWeather.addEventListener('click', () => toggleWeather());
if (bCloseW) bCloseW.addEventListener('click', () => toggleWeather(false));

function resize() {
    const w = W() || window.innerWidth || 1280, h = Hv() || window.innerHeight || 720;
    renderer.setSize(w, h);
    const a = w / h;

    const reqW = 1790 + 2 * RA, reqH = 860;
    const d = Math.max(reqH / 2, reqW / (2 * a));
    camera.aspect = a; camera.right = d * a; camera.top = d;
    camera.updateProjectionMatrix();
}
window.addEventListener('resize', resize); resize();
let _lw = 0, _lh = 0;
