import base64, re, subprocess, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
OUT = Path(sys.argv[sys.argv.index("-o") + 1]) if "-o" in sys.argv else HERE
CHECK = "--check" in sys.argv


def assemble(name, wrap="{}", **extra):
    src = HERE / "src" / name
    join = lambda kind: "".join(p.read_text() for p in sorted((src / kind).rglob("*." + kind), key=lambda p: p.relative_to(src).as_posix()))
    app = join("js")
    r = subprocess.run(["node", "--check", "--input-type=module"], input=wrap.format(app), text=True, capture_output=True)
    if r.returncode: sys.exit(f"{name}: {r.stderr}")
    page = (src / "page.html").read_text()
    for key, text in {"CSS": join("css"), "APP": app, **extra}.items():
        if page.count(f"@@{key}@@") != 1: sys.exit(f"{name}: @@{key}@@ phải có đúng một chỗ")
        page = page.replace(f"@@{key}@@", text)
    bad = re.findall(r"""(?:src|href)=["'](?!https?:|data:|#)[^"']+|from ['"]\.[^'"]+""", page)
    if bad: sys.exit(f"{name}: đường dẫn tương đối {bad}")
    return page


gat = assemble("thu-hoach")
chain = assemble("chuoi-gia-tri", "function build(THREE, mergeGeometries) {{\n{}\n}}",
                 PHIM=base64.b64encode((HERE / "src/chuoi-gia-tri/media/gat.mp4").read_bytes()).decode(),
                 GAT=re.sub(r"<(?=/script|script|!--)", r"<\\", gat, flags=re.I))
stale = []
for name, page in (("thu-hoach.html", gat), ("index.html", chain)):
    f = OUT / name
    if not CHECK: f.write_text(page)
    elif not f.exists() or f.read_text() != page: stale.append(name)
    print(f"{'kiểm' if CHECK else 'ghi'} {name}  {len(page.encode()) / 1024:.0f} KB")
if stale: sys.exit(f"chưa dựng lại: {', '.join(stale)}")
