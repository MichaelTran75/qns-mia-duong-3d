import base64, io, shutil, subprocess, sys, tempfile
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
W, H, FPS, RATE = 512, 384, 24, 380_000
SHOTS = [((9.0, 2.9, -9.6), (-0.9, 1.8, -1.3), 66), ((7.4, 1.75, -2.75), (3.9, 0.95, -0.1), 54), ((-2.0, 5.0, -3.35), (-4.15, 2.25, -2.05), 54), ((-9.3, 5.6, -7.9), (-5.6, 2.45, -4.4), 60)]
out = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(tempfile.mkdtemp()); out.mkdir(exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch(args=["--use-angle=metal", "--enable-gpu", "--ignore-gpu-blocklist"])
    pg = b.new_page(viewport={"width": W, "height": H}, device_scale_factor=2)
    pg.goto((ROOT / "thu-hoach.html").as_uri()); pg.wait_for_function("window.__ready", timeout=40000)
    pg.evaluate("()=>{window.__hold=1;__mia.setPR(2)}"); n = 0
    for pos, at, count in SHOTS:
        pg.evaluate("([p,a])=>{__mia.look(p,a);for(let i=0;i<3;i++)__mia.draw(1/24)}", [pos, at])
        for _ in range(0, count, 6):
            for d in pg.evaluate("()=>[0,1,2,3,4,5].map(()=>{__mia.draw(1/24);return __mia.renderer.domElement.toDataURL('image/jpeg',.96)})"):
                Image.open(io.BytesIO(base64.b64decode(d.split(",")[1]))).convert("RGB").resize((W, H), Image.LANCZOS).save(out / f"{n:04}.png"); n += 1
    b.close()
mp4 = ROOT / "src/chuoi-gia-tri/media/gat.mp4"; mp4.parent.mkdir(exist_ok=True)
subprocess.run(["swift", str(ROOT / "tools/nen-phim.swift"), str(out), str(out / "gat.mp4"), str(FPS), str(RATE)], check=True)
shutil.copyfile(out / "gat.mp4", mp4)
print(f"{n} khung, {mp4.stat().st_size / 1024:.0f} KB")
