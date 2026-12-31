/**
 * Bếp Wiki — TinyASR (Telegram) Browser Adapter (v2.11.0)
 *
 * Cấu trúc:
 * - Engine WASM: `./tinyasr/tinyasr-relaxed.wasm` (~861 KB, chạy trên Web Worker `./tinyasr-worker.js`).
 * - Gói model (tải 1 chạm vào Cache Storage `bep-wiki-tinyasr-v1`):
 *   1. `models/vi.tzf.gz` (~35 MB)
 *   2. `models/silero_vad.onnx.gz` (~1.85 MB)
 * - Hỗ trợ hiện chữ TRỰC QUAN theo thời gian thực khi đang nói (chụp PCM 16 kHz định kỳ mỗi ~2.2s gửi sang Worker).
 */
(function (root) {
  "use strict";

  const DEMO_URL = "https://dkaraush.github.io/tinyasr/web/";
  const REPO_URL = "https://github.com/dkaraush/tinyasr";
  const MODEL_URL = "https://huggingface.co/TelegramMessenger/TinyASR/resolve/main/models/vi.tzf.gz";
  const VAD_URL = "https://huggingface.co/TelegramMessenger/TinyASR/resolve/main/models/silero_vad.onnx.gz";
  const HF_VI_MODEL = "TelegramMessenger/TinyASR (models/vi.tzf.gz + models/silero_vad.onnx.gz)";
  const LOCAL_BASE = "./tinyasr";
  const CACHE_NAME = "bep-wiki-tinyasr-v1";
  const APPROX_MODEL_BYTES = 35 * 1024 * 1024;
  const APPROX_VAD_BYTES = 1.9 * 1024 * 1024;
  const TARGET_RATE = 16000;

  let _worker = null;
  let _mediaStream = null;
  let _audioCtx = null;
  let _sourceNode = null;
  let _processorNode = null;
  let _pcmChunks = [];
  let _totalSamples = 0;
  let _inputRate = 48000;
  let _recording = false;
  let _liveTimer = null;
  let _workerBusy = false;

  async function isUrlCached(url) {
    if (typeof caches === "undefined") return false;
    try {
      const cache = await caches.open(CACHE_NAME);
      const hit = await cache.match(url);
      return !!hit;
    } catch (_) {
      return false;
    }
  }

  async function isModelCached() {
    const [viOk, vadOk] = await Promise.all([isUrlCached(MODEL_URL), isUrlCached(VAD_URL)]);
    return viOk && vadOk;
  }

  async function probeLocalFiles() {
    const [viCached, vadCached] = await Promise.all([isUrlCached(MODEL_URL), isUrlCached(VAD_URL)]);
    if (typeof fetch !== "function") {
      return {
        ready: false,
        wasmFound: false,
        modelFound: false,
        vadFound: false,
        cachedModel: viCached || vadCached,
        reason: "Không có fetch",
      };
    }
    const check = async (path) => {
      try {
        const res = await fetch(path, { method: "HEAD", cache: "no-store" });
        return !!(res && res.ok);
      } catch (_) {
        return false;
      }
    };
    const [relaxedOk, stdOk, modelLocal, vadLocal] = await Promise.all([
      check(`${LOCAL_BASE}/tinyasr-relaxed.wasm`),
      check(`${LOCAL_BASE}/tinyasr.wasm`),
      check(`${LOCAL_BASE}/vi.tzf.gz`),
      check(`${LOCAL_BASE}/silero_vad.onnx.gz`),
    ]);
    const wasmFound = relaxedOk || stdOk;
    const modelFound = modelLocal || viCached;
    const vadFound = vadLocal || vadCached;
    return {
      ready: wasmFound && modelFound && vadFound,
      wasmFound,
      modelFound,
      vadFound,
      cachedModel: viCached || vadCached,
      cachedFull: viCached && vadCached,
      wasmPath: relaxedOk ? `${LOCAL_BASE}/tinyasr-relaxed.wasm` : `${LOCAL_BASE}/tinyasr.wasm`,
      modelPath: modelLocal ? `${LOCAL_BASE}/vi.tzf.gz` : MODEL_URL,
      vadPath: vadLocal ? `${LOCAL_BASE}/silero_vad.onnx.gz` : VAD_URL,
    };
  }

  async function fetchAndCacheFile(cache, url, approxBytes, onChunk, abortSignal) {
    const res = await fetch(url, { method: "GET", mode: "cors", signal: abortSignal });
    if (!res || !res.ok) {
      throw new Error(`Không tải được ${url.split("/").pop()} (mã ${res ? res.status : "?"}).`);
    }
    const total = Number(res.headers.get("content-length")) || approxBytes;
    let blob;
    if (res.body && typeof res.body.getReader === "function") {
      const reader = res.body.getReader();
      const chunks = [];
      let received = 0;
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        if (value) {
          chunks.push(value);
          received += value.byteLength;
          if (typeof onChunk === "function") onChunk(received, total);
        }
      }
      blob = new Blob(chunks, { type: res.headers.get("content-type") || "application/gzip" });
    } else {
      blob = await res.blob();
      if (typeof onChunk === "function") onChunk(blob.size, blob.size);
    }
    await cache.put(
      url,
      new Response(blob, {
        status: 200,
        headers: { "Content-Type": "application/gzip" },
      })
    );
    return blob.size;
  }

  async function downloadModelWithProgress(onProgress, abortSignal) {
    if (typeof caches === "undefined" || typeof fetch !== "function") {
      throw new Error("Trình duyệt không hỗ trợ lưu trữ ngoại tuyến (Cache Storage).");
    }
    const cache = await caches.open(CACHE_NAME);
    const totalEst = APPROX_MODEL_BYTES + APPROX_VAD_BYTES;

    const vadBytes = await fetchAndCacheFile(
      cache,
      VAD_URL,
      APPROX_VAD_BYTES,
      (got) => {
        if (typeof onProgress === "function") {
          const pct = Math.min(99, Math.round((got / totalEst) * 100));
          onProgress({ received: got, total: totalEst, pct, file: "silero_vad.onnx.gz" });
        }
      },
      abortSignal
    );

    const viBytes = await fetchAndCacheFile(
      cache,
      MODEL_URL,
      APPROX_MODEL_BYTES,
      (got, fileTotal) => {
        if (typeof onProgress === "function") {
          const overallTotal = vadBytes + fileTotal;
          const received = vadBytes + got;
          const pct = Math.min(99, Math.round((received / overallTotal) * 100));
          onProgress({ received, total: overallTotal, pct, file: "vi.tzf.gz" });
        }
      },
      abortSignal
    );

    const sizeBytes = vadBytes + viBytes;
    if (typeof onProgress === "function") {
      onProgress({ received: sizeBytes, total: sizeBytes, pct: 100, file: "hoàn tất" });
    }
    return { sizeBytes, cacheName: CACHE_NAME };
  }

  async function removeCachedModel() {
    if (_worker) {
      _worker.terminate();
      _worker = null;
    }
    if (typeof caches === "undefined") return false;
    try {
      return await caches.delete(CACHE_NAME);
    } catch (_) {
      return false;
    }
  }

  function ensureWorker() {
    if (!_worker) {
      _worker = new Worker("./tinyasr-worker.js");
    }
    return _worker;
  }

  function mergeAndResampleTo16k(chunks, totalLen, srcRate, maxSeconds) {
    if (!totalLen) return new Float32Array(0);
    const maxSrcSamples = maxSeconds ? Math.floor(srcRate * maxSeconds) : totalLen;
    const merged = new Float32Array(totalLen);
    let offset = 0;
    for (const c of chunks) {
      merged.set(c, offset);
      offset += c.length;
    }
    const slice = totalLen > maxSrcSamples ? merged.subarray(totalLen - maxSrcSamples) : merged;
    if (srcRate === TARGET_RATE) return slice.slice();
    const ratio = srcRate / TARGET_RATE;
    const outLen = Math.max(1, Math.floor(slice.length / ratio));
    const out = new Float32Array(outLen);
    for (let i = 0; i < outLen; i++) {
      const idx = i * ratio;
      const i0 = Math.floor(idx);
      const i1 = Math.min(slice.length - 1, i0 + 1);
      const frac = idx - i0;
      out[i] = slice[i0] * (1 - frac) + slice[i1] * frac;
    }
    return out;
  }

  function transcribePcmInWorker(pcm, onStatus) {
    return new Promise((resolve, reject) => {
      const w = ensureWorker();
      _workerBusy = true;
      const onMsg = (event) => {
        const msg = event.data || {};
        if (msg.type === "status") {
          if (typeof onStatus === "function") onStatus(msg.message);
          return;
        }
        if (msg.type === "result") {
          cleanup();
          resolve(msg.text || "");
        } else if (msg.type === "error") {
          cleanup();
          reject(new Error(msg.message || "Lỗi TinyASR worker."));
        }
      };
      const onErr = (err) => {
        cleanup();
        reject(new Error(err?.message || "Lỗi worker không xác định."));
      };
      const cleanup = () => {
        _workerBusy = false;
        w.removeEventListener("message", onMsg);
        w.removeEventListener("error", onErr);
      };
      w.addEventListener("message", onMsg);
      w.addEventListener("error", onErr);
      w.postMessage({ type: "transcribe", pcm }, [pcm.buffer]);
    });
  }

  async function startRecording(onLiveText, onStatus) {
    if (_recording) return false;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      throw new Error("Trình duyệt không hỗ trợ ghi âm micro.");
    }
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) throw new Error("Trình duyệt không hỗ trợ AudioContext.");

    _mediaStream = await navigator.mediaDevices.getUserMedia({
      audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true },
    });
    _audioCtx = new AudioCtx();
    _inputRate = _audioCtx.sampleRate || 48000;
    _pcmChunks = [];
    _totalSamples = 0;

    _sourceNode = _audioCtx.createMediaStreamSource(_mediaStream);
    _processorNode = _audioCtx.createScriptProcessor(4096, 1, 1);
    _processorNode.onaudioprocess = (e) => {
      if (!_recording) return;
      const ch = e.inputBuffer.getChannelData(0);
      const copy = new Float32Array(ch.length);
      copy.set(ch);
      _pcmChunks.push(copy);
      _totalSamples += copy.length;
    };
    _sourceNode.connect(_processorNode);
    _processorNode.connect(_audioCtx.destination);
    _recording = true;

    // Làm nóng worker ngay khi bấm micro
    try {
      ensureWorker().postMessage({ type: "warmup" });
    } catch (_) {}

    // Giải mã tạm mỗi 2.2s để hiện chữ trực quan ngay trên ô nhập
    if (typeof onLiveText === "function") {
      _liveTimer = setInterval(async () => {
        if (!_recording || _workerBusy) return;
        if (_totalSamples < _inputRate * 0.8) return;
        const snapshot = mergeAndResampleTo16k(_pcmChunks, _totalSamples, _inputRate, 25);
        try {
          const text = await transcribePcmInWorker(snapshot, onStatus);
          if (_recording && text) onLiveText(text);
        } catch (_) {}
      }, 2200);
    }
    return true;
  }

  function isRecording() {
    return _recording;
  }

  async function stopAndTranscribe(onStatus) {
    if (!_recording) return "";
    _recording = false;
    if (_liveTimer) {
      clearInterval(_liveTimer);
      _liveTimer = null;
    }
    try {
      if (_processorNode) _processorNode.disconnect();
      if (_sourceNode) _sourceNode.disconnect();
    } catch (_) {}
    if (_mediaStream) {
      _mediaStream.getTracks().forEach((t) => t.stop());
      _mediaStream = null;
    }
    const finalChunks = _pcmChunks;
    const finalLen = _totalSamples;
    const finalRate = _inputRate;
    _pcmChunks = [];
    _totalSamples = 0;
    if (_audioCtx) {
      await _audioCtx.close().catch(() => {});
      _audioCtx = null;
    }

    // Chờ worker hoàn tất nhịp xem trước cuối nếu đang chạy
    let waited = 0;
    while (_workerBusy && waited < 6000) {
      await new Promise((r) => setTimeout(r, 80));
      waited += 80;
    }
    if (!finalLen) return "";
    if (typeof onStatus === "function") onStatus("Đang chốt bản chép lời cuối...");
    const pcm = mergeAndResampleTo16k(finalChunks, finalLen, finalRate, 0);
    return await transcribePcmInWorker(pcm, onStatus);
  }

  function openOfficialDemo() {
    if (typeof window !== "undefined") {
      window.open(DEMO_URL, "_blank", "noopener,noreferrer");
    }
  }

  const api = {
    DEMO_URL,
    REPO_URL,
    MODEL_URL,
    VAD_URL,
    HF_VI_MODEL,
    LOCAL_BASE,
    CACHE_NAME,
    isModelCached,
    probeLocalFiles,
    downloadModelWithProgress,
    removeCachedModel,
    startRecording,
    stopAndTranscribe,
    isRecording,
    openOfficialDemo,
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
  if (typeof window !== "undefined") {
    window.TinyASRAdapter = api;
  }
})(typeof window !== "undefined" ? window : globalThis);
