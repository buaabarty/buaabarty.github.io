/* 机器听写：Transformers.js 在浏览器里运行 Whisper base（q8 量化，onnx-community/whisper-base）。
   模型和 onnxruntime 的 wasm 都放在课程网站上（../models/、../common/ort/），不访问 huggingface.co 和 CDN。
   声谱图按 Whisper 的口径自己算（16 kHz、25 ms 窗、10 ms 步长、80 个梅尔频段），只用于显示。 */
import { pipeline, env } from '../common/speech.bundle.js';

const $ = (id) => document.getElementById(id);
const T = (zh, en) => (window.TOOL ? TOOL.t(zh, en) : zh);
const base = new URL('../', location.href).href;
env.allowRemoteModels = false;
env.allowLocalModels = true;
env.localModelPath = base + 'models/';
env.backends.onnx.wasm.wasmPaths = base + 'common/ort/';
env.backends.onnx.wasm.numThreads = 1;   // GitHub Pages 不能开跨源隔离，多线程不可用
const SR = 16000;

let asr = null, loading = null, busy = false;
function status(zh, en) { $('status').textContent = T(zh, en); }

function load() {
  if (loading) return loading;
  const got = {};
  loading = pipeline('automatic-speech-recognition', 'onnx-community/whisper-base', {
    dtype: { encoder_model: 'q8', decoder_model_merged: 'q8' }, device: 'wasm',
    progress_callback: (p) => {
      if (p.status === 'progress' && p.total) {
        got[p.file] = [p.loaded, p.total];
        let a = 0, b = 0; Object.values(got).forEach(([x, y]) => { a += x; b += y; });
        status('正在下载模型：' + (a / 1e6).toFixed(0) + ' / ' + (b / 1e6).toFixed(0) + ' MB', 'Downloading the model: ' + (a / 1e6).toFixed(0) + ' / ' + (b / 1e6).toFixed(0) + ' MB');
      }
    },
  }).then((m) => { asr = m; return m; }, (e) => { loading = null; throw e; });
  return loading;
}

// ---------- 声谱图 ----------
function fft(re, im) {
  const n = re.length;
  for (let i = 1, j = 0; i < n; i++) {
    let bit = n >> 1; for (; j & bit; bit >>= 1) j ^= bit; j ^= bit;
    if (i < j) { [re[i], re[j]] = [re[j], re[i]]; [im[i], im[j]] = [im[j], im[i]]; }
  }
  for (let len = 2; len <= n; len <<= 1) {
    const a = -2 * Math.PI / len, wr = Math.cos(a), wi = Math.sin(a);
    for (let i = 0; i < n; i += len) {
      let cr = 1, ci = 0;
      for (let k = 0; k < len / 2; k++) {
        const ur = re[i + k], ui = im[i + k], xr = re[i + k + len / 2], xi = im[i + k + len / 2];
        const vr = xr * cr - xi * ci, vi = xr * ci + xi * cr;
        re[i + k] = ur + vr; im[i + k] = ui + vi; re[i + k + len / 2] = ur - vr; im[i + k + len / 2] = ui - vi;
        const t = cr * wr - ci * wi; ci = cr * wi + ci * wr; cr = t;
      }
    }
  }
}
function melBank(nfft, nmel) {
  const hz2mel = (f) => 2595 * Math.log10(1 + f / 700), mel2hz = (m) => 700 * (10 ** (m / 2595) - 1);
  const pts = []; const top = hz2mel(SR / 2);
  for (let i = 0; i < nmel + 2; i++) pts.push(Math.floor((nfft + 1) * mel2hz(top * i / (nmel + 1)) / SR));
  return pts;
}
function drawMel(x) {
  const N = 512, WIN = 400, HOP = 160, NM = 80, pts = melBank(N, NM);
  const frames = Math.max(1, Math.floor((x.length - WIN) / HOP));
  const M = new Float32Array(frames * NM); let mx = -1e9;
  const re = new Float32Array(N), im = new Float32Array(N);
  for (let f = 0; f < frames; f++) {
    re.fill(0); im.fill(0);
    for (let i = 0; i < WIN; i++) re[i] = (x[f * HOP + i] || 0) * (0.5 - 0.5 * Math.cos(2 * Math.PI * i / WIN));
    fft(re, im);
    for (let m = 0; m < NM; m++) {
      let s = 0;
      for (let k = pts[m]; k < pts[m + 2]; k++) {
        const w = k < pts[m + 1] ? (k - pts[m]) / Math.max(1, pts[m + 1] - pts[m]) : (pts[m + 2] - k) / Math.max(1, pts[m + 2] - pts[m + 1]);
        s += w * (re[k] * re[k] + im[k] * im[k]);
      }
      const v = Math.log10(Math.max(s, 1e-10)); M[f * NM + m] = v; if (v > mx) mx = v;
    }
  }
  const cv = $('mel'), r = cv.getBoundingClientRect();
  cv.width = Math.max(1, Math.round(r.width)); cv.height = NM * 2;
  const g = cv.getContext('2d'), img = g.createImageData(cv.width, cv.height);
  for (let px = 0; px < cv.width; px++) {
    const f = Math.min(frames - 1, Math.floor(px * frames / cv.width));
    for (let py = 0; py < cv.height; py++) {
      const m = NM - 1 - Math.floor(py / 2);
      const t = Math.max(0, Math.min(1, (M[f * NM + m] - (mx - 8)) / 8));   // 显示最响的 80 分贝
      const o = (py * cv.width + px) * 4;
      img.data[o] = 255 * Math.min(1, t * 1.6); img.data[o + 1] = 255 * Math.max(0, t * 1.4 - 0.4); img.data[o + 2] = 90 + 120 * (1 - t); img.data[o + 3] = 255;
    }
  }
  g.putImageData(img, 0, 0);
}

