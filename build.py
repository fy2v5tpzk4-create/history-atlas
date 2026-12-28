"""Build the public, offline History Atlas RC with the Python standard library."""
from pathlib import Path
import json
import hashlib

ROOT = Path(__file__).resolve().parent
INPUTS = {
    "data/land.geojson": "9e0729ee253ca7d7a5c4ae9395fb1902264c5377c52e224d13dd85010e2835d9",
    "data/relief.js": "65fde250fe21165e8cfc265bbad0a90e0f21b473ec9abffc8b7c5ea57557ae28",
    "vendor/three.min.js": "8a5f7249903b54d30f79f708699d2fed2d6a1d0741a4cd41377d1f01bb5a2271",
    "vendor/three.LICENSE": "852e0e8699169bf9f6fdc6bda3e682d078dcbc738b5d33e74df594721bff271d",
}

def read(name):
    path = ROOT / name
    if path.is_symlink() or ROOT not in path.resolve().parents:
        raise ValueError(name)
    raw = path.read_bytes()
    if name in INPUTS and hashlib.sha256(raw).hexdigest() != INPUTS[name]:
        raise ValueError(f"Unexpected upstream content in {name}")
    return raw.decode("utf-8").replace("\\r\\n", "\\n")

def html(styles,scripts):
 css='\n'.join(read('src/'+n+'.css') for n in styles.split())
 code='\n'.join('<script>'+s.replace('</script','<\\/script')+'\n</script>' for s in scripts)
 return ('''<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><meta name="color-scheme" content="light dark"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; font-src data:; worker-src blob:; connect-src 'none'; base-uri 'none'; form-action 'none'"><title>History Atlas 0.9.0-rc.1 · Public Source</title><style>'''+css+'''</style><body><header id="head"></header><main id="root"></main><dialog id="pop"></dialog><div id="toast" role="status"></div><noscript>请启用 JavaScript。Please enable JavaScript.</noscript>'''+code+'</body></html>').encode('utf8')

def build():
    land = json.loads(read("data/land.geojson"))
    if land.get("name") != "ne_110m_land" or not all(
        f["geometry"]["type"] == "Polygon" and f["properties"]["featurecla"] == "Land"
        for f in land["features"]
    ):
        raise ValueError("Expected physical land only")
    scripts = [
        "/* History Atlas · original code\\n" + read("LICENSE") +
        "\\nNatural Earth land and shaded relief · public domain\\n" +
        read("vendor/three.LICENSE") + "*/",
        read("src/core.js"), "AT.land=" + json.dumps(land, separators=(",", ":")) + ";",
        read("data/relief.js"), read("src/map.js"), read("src/sim.js"),
        read("src/export.js"), read("src/exam.js"), read("vendor/three.min.js"),
        read("src/scene.js"), read("src/app.js")
    ]
    return html("atlas sim exam scene", scripts)

if __name__ == "__main__":
    content = build()
    out = ROOT / "dist"
    if out.is_symlink():
        raise ValueError("Unexpected dist link")
    out.mkdir(exist_ok=True)
    target = out / "History-Atlas.html"
    if target.is_symlink():
        raise ValueError("Unexpected output link")
    target.write_bytes(content)
    print("dist/History-Atlas.html", len(content), hashlib.sha256(content).hexdigest())
