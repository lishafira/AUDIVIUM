const DEFAULT_LANG = "id"; // "id" | "en" | "zh"
const STORAGE_KEY = "audivia_lang";

const I18N = {
  id: {
    logo: "AUDIVIUM", nav_home: "Beranda", nav_try: "Coba", nav_flow: "Alur", nav_result: "Hasil", nav_eval: "Evaluasi",
    hero_title: "Membersihkan noise dengan filter low-pass digital",
    hero_lead: "Audio dianalisis lewat FFT dan spektrogram disaring dengan filter Butterworth IIR dan FIR.",
    btn_try: "Coba audiomu", btn_flow: "Lihat alur", wave_cap: "Bentuk gelombang rekaman asli (30 detik pertama).",
    f_fs: "Sampling rate", f_dur: "Durasi", f_n: "Jumlah sampel", f_cut: "Cutoff LPF",
    try_h: "Coba dengan audiomu",
    try_p: "Unggah rekaman (WAV, MP3, M4A, atau format lain yang dibaca browser-mu). Audio yang lebih panjang dari 60 detik dipotong ke 60 detik pertama.",
    drop: "Pilih file audio atau tarik ke sini", l_cut: "Cutoff:", l_ord: "Orde Butterworth IIR:", l_tap: "Jumlah tap FIR:", l_win: "Window FIR",
    h_listen: "Dengarkan dan simpan", b_play0: "Putar asli", b_play1: "Putar Butterworth IIR", b_play2: "Putar FIR window", b_stop: "Berhenti", b_save: "Unduh hasil (.wav)",
    h_eval: "Evaluasi", th_metric: "Metrik", m_snr: "SNR est. (dB)", m_rmse: "RMSE vs Asli",
    s_ori: "Asli", s_iir: "Butterworth IIR", s_fir: "FIR window",
    h_time: "Domain waktu", h_spec: "Spektrum frekuensi", h_sg: "Spektrogram",
    flow_h: "Alur Pemrosesan",
    st1t: "Muat dan normalisasi", st1: "File audio didekode ke mono lalu dinormalisasi ke rentang −1 sampai 1.",
    st2t: "Analisis spektrum", st2: "FFT dengan window, spektrogram, dan distribusi energi frekuensi.",
    st3t: "Desain filter", st3: "Butterworth IIR (biquad cascade) dan FIR windowed-sinc low-pass.",
    st4t: "Filtering & evaluasi", st4: "Hitung estimasi SNR (frame terhening) dan RMSE relatif terhadap sinyal asli.",
    st_proc: "Memproses audio...", st_done: "Selesai diproses."
  },
  en: {
    logo: "AUDIVIUM", nav_home: "Home", nav_try: "Try", nav_flow: "Flow", nav_result: "Results", nav_eval: "Evaluation",
    hero_title: "Cleaning audio noise with digital low-pass filters",
    hero_lead: "Audio is analyzed via FFT and spectrogram then filtered with Butterworth IIR and windowed FIR.",
    btn_try: "Try your audio", btn_flow: "See flow", wave_cap: "Original recording waveform (first 30 seconds).",
    f_fs: "Sampling rate", f_dur: "Duration", f_n: "Samples", f_cut: "LPF cutoff",
    try_h: "Try with your audio",
    try_p: "Upload a recording (WAV, MP3, M4A, or any browser-supported format). Audio longer than 60s is trimmed to 60s.",
    drop: "Choose an audio file or drag it here", l_cut: "Cutoff:", l_ord: "Butterworth IIR order:", l_tap: "FIR taps:", l_win: "FIR window",
    h_listen: "Listen and save", b_play0: "Play original", b_play1: "Play Butterworth IIR", b_play2: "Play FIR window", b_stop: "Stop", b_save: "Download filtered (.wav)",
    h_eval: "Evaluation", th_metric: "Metric", m_snr: "Est. SNR (dB)", m_rmse: "RMSE vs Original",
    s_ori: "Original", s_iir: "Butterworth IIR", s_fir: "FIR window",
    h_time: "Time domain", h_spec: "Frequency spectrum", h_sg: "Spectrogram",
    flow_h: "Pipeline",
    st1t: "Load & normalize", st1: "Audio is decoded to mono and normalized to [-1, 1].",
    st2t: "Spectral analysis", st2: "Windowed FFT, spectrogram, and band energy.",
    st3t: "Filter design", st3: "Cascaded Butterworth IIR and windowed-sinc FIR low-pass.",
    st4t: "Filtering & evaluation", st4: "Estimate SNR (quietest frames) and RMSE vs original.",
    st_proc: "Processing audio...", st_done: "Processing complete."
  },
  zh: {
    logo: "AUDIVIUM", nav_home: "首页", nav_try: "试用", nav_flow: "流程", nav_result: "结果", nav_eval: "评估",
    hero_title: "使用数字低通滤波器消除音频噪声",
    hero_lead: "通过 FFT 和语谱图分析音频，并使用巴特沃斯 IIR 与窗函数 FIR 低通滤波器处理。",
    btn_try: "试用你的音频", btn_flow: "查看流程", wave_cap: "原始录音波形（前 30 秒）。",
    f_fs: "采样率", f_dur: "时长", f_n: "采样点数", f_cut: "截止频率",
    try_h: "试用你的音频",
    try_p: "上传音频（WAV、MP3、M4A 等浏览器支持格式），最长截取 60 秒。",
    drop: "选择音频文件或拖放到此处", l_cut: "截止频率:", l_ord: "巴特沃斯 IIR 阶数:", l_tap: "FIR 抽头数:", l_win: "FIR 窗函数",
    h_listen: "试听与保存", b_play0: "播放原声", b_play1: "播放 Butterworth IIR", b_play2: "播放 FIR 窗", b_stop: "停止", b_save: "下载滤波结果 (.wav)",
    h_eval: "评估", th_metric: "指标", m_snr: "估计 SNR (dB)", m_rmse: "相对原声 RMSE",
    s_ori: "原声", s_iir: "Butterworth IIR", s_fir: "FIR 窗",
    h_time: "时域波形", h_spec: "频谱", h_sg: "语谱图",
    flow_h: "处理流程",
    st1t: "加载与归一化", st1: "解码为单声道并归一化至 [-1, 1]。",
    st2t: "频谱分析", st2: "加窗 FFT、语谱图与频带能量。",
    st3t: "滤波器设计", st3: "级联 Butterworth IIR 与加窗 sinc FIR 低通。",
    st4t: "滤波与评估", st4: "计算 SNR 估计与相对原声的 RMSE。",
    st_proc: "正在处理音频...", st_done: "处理完成。"
  }
};

