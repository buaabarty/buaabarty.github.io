# -*- coding: utf-8 -*-
"""Build the self-hosted MuJoCo demo for /teach/ai-intro/tools/mujoco/app/.

Source: https://github.com/zalo/mujoco_wasm (MIT), commit given on the command line,
with @mujoco/mujoco@3.12.0 (Apache-2.0) and three.js (MIT) from npm.

Usage:
  git clone https://github.com/zalo/mujoco_wasm.git REPO
  (cd REPO && npm install && npm install --no-save @mujoco/mujoco@3.12.0)
  python scripts/build_mujoco_demo.py REPO

Changes to the upstream demo:
  - the starting scene comes from ?scene= (only the scenes listed in SCENES);
  - only those scenes are downloaded into MuJoCo's virtual file system;
  - the wasm file sits next to the bundle;
  - the English lil-gui panel is hidden; the parent page drives the demo through
    window.demo / window.loadScene and gets a "mujoco-ready" message.
"""
import os
import re
import shutil
import subprocess
import sys

REPO = os.path.abspath(sys.argv[1])
HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(HERE, "public", "teach", "ai-intro", "tools", "mujoco", "app")

# scene -> camera, in three.js coordinates (y up).
# {"dir": d, "k": k}: look at the centre of all bodies from direction d, at k times their spread.
# {"pos": p, "target": t}: fixed camera.
SCENES = {
    "humanoid.xml": {"dir": [1, 0.45, 1], "k": 2.0},
    "arm26.xml": {"pos": [0, 1.35, 0.35], "target": [0, 0, -0.4]},
    "shadow_hand/scene_right.xml": {"dir": [0.6, 1, 0.8], "k": 1.3},
    "agility_cassie/scene.xml": {"dir": [1, 0.45, 1], "k": 2.0},
    "22_humanoids.xml": {"dir": [1, 0.8, 1], "k": 1.5},
}

scene_dir = os.path.join(REPO, "assets", "scenes")


def needed_files():
    files = []
    for sc in SCENES:
        d = os.path.dirname(sc)
        if d:
            for root, _, names in os.walk(os.path.join(scene_dir, d)):
                for n in names:
                    if n.endswith((".xml", ".obj", ".png")):
                        files.append(os.path.relpath(os.path.join(root, n), scene_dir).replace("\\", "/"))
        else:
            files.append(sc)
    return sorted(set(files))


FILES = needed_files()

work = os.path.join(REPO, "_ysu")
if os.path.exists(work):
    shutil.rmtree(work)
shutil.copytree(os.path.join(REPO, "src"), os.path.join(work, "src"))

# main.js
p = os.path.join(work, "src", "main.js")
s = open(p, encoding="utf-8").read()
s = re.sub(r"new URL\('\.\./node_modules/@mujoco/mujoco/mujoco\.wasm', import\.meta\.url\)\.href",
           "new URL('./mujoco.wasm', import.meta.url).href", s)
assert "new URL('./mujoco.wasm'" in s
s = s.replace("'../node_modules/", "'../../node_modules/")
s = s.replace('var initialScene = "humanoid.xml";',
              "const SCENES = %s;\n"
              "var initialScene = new URLSearchParams(location.search).get('scene');\n"
              "if (!(initialScene in SCENES)) { initialScene = 'humanoid.xml'; }"
              % __import__("json").dumps(SCENES))
assert "URLSearchParams" in s
# Boot with humanoid.xml (its folder always exists); the requested scene loads after the scene folder is downloaded.
s = s.replace('mujoco.FS.writeFile("/working/" + initialScene, await(await fetch("./assets/scenes/" + initialScene)).text());',
              'mujoco.FS.writeFile("/working/humanoid.xml", await(await fetch("./assets/scenes/humanoid.xml")).text());')
s = s.replace('mujoco.MjModel.mj_loadXML("/working/" + initialScene)', 'mujoco.MjModel.mj_loadXML("/working/humanoid.xml")')
assert '"/working/" + initialScene' not in s
s = s.replace("import { setupGUI,", "import { reloadFunc, setupGUI,")
tail = """
function setCamera(name) {
  const c = SCENES[name] || SCENES['humanoid.xml'];
  const V = THREE.Vector3;
  if (c.pos) {
    demo.camera.position.set(...c.pos);
    demo.controls.target.set(...c.target);
  } else {
    demo.mujoco.mj_forward(demo.model, demo.data);
    const x = demo.data.xpos, ps = [];
    for (let b = 1; b < demo.model.nbody; b++) { ps.push(new V(x[3 * b], x[3 * b + 2], -x[3 * b + 1])); }
    const ctr = ps.reduce((a, v) => a.add(v), new V()).multiplyScalar(1 / ps.length);
    const r = Math.max(...ps.map(v => v.distanceTo(ctr)));
    demo.controls.target.copy(ctr);
    demo.camera.position.copy(ctr.clone().addScaledVector(new V(...c.dir).normalize(), r * c.k + 0.35));
  }
  demo.controls.update();
}
setCamera(initialScene);
window.demo = demo;
window.loadScene = async (name) => {
  if (!(name in SCENES)) { return; }
  demo.params.scene = name;
  demo.params.ctrlnoisestd = 0.0;
  await reloadFunc.call(demo);
  setCamera(name);
};
if (window.parent !== window) { window.parent.postMessage({ type: 'mujoco-ready', scene: initialScene }, location.origin); }
"""
assert s.rstrip().endswith("await demo.init();")
s = s.rstrip() + "\n" + tail
open(p, "w", encoding="utf-8").write(s)