// ---------- 识别 ----------
async function decode(buf) {
  const ctx = new (window.AudioContext || window.webkitAudioContext)({ sampleRate: SR });
  const a = await ctx.decodeAudioData(buf);
  ctx.close();
  if (a.numberOfChannels === 1) return a.getChannelData(0);
  const l = a.getChannelData(0), rr = a.getChannelData(1), x = new Float32Array(l.length);
  for (let i = 0; i < l.length; i++) x[i] = (l[i] + rr[i]) / 2;
  return x;
}
function fmt(t) { return t == null ? '…' : t.toFixed(1) + 's'; }

async function run(blob) {
  if (busy) return;
  busy = true;
  ['szh', 'sen', 'rec'].forEach((id) => { if (id !== 'rec' || !rec) $(id).disabled = true; });
  try {
    $('player').src = URL.createObjectURL(blob);
    const x = await decode(await blob.arrayBuffer());
    drawMel(x);
    $('out').textContent = ''; $('chunks').innerHTML = '';
    $('dur').textContent = (x.length / SR).toFixed(1); $('gen').textContent = '—';
    await load();
    status('正在听写……', 'Transcribing…');
    const opt = { task: 'transcribe', return_timestamps: true, chunk_length_s: 30 };
    if ($('lang').value) opt.language = $('lang').value;
    const t0 = performance.now();
    const res = await asr(x, opt);
    $('gen').textContent = ((performance.now() - t0) / 1000).toFixed(1);
    $('out').textContent = res.text.trim();
    $('chunks').innerHTML = (res.chunks || []).map((c) =>
      '<div><span class="ts">' + fmt(c.timestamp[0]) + ' – ' + fmt(c.timestamp[1]) + '</span><span></span></div>').join('');
    [...$('chunks').children].forEach((d, i) => { d.lastChild.textContent = res.chunks[i].text.trim(); });
    status('完成。下面是 Whisper 写出的文字和每一段对应的时间。', 'Done. Below is the text Whisper wrote and the time of each piece.');
  } catch (e) {
    console.error(e);
    status('出错了：' + e.message, 'Something went wrong: ' + e.message);
  } finally {
    busy = false;
    ['szh', 'sen', 'rec'].forEach((id) => { $(id).disabled = false; });
  }
}

// ---------- 录音 ----------
let rec = null, parts = [];
$('rec').onclick = async () => {
  if (rec) { rec.stop(); return; }
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    parts = []; rec = new MediaRecorder(stream);
    rec.ondataavailable = (e) => parts.push(e.data);
    rec.onstop = () => {
      stream.getTracks().forEach((t) => t.stop());
      rec = null; $('rec').classList.remove('on'); $('rec').textContent = T('开始录音', 'Start recording');
      run(new Blob(parts, { type: parts[0] ? parts[0].type : 'audio/webm' }));
    };
    rec.start();
    $('rec').classList.add('on'); $('rec').textContent = T('停止并识别', 'Stop and transcribe');
    status('正在录音，说完点“停止并识别”。', 'Recording. Press “Stop and transcribe” when you finish.');
  } catch (e) {
    status('打不开麦克风：' + e.message, 'Cannot open the microphone: ' + e.message);
  }
};
async function sample(name, lang) {
  $('lang').value = lang;
  run(await (await fetch('samples/' + name)).blob());
}
$('szh').onclick = () => sample('zh.mp3', 'chinese');
$('sen').onclick = () => sample('en.mp3', 'english');
$('file').onchange = () => { if ($('file').files[0]) run($('file').files[0]); };