let curLang = DEFAULT_LANG;
let lastMetrics = null;

const $ = (id) => document.getElementById(id);
const drop = $("drop"), fin = $("f"), st = $("st"), res = $("res");
const cut = $("cut"), ord = $("ord"), tap = $("tap"), win = $("win");
const oc = $("oc"), oo = $("oo"), ot = $("ot");

let audioCtx = null, curSrc = null;
const sig = { fs: 48000, raw: null, iir: null, fir: null };

function normalizeLang(lang) {
  if (!lang) return null;
  const code = String(lang).toLowerCase().split("-")[0];
  return Object.prototype.hasOwnProperty.call(I18N, code) ? code : null;
}

function renderMetricsTable() {
  if (!lastMetrics) return;
  const t = I18N[curLang];
  const { snr0, snr1, snr2, rmse1, rmse2 } = lastMetrics;
  $("mt").innerHTML = `
    <tr><td>${t.m_snr}</td><td class="n">${snr0.toFixed(1)}</td><td class="n">${snr1.toFixed(1)}</td><td class="n">${snr2.toFixed(1)}</td></tr>
    <tr><td>${t.m_rmse}</td><td class="n">0.0000</td><td class="n">${rmse1.toFixed(4)}</td><td class="n">${rmse2.toFixed(4)}</td></tr>
  `;
}

function setLang(lang, persist = true) {
  curLang = normalizeLang(lang) || DEFAULT_LANG;
  if (persist) {
    try { localStorage.setItem(STORAGE_KEY, curLang); } catch {}
  }
  document.documentElement.lang = curLang === "zh" ? "zh-CN" : curLang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const k = el.dataset.i18n;
    if (I18N[curLang][k]) el.textContent = I18N[curLang][k];
  });
  document.querySelectorAll(".lang button").forEach((b) => {
    const active = b.dataset.lang === curLang;
    b.classList.toggle("on", active);
    b.setAttribute("aria-pressed", String(active));
  });
  renderMetricsTable();
}

