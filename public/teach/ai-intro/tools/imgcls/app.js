// 图像分类练习：MediaPipe 图像特征（MobileNet V3 small）+ 浏览器内 k 近邻。
// 代替国内打不开的 Teachable Machine；模型和运行库都由本站提供，画面不上传。
import { ImageEmbedder, FilesetResolver } from '../pose/vendor/vision_bundle.mjs';

const $ = (id) => document.getElementById(id);
const T = (zh, en) => (window.TOOL ? TOOL.t(zh, en) : zh);
const COLORS = ['#003F88', '#A67C52', '#1d7a46', '#b3261e', '#7a4fb3'];
const video = $('video');
const thumbCanvas = document.createElement('canvas');
thumbCanvas.width = thumbCanvas.height = 64;

let videoEmb = null, imageEmb = null, camOn = false, lastTs = -1, recording = -1, lastRec = 0;
let classes = [];   // [{name, samples:[{v:Float32Array, thumb:dataURL}]}]
let k = 5;

function status(zh, en) { $('status').textContent = T(zh, en); }

async function init() {
  const files = await FilesetResolver.forVisionTasks('../pose/vendor/wasm');
  const opts = (delegate, runningMode) => ({ baseOptions: { modelAssetPath: './vendor/mobilenet_v3_small.tflite', delegate }, runningMode, l2Normalize: true, quantize: false });
  try { videoEmb = await ImageEmbedder.createFromOptions(files, opts('GPU', 'VIDEO')); }
  catch (e) { videoEmb = await ImageEmbedder.createFromOptions(files, opts('CPU', 'VIDEO')); }
  imageEmb = await ImageEmbedder.createFromOptions(files, opts('CPU', 'IMAGE'));
  status('模型已就绪。打开摄像头，或者给每一类上传几张照片。', 'Model ready. Turn on the camera, or upload a few photos for each class.');
}

