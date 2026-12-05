/* 神经网络读英文：kokoro-js 在浏览器里运行 Kokoro-82M（q8 量化，onnx-community/Kokoro-82M-v1.0-ONNX）。
   模型、音色和 onnxruntime 的 wasm 都放在课程网站上（../models/、../common/ort/），不访问 huggingface.co 和 CDN。
   运行库 ../common/speech.bundle.js 由课程仓库 工具脚本/speechtools/build.sh 打包。 */
import { KokoroTTS, TextSplitterStream, env } from '../common/speech.bundle.js';

const $ = (id) => document.getElementById(id);
const T = (zh, en) => (window.TOOL ? TOOL.t(zh, en) : zh);
const base = new URL('../', location.href).href;
env.allowRemoteModels = false;
env.allowLocalModels = true;
env.localModelPath = base + 'models/';
env.backends.onnx.wasm.wasmPaths = base + 'common/ort/';
env.backends.onnx.wasm.numThreads = 1;   // GitHub Pages 不能开跨源隔离，多线程不可用
self.KOKORO_VOICES = base + 'models/onnx-community/Kokoro-82M-v1.0-ONNX/voices/';

let tts = null, loading = null, busy = false;
function status(zh, en) { $('status').textContent = T(zh, en); }

function load() {
  if (loading) return loading;
  const got = {};
  loading = KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-v1.0-ONNX', {
    dtype: 'q8', device: 'wasm',
    progress_callback: (p) => {
      if (p.status === 'progress' && p.total) {
        got[p.file] = [p.loaded, p.total];
        let a = 0, b = 0; Object.values(got).forEach(([x, y]) => { a += x; b += y; });
        status('正在下载模型：' + (a / 1e6).toFixed(0) + ' / ' + (b / 1e6).toFixed(0) + ' MB', 'Downloading the model: ' + (a / 1e6).toFixed(0) + ' / ' + (b / 1e6).toFixed(0) + ' MB');
      }
    },
  }).then((m) => { tts = m; return m; }, (e) => { loading = null; throw e; });
  return loading;
}

function drawWave(x) {
  const cv = $('wave'), r = cv.getBoundingClientRect(), dpr = window.devicePixelRatio || 1;
  cv.width = Math.round(r.width * dpr); cv.height = Math.round(r.height * dpr);
  const g = cv.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0);
  const W = r.width, H = r.height; g.clearRect(0, 0, W, H);
  g.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--accent') || '#5b9bff';
  g.beginPath();
  const step = Math.max(1, Math.floor(x.length / W));
  for (let i = 0; i < W; i++) {
    let lo = 1, hi = -1;
    for (let j = i * step; j < Math.min(x.length, (i + 1) * step); j++) { if (x[j] < lo) lo = x[j]; if (x[j] > hi) hi = x[j]; }
    if (hi < lo) continue;
    g.moveTo(i + 0.5, H / 2 - hi * H * 0.45); g.lineTo(i + 0.5, H / 2 - lo * H * 0.45);
  }
  g.stroke();
}

function wav(x, sr) {
  const buf = new ArrayBuffer(44 + x.length * 2), v = new DataView(buf);
  const w = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
  w(0, 'RIFF'); v.setUint32(4, 36 + x.length * 2, true); w(8, 'WAVE'); w(12, 'fmt ');
  v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, sr, true);
  v.setUint32(28, sr * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, 'data'); v.setUint32(40, x.length * 2, true);
  for (let i = 0; i < x.length; i++) v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, x[i])) * 32767, true);
  return new Blob([buf], { type: 'audio/wav' });
}

async function speak() {
  if (busy) return;
  const text = $('txt').value.trim();
  if (!text) return;
  if (/[一-鿿]/.test(text)) { status('Kokoro 只会读英文。中文请到 CHIMERA 里试。', 'Kokoro reads English only. Try Chinese in CHIMERA.'); return; }
  busy = true; $('go').disabled = true;
  try {
    await load();
    status('正在计算声波……', 'Computing the sound wave…');
    const t0 = performance.now(), parts = [], ipa = [];
    let ntok = 0, sr = 24000;
    const sp = new TextSplitterStream(); sp.push(text); sp.close();
    for await (const { phonemes, audio } of tts.stream(sp, { voice: $('voice').value, speed: +$('speed').value })) {
      ipa.push(phonemes); ntok += [...phonemes].length; parts.push(audio.audio); sr = audio.sampling_rate;
      $('ipa').textContent = ipa.join(' ');
      $('ntok').textContent = T(ntok + ' 个词元', ntok + ' tokens');
    }
    const secs = (performance.now() - t0) / 1000;
    const n = parts.reduce((a, p) => a + p.length, 0), x = new Float32Array(n);
    let o = 0; parts.forEach((p) => { x.set(p, o); o += p.length; });
    const blob = wav(x, sr), url = URL.createObjectURL(blob);
    $('player').src = url; $('player').play().catch(() => {});
    $('dl').href = url; $('dl').hidden = false;
    $('gen').textContent = secs.toFixed(1); $('dur').textContent = (n / sr).toFixed(1);
    drawWave(x);
    status('完成。下面的波形就是网络输出的那串数，共 ' + n + ' 个。', 'Done. The wave below is the list of numbers the network produced, ' + n + ' of them.');
  } catch (e) {
    console.error(e);
    status('出错了：' + e.message, 'Something went wrong: ' + e.message);
  } finally { busy = false; $('go').disabled = false; }
}

$('speed').oninput = () => { $('speedv').textContent = (+$('speed').value).toFixed(1); };
$('go').onclick = speak;