function resolveInitialLang() {
  const queryLang = normalizeLang(new URLSearchParams(window.location.search).get("lang"));
  if (queryLang) return queryLang;

  try {
    const saved = normalizeLang(localStorage.getItem(STORAGE_KEY));
    if (saved) return saved;
  } catch {}

  const browserLang = normalizeLang(navigator.language);
  return browserLang || DEFAULT_LANG;
}

document.querySelectorAll(".lang button").forEach((b) => {
  b.addEventListener("click", () => setLang(b.dataset.lang, true));
});

function updateOutputs() {
  oc.textContent = cut.value;
  oo.textContent = ord.value;
  ot.textContent = tap.value;
}
[cut, ord, tap].forEach((el) => {
  el.addEventListener("input", () => {
    updateOutputs();
    if (sig.raw) runPipeline();
  });
});
win.addEventListener("change", () => {
  if (sig.raw) runPipeline();
});

["dragenter", "dragover"].forEach((ev) => {
  drop.addEventListener(ev, (e) => {
    e.preventDefault();
    drop.classList.add("on");
  });
});
["dragleave", "drop"].forEach((ev) => {
  drop.addEventListener(ev, (e) => {
    e.preventDefault();
    drop.classList.remove("on");
  });
});
drop.addEventListener("drop", (e) => {
  if (e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0]);
});
fin.addEventListener("change", () => {
  if (fin.files[0]) handleFile(fin.files[0]);
});

async function handleFile(file) {
  $("fname").textContent = file.name;
  st.textContent = I18N[curLang].st_proc;
  audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
  const arr = await file.arrayBuffer();
  const decoded = await audioCtx.decodeAudioData(arr);
  const maxLen = Math.min(decoded.length, decoded.sampleRate * 60);
  const mono = new Float32Array(maxLen);
  for (let ch = 0; ch < decoded.numberOfChannels; ch++) {
    const data = decoded.getChannelData(ch);
    for (let i = 0; i < maxLen; i++) mono[i] += data[i] / decoded.numberOfChannels;
  }
  let peak = 1e-9;
  for (let i = 0; i < maxLen; i++) {
    const a = Math.abs(mono[i]);
    if (a > peak) peak = a;
  }
  for (let i = 0; i < maxLen; i++) mono[i] /= peak;

  sig.fs = decoded.sampleRate;
  sig.raw = mono;
  runPipeline();
}

function windowCoeff(type, N) {
  const w = new Float32Array(N);
  for (let n = 0; n < N; n++) {
    const p = (2 * Math.PI * n) / (N - 1);
    if (type === "hamming") w[n] = 0.54 - 0.46 * Math.cos(p);
    else if (type === "blackman") w[n] = 0.42 - 0.5 * Math.cos(p) + 0.08 * Math.cos(2 * p);
    else w[n] = 0.5 * (1 - Math.cos(p));
  }
  return w;
}

function designFIR(fc, fs, taps, type) {
  const M = taps % 2 === 0 ? taps + 1 : taps;
  const ft = Math.min(fc / fs, 0.49);
  const mid = (M - 1) / 2;
  const winArr = windowCoeff(type, M);
  const h = new Float32Array(M);
  let sum = 0;
  for (let n = 0; n < M; n++) {
    const k = n - mid;
    const sinc = k === 0 ? 2 * ft : Math.sin(2 * Math.PI * ft * k) / (Math.PI * k);
    h[n] = sinc * winArr[n];
    sum += h[n];
  }
  for (let n = 0; n < M; n++) h[n] /= sum;
  return h;
}

function applyFIR(x, h) {
  const N = x.length, M = h.length, y = new Float32Array(N);
  for (let n = 0; n < N; n++) {
    let acc = 0;
    const maxK = Math.min(M, n + 1);
    for (let k = 0; k < maxK; k++) acc += h[k] * x[n - k];
    y[n] = acc;
  }
  return y;
}