# mujocoUtils.js: download only the scenes we keep
p = os.path.join(work, "src", "mujocoUtils.js")
s = open(p, encoding="utf-8").read()
s, n = re.subn(r"let allFiles = \[.*?\];", "let allFiles = %s;" % repr(FILES).replace("'", '"'), s, flags=re.S)
assert n == 1
open(p, "w", encoding="utf-8").write(s)

if os.path.exists(OUT):
    shutil.rmtree(OUT)
os.makedirs(OUT)
esbuild = os.path.join(REPO, "node_modules", ".bin", "esbuild")
subprocess.run([esbuild + (".cmd" if os.name == "nt" else ""), os.path.join(work, "src", "main.js"), "--bundle", "--minify",
                "--format=esm", "--external:module", "--outfile=" + os.path.join(OUT, "main.js")], check=True, cwd=REPO, shell=(os.name == "nt"))
mj = os.path.join(REPO, "node_modules", "@mujoco", "mujoco")
shutil.copyfile(os.path.join(mj, "mujoco.wasm"), os.path.join(OUT, "mujoco.wasm"))
for f in FILES:
    dst = os.path.join(OUT, "assets", "scenes", f)
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    shutil.copyfile(os.path.join(scene_dir, f), dst)
for d in ("agility_cassie", "shadow_hand"):
    shutil.copyfile(os.path.join(scene_dir, d, "LICENSE"), os.path.join(OUT, "assets", "scenes", d, "LICENSE"))

open(os.path.join(OUT, "index.html"), "w", encoding="utf-8", newline="\n").write("""<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex">
  <title>MuJoCo</title>
  <style>
    html, body { margin: 0; height: 100%; overflow: hidden; background: #26405a; touch-action: none; user-select: none; }
    .lil-gui.root { display: none !important; }
    #wait { position: fixed; inset: 0; display: flex; align-items: center; justify-content: center; color: #fff; font: 16px system-ui, sans-serif; }
  </style>
</head>
<body>
  <div id="wait">正在加载物理引擎（约 10 MB）…</div>
  <script type="module">
    import('./main.js?v=@VER@').then(() => document.getElementById('wait').remove())
      .catch(e => { document.getElementById('wait').textContent = '加载失败：' + e.message; });
  </script>
</body>
</html>
""".replace("@VER@", __import__("hashlib").sha256(open(os.path.join(OUT, "main.js"), "rb").read()).hexdigest()[:10]))

lic = open(os.path.join(REPO, "LICENSE"), encoding="utf-8").read()
three_lic = open(os.path.join(REPO, "node_modules", "three", "LICENSE"), encoding="utf-8").read()
mj_ver = __import__("json").load(open(os.path.join(mj, "package.json"), encoding="utf-8"))["version"]
commit = subprocess.run(["git", "rev-parse", "HEAD"], cwd=REPO, capture_output=True, text=True).stdout.strip()
open(os.path.join(OUT, "NOTICE.txt"), "w", encoding="utf-8", newline="\n").write(
    "Built by scripts/build_mujoco_demo.py from:\n"
    "  zalo/mujoco_wasm %s (MIT), modified: scene from ?scene=, fewer scenes, GUI hidden, parent-page hooks\n"
    "  @mujoco/mujoco %s (Apache-2.0, https://github.com/google-deepmind/mujoco)\n"
    "  three.js (MIT)\n"
    "Scene files: DeepMind (Apache-2.0); agility_cassie and shadow_hand carry their own LICENSE files.\n\n"
    "--- mujoco_wasm LICENSE ---\n%s\n\n--- three.js LICENSE ---\n%s\n" % (commit, mj_ver, lic, three_lic))
total = sum(os.path.getsize(os.path.join(r, f)) for r, _, fs in os.walk(OUT) for f in fs)
print("wrote", OUT, "files", sum(len(fs) for _, _, fs in os.walk(OUT)), "MB %.1f" % (total / 1e6))