// ---------- 类别 ----------
function addClass(name) {
  if (classes.length >= 5) return;
  classes.push({ name: name || T('第 ' + (classes.length + 1) + ' 类', 'Class ' + (classes.length + 1)), samples: [] });
  renderClasses();
}
function renderClasses() {
  const box = $('classes');
  box.innerHTML = '';
  classes.forEach((c, i) => {
    const el = document.createElement('div');
    el.className = 'cls';
    el.style.borderLeft = '4px solid ' + COLORS[i];
    el.innerHTML = '<input type="text" value="' + c.name.replace(/"/g, '&quot;') + '">' +
      '<div class="row"><button type="button" class="hold">' + T('按住录制', 'Hold to record') + '</button>' +
      '<button type="button" class="upl">' + T('上传照片', 'Upload photos') + '</button><input type="file" accept="image/*" multiple class="hidden"></div>' +
      '<div class="row"><span class="hint">' + T('例子数：', 'Examples: ') + '<b>' + c.samples.length + '</b></span>' +
      (classes.length > 2 ? '<button type="button" class="del" style="flex:0 0 auto">' + T('删除这一类', 'Remove') + '</button>' : '') + '</div>' +
      '<div class="thumbs">' + c.samples.slice(-14).map((s) => '<img src="' + s.thumb + '" alt="">').join('') + '</div>';
    el.querySelector('input[type=text]').oninput = (e) => { c.name = e.target.value || '?'; };
    const hold = el.querySelector('.hold');
    const start = (e) => {
      e.preventDefault();
      if (!camOn) { status('先打开摄像头，或者用“上传照片”。', 'Turn on the camera first, or upload photos.'); return; }
      recording = i; hold.classList.add('rec');
    };
    const stop = () => { if (recording === i) { recording = -1; renderClasses(); } };
    hold.addEventListener('pointerdown', start);
    hold.addEventListener('pointerup', stop);
    hold.addEventListener('pointerleave', stop);
    el.querySelector('.upl').onclick = () => el.querySelector('input[type=file]').click();
    el.querySelector('input[type=file]').onchange = async (e) => {
      for (const f of e.target.files) {
        const img = await loadImg(f);
        c.samples.push({ v: embedImage(img), thumb: thumb(img) });
      }
      renderClasses();
    };
    const del = el.querySelector('.del');
    if (del) del.onclick = () => { classes.splice(i, 1); renderClasses(); };
    box.appendChild(el);
  });
}

function loadImg(file) {
  return new Promise((res) => { const img = new Image(); img.onload = () => res(img); img.src = URL.createObjectURL(file); });
}
function thumb(src) {
  const g = thumbCanvas.getContext('2d');
  const w = src.videoWidth || src.naturalWidth, h = src.videoHeight || src.naturalHeight, s = Math.min(w, h);
  g.drawImage(src, (w - s) / 2, (h - s) / 2, s, s, 0, 0, 64, 64);
  return thumbCanvas.toDataURL('image/jpeg', 0.7);
}
function embedImage(img) { return Float32Array.from(imageEmb.embed(img).embeddings[0].floatEmbedding); }

// ---------- 最近邻 ----------
function classify(v) {
  const all = [];
  classes.forEach((c, ci) => c.samples.forEach((s) => {
    let d = 0; for (let j = 0; j < v.length; j++) d += v[j] * s.v[j];
    all.push({ ci, sim: d, thumb: s.thumb });
  }));
  if (!all.length) return null;
  all.sort((a, b) => b.sim - a.sim);
  const top = all.slice(0, Math.min(k, all.length));
  const votes = classes.map(() => 0);
  top.forEach((t) => votes[t.ci]++);
  return { votes, top, n: top.length };
}
function show(r) {
  if (!r) { $('pred').textContent = ''; $('bars').innerHTML = ''; $('nn').innerHTML = ''; return; }
  const best = r.votes.indexOf(Math.max(...r.votes));
  $('pred').textContent = classes[best].name;
  $('pred').style.color = COLORS[best];
  $('bars').innerHTML = classes.map((c, i) => {
    const p = Math.round(r.votes[i] / r.n * 100);
    return '<div class="b"><span>' + escapeHtml(c.name) + '</span><span class="t"><i style="width:' + p + '%;background:' + COLORS[i] + '"></i></span><b>' + p + '%</b></div>';
  }).join('');
  $('nn').innerHTML = r.top.map((t, j) => '<figure><img src="' + t.thumb + '" style="outline:3px solid ' + COLORS[t.ci] + '" alt=""><figcaption>' +
    T('第 ' + (j + 1) + ' 像', '#' + (j + 1)) + '</figcaption></figure>').join('');
}
function escapeHtml(s) { return s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }

// ---------- 摄像头 ----------
async function camera() {
  try {
    video.srcObject = await navigator.mediaDevices.getUserMedia({ video: { width: 640, height: 480 }, audio: false });
    await video.play();
    camOn = true;
    $('testImg').classList.add('hidden'); $('ph').classList.add('hidden'); video.classList.remove('hidden');
    status('摄像头已打开。每一类按住“按住录制”，录二三十张，换换角度和距离。', 'Camera on. For each class, hold “Hold to record” for 20 to 30 frames, varying angle and distance.');
    loop();
  } catch (e) {
    status('打不开摄像头：请在浏览器地址栏允许摄像头，或者改用上传照片。', 'Cannot open the camera. Allow it in the address bar, or upload photos instead.');
  }
}
function loop() {
  const step = () => {
    if (!camOn) return;
    const now = performance.now();
    if (video.readyState >= 2 && now !== lastTs) {
      lastTs = now;
      const v = Float32Array.from(videoEmb.embedForVideo(video, now).embeddings[0].floatEmbedding);
      if (recording >= 0 && now - lastRec > 120 && classes[recording]) {
        lastRec = now;
        classes[recording].samples.push({ v, thumb: thumb(video) });
        const b = document.querySelectorAll('#classes .cls b')[recording];
        if (b) b.textContent = classes[recording].samples.length;
      } else if (recording < 0) {
        show(classes.every((c) => c.samples.length) ? classify(v) : null);
      }
    }
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

$('camBtn').onclick = camera;
$('addCls').onclick = () => addClass();
$('clearAll').onclick = () => { classes.forEach((c) => (c.samples = [])); renderClasses(); show(null); };
$('k').oninput = (e) => { k = +e.target.value; $('kv').textContent = k; };
$('testFile').onchange = async (e) => {
  const f = e.target.files[0]; if (!f) return;
  const img = await loadImg(f);
  $('testImg').src = img.src; $('testImg').classList.remove('hidden'); $('ph').classList.add('hidden');
  camOn = false; video.classList.add('hidden');
  if (video.srcObject) { video.srcObject.getTracks().forEach((t) => t.stop()); video.srcObject = null; }
  if (!classes.every((c) => c.samples.length)) { status('每一类都要先有例子。', 'Every class needs examples first.'); return; }
  show(classify(embedImage(img)));
  status('照片测试完成。点“打开摄像头”回到实时识别。', 'Photo tested. Click “Turn on the camera” to go back to live mode.');
};

addClass(T('第 1 类', 'Class 1'));
addClass(T('第 2 类', 'Class 2'));
init().catch((e) => status('模型加载失败：' + e.message, 'Model failed to load: ' + e.message));