function applyButterworth(x, fc, fs, order) {
  const sections = Math.max(1, Math.floor(order / 2));
  const wc = Math.tan(Math.PI * Math.min(fc / fs, 0.45));
  let cur = Float32Array.from(x);
  for (let s = 0; s < sections; s++) {
    const angle = Math.PI * (2 * s + 1) / (2 * order);
    const q = 1 / (2 * Math.cos(angle));
    const k = wc * wc;
    const norm = 1 / (1 + wc / q + k);
    const b0 = k * norm, b1 = 2 * b0, b2 = b0;
    const a1 = 2 * (k - 1) * norm, a2 = (1 - wc / q + k) * norm;
    const out = new Float32Array(cur.length);
    let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
    for (let i = 0; i < cur.length; i++) {
      const x0 = cur[i];
      const y0 = b0 * x0 + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2;
      out[i] = y0; x2 = x1; x1 = x0; y2 = y1; y1 = y0;
    }
    cur = out;
  }
  return cur;
}

function rmse(a, b) {
  let s = 0;
  for (let i = 0; i < a.length; i++) {
    const d = a[i] - b[i];
    s += d * d;
  }
  return Math.sqrt(s / a.length);
}

function estSNR(x) {
  const frame = 1024, energies = [];
  for (let i = 0; i + frame <= x.length; i += frame) {
    let e = 0;
    for (let j = 0; j < frame; j++) e += x[i + j] * x[i + j];
    energies.push(e / frame);
  }
  if (!energies.length) return 0;
  energies.sort((a, b) => a - b);
  const qCount = Math.max(1, Math.floor(energies.length * 0.15));
  const noise = energies.slice(0, qCount).reduce((a, b) => a + b, 0) / qCount + 1e-12;
  const sigE = energies.reduce((a, b) => a + b, 0) / energies.length + 1e-12;
  return 10 * Math.log10(sigE / noise);
}

function runPipeline() {
  const fc = Number(cut.value), order = Number(ord.value), taps = Number(tap.value), wType = win.value;
  sig.iir = applyButterworth(sig.raw, fc, sig.fs, order);
  const h = designFIR(fc, sig.fs, taps, wType);
  sig.fir = applyFIR(sig.raw, h);

  lastMetrics = {
    snr0: estSNR(sig.raw),
    snr1: estSNR(sig.iir),
    snr2: estSNR(sig.fir),
    rmse1: rmse(sig.raw, sig.iir),
    rmse2: rmse(sig.raw, sig.fir)
  };
  renderMetricsTable();

  drawWaveform();
  drawSpectrum(fc);
  drawSpectrogram($("g0"), sig.raw);
  drawSpectrogram($("g1"), sig.iir);
  drawSpectrogram($("g2"), sig.fir);

  $("nav-hasil").hidden = false;
  $("nav-evaluasi").hidden = false;
  res.hidden = false;
  st.textContent = I18N[curLang].st_done;
}

function drawWaveform() {
  const c = $("cw"), ctx = c.getContext("2d"), W = c.width, H = c.height;
  ctx.clearRect(0, 0, W, H);
  const series = [
    { data: sig.raw, color: "#FFB45E" },
    { data: sig.iir, color: "#A084FF" },
    { data: sig.fir, color: "#3DDBC4" }
  ];
  const step = Math.max(1, Math.floor(sig.raw.length / W));
  series.forEach((s) => {
    ctx.beginPath();
    ctx.strokeStyle = s.color;
    ctx.lineWidth = 1.5;
    for (let x = 0; x < W; x++) {
      const v = s.data[Math.min(s.data.length - 1, x * step)];
      const y = (0.5 - v * 0.45) * H;
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
  });
}

function magSpectrum(x, N = 2048) {
  const out = new Float32Array(N / 2);
  const start = Math.max(0, Math.floor(x.length / 2) - N / 2);
  for (let k = 0; k < N / 2; k++) {
    let re = 0, im = 0;
    for (let n = 0; n < N; n++) {
      const s = x[start + n] || 0;
      const ph = (2 * Math.PI * k * n) / N;
      re += s * Math.cos(ph); im -= s * Math.sin(ph);
    }
    out[k] = 20 * Math.log10(Math.hypot(re, im) / N + 1e-7);
  }
  return out;
}

function drawSpectrum(fc) {
  const c = $("cs"), ctx = c.getContext("2d"), W = c.width, H = c.height;
  ctx.clearRect(0, 0, W, H);
  const s0 = magSpectrum(sig.raw), s1 = magSpectrum(sig.iir), s2 = magSpectrum(sig.fir);
  const maxFreq = Math.min(sig.fs / 2, 22000);
  const drawCurve = (arr, color) => {
    ctx.beginPath(); ctx.strokeStyle = color; ctx.lineWidth = 2;
    for (let x = 0; x < W; x++) {
      const f = (x / W) * maxFreq;
      const idx = Math.min(arr.length - 1, Math.floor((f / (sig.fs / 2)) * arr.length));
      const norm = Math.max(0, Math.min(1, (arr[idx] + 90) / 90));
      const y = (1 - norm) * (H - 24) + 12;
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
  };
  drawCurve(s0, "#FFB45E");
  drawCurve(s1, "#A084FF");
  drawCurve(s2, "#3DDBC4");

  const cx = (fc / maxFreq) * W;
  ctx.save(); ctx.setLineDash([6, 6]); ctx.strokeStyle = "#fff";
  ctx.beginPath(); ctx.moveTo(cx, 0); ctx.lineTo(cx, H); ctx.stroke();
  ctx.restore();
}

function drawSpectrogram(canvas, x) {
  const ctx = canvas.getContext("2d"), W = canvas.width, H = canvas.height;
  ctx.clearRect(0, 0, W, H);
  const fft = 256, hop = Math.max(fft, Math.floor(x.length / W));
  for (let col = 0; col < W; col++) {
    const base = col * hop;
    for (let row = 0; row < H; row++) {
      const k = Math.floor((1 - row / H) * (fft / 2));
      let re = 0, im = 0;
      for (let n = 0; n < fft; n += 4) {
        const s = x[base + n] || 0;
        const ph = (2 * Math.PI * k * n) / fft;
        re += s * Math.cos(ph); im -= s * Math.sin(ph);
      }
      const db = 20 * Math.log10(Math.hypot(re, im) / (fft / 4) + 1e-6);
      const t = Math.max(0, Math.min(1, (db + 65) / 65));
      ctx.fillStyle = `rgb(${Math.round(108 * t)},${Math.round(219 * t * t)},${Math.round(255 * t)})`;
      ctx.fillRect(col, row, 1, 1);
    }
  }
}

function stopAudio() {
  if (curSrc) {
    try { curSrc.stop(); } catch {}
    curSrc = null;
  }
}
function playArr(arr) {
  if (!arr || !audioCtx) return;
  stopAudio();
  const buf = audioCtx.createBuffer(1, arr.length, sig.fs);
  buf.copyToChannel(arr, 0);
  const src = audioCtx.createBufferSource();
  src.buffer = buf;
  src.connect(audioCtx.destination);
  src.start();
  curSrc = src;
}
document.querySelectorAll("[data-k]").forEach((b) => {
  b.addEventListener("click", () => {
    const k = Number(b.dataset.k);
    playArr(k === 0 ? sig.raw : k === 1 ? sig.iir : sig.fir);
  });
});
$("stp").addEventListener("click", stopAudio);

function encodeWAV(samples, sampleRate) {
  const buffer = new ArrayBuffer(44 + samples.length * 2);
  const view = new DataView(buffer);
  const writeStr = (o, s) => {
    for (let i = 0; i < s.length; i++) view.setUint8(o + i, s.charCodeAt(i));
  };
  writeStr(0, "RIFF"); view.setUint32(4, 36 + samples.length * 2, true);
  writeStr(8, "WAVE"); writeStr(12, "fmt "); view.setUint32(16, 16, true);
  view.setUint16(20, 1, true); view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true); view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true); view.setUint16(34, 16, true);
  writeStr(36, "data"); view.setUint32(40, samples.length * 2, true);
  for (let i = 0; i < samples.length; i++) {
    const s = Math.max(-1, Math.min(1, samples[i]));
    view.setInt16(44 + i * 2, s < 0 ? s * 0x8000 : s * 0x7FFF, true);
  }
  return new Blob([buffer], { type: "audio/wav" });
}

$("dl").addEventListener("click", () => {
  const target = sig.fir || sig.iir;
  if (!target) return;
  const blob = encodeWAV(target, sig.fs);
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `audivia_lpf_${cut.value}Hz.wav`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
});

updateOutputs();
setLang(resolveInitialLang(), false);