/**
 * Bếp Wiki — TinyASR Dedicated Web Worker (v2.10.0)
 *
 * Chạy tinyasr-relaxed.wasm hoàn toàn trên luồng nền (Worker) để KHÔNG BAO GIỜ treo giao diện mobile.
 * Exports đã xác thực từ tinyasr-relaxed.wasm:
 *   memory, tinyasr_alloc, tinyasr_dealloc, tinyasr_load, tinyasr_free,
 *   tinyasr_file_new, tinyasr_file_push, tinyasr_file_finish, tinyasr_file_next, tinyasr_file_free
 */
"use strict";

const CACHE_NAME = "bep-wiki-tinyasr-v1";
const WASM_PATH = "./tinyasr/tinyasr-relaxed.wasm";
const MODEL_URL = "https://huggingface.co/TelegramMessenger/TinyASR/resolve/main/models/vi.tzf.gz";
const VAD_URL = "https://huggingface.co/TelegramMessenger/TinyASR/resolve/main/models/silero_vad.onnx.gz";

const textEncoder = new TextEncoder();
const textDecoder = new TextDecoder("utf-8");

let wasmExports = null;
let modelsPtr = 0;

function writeCString(str) {
  const bytes = textEncoder.encode(str + "\0");
  const ptr = wasmExports.tinyasr_alloc(bytes.length);
  if (!ptr) throw new Error("Không cấp phát được bộ nhớ WASM cho chuỗi.");
  new Uint8Array(wasmExports.memory.buffer, ptr, bytes.length).set(bytes);
  return { ptr, len: bytes.length };
}

function readCString(ptr) {
  if (!ptr) return "";
  const mem = new Uint8Array(wasmExports.memory.buffer);
  let end = ptr;
  while (end < mem.length && mem[end] !== 0) end++;
  return textDecoder.decode(mem.subarray(ptr, end));
}

function copyBytesToWasm(u8) {
  const ptr = wasmExports.tinyasr_alloc(u8.byteLength);
  if (!ptr) throw new Error(`Không cấp phát được ${u8.byteLength} byte trong WASM.`);
  new Uint8Array(wasmExports.memory.buffer, ptr, u8.byteLength).set(u8);
  return ptr;
}

async function gunzip(responseOrBlob) {
  if (typeof DecompressionStream !== "function") {
    throw new Error("Trình duyệt không hỗ trợ DecompressionStream('gzip').");
  }
  const stream = responseOrBlob.body
    ? responseOrBlob.body.pipeThrough(new DecompressionStream("gzip"))
    : new Blob([responseOrBlob]).stream().pipeThrough(new DecompressionStream("gzip"));
  return new Uint8Array(await new Response(stream).arrayBuffer());
}

async function loadAssetBytes(localPath, cacheUrl) {
  if (typeof caches !== "undefined") {
    try {
      const cache = await caches.open(CACHE_NAME);
      const hit = await cache.match(cacheUrl);
      if (hit) return await gunzip(hit);
    } catch (_) {}
  }
  try {
    const localRes = await fetch(localPath);
    if (localRes && localRes.ok) return await gunzip(localRes);
  } catch (_) {}
  throw new Error(`Chưa tìm thấy ${localPath} hoặc cache ${cacheUrl}.`);
}

function buildStubImports(module) {
  const imports = {};
  const needed = WebAssembly.Module.imports(module);
  for (const imp of needed) {
    if (!imports[imp.module]) imports[imp.module] = {};
    if (imp.kind === "function") {
      imports[imp.module][imp.name] = () => 0;
    }
  }
  return imports;
}

async function ensureModelsLoaded() {
  if (wasmExports && modelsPtr) return;

  self.postMessage({ type: "status", message: "Đang nạp engine TinyASR WASM..." });
  const wasmRes = await fetch(WASM_PATH);
  if (!wasmRes || !wasmRes.ok) {
    throw new Error("Không tải được ./tinyasr/tinyasr-relaxed.wasm.");
  }
  const wasmBuf = await wasmRes.arrayBuffer();
  const module = await WebAssembly.compile(wasmBuf);
  const instance = await WebAssembly.instantiate(module, buildStubImports(module));
  wasmExports = instance.exports;

  self.postMessage({ type: "status", message: "Đang giải nén model tiếng Việt + Silero VAD..." });
  const [asrBytes, vadBytes] = await Promise.all([
    loadAssetBytes("./tinyasr/vi.tzf.gz", MODEL_URL),
    loadAssetBytes("./tinyasr/silero_vad.onnx.gz", VAD_URL),
  ]);

  self.postMessage({ type: "status", message: "Đang khởi tạo mô hình trên bộ nhớ nền..." });
  const asrPtr = copyBytesToWasm(asrBytes);
  const vadPtr = copyBytesToWasm(vadBytes);
  const errCap = 512;
  const errPtr = wasmExports.tinyasr_alloc(errCap);
  new Uint8Array(wasmExports.memory.buffer, errPtr, errCap).fill(0);

  try {
    modelsPtr = wasmExports.tinyasr_load(asrPtr, asrBytes.byteLength, vadPtr, vadBytes.byteLength, errPtr, errCap);
    if (!modelsPtr) {
      const errMsg = readCString(errPtr) || "tinyasr_load trả về null.";
      throw new Error(errMsg);
    }
  } finally {
    wasmExports.tinyasr_dealloc(asrPtr, asrBytes.byteLength);
    wasmExports.tinyasr_dealloc(vadPtr, vadBytes.byteLength);
    wasmExports.tinyasr_dealloc(errPtr, errCap);
  }

  self.postMessage({ type: "ready" });
}

function transcribePcm16k(pcm) {
  const errCap = 512;
  const errPtr = wasmExports.tinyasr_alloc(errCap);
  new Uint8Array(wasmExports.memory.buffer, errPtr, errCap).fill(0);
  const lang = writeCString("vi");
  let filePtr = 0;

  try {
    filePtr = wasmExports.tinyasr_file_new(modelsPtr, lang.ptr, 4, errPtr, errCap);
    if (!filePtr) {
      const errMsg = readCString(errPtr) || "tinyasr_file_new thất bại.";
      throw new Error(errMsg);
    }

    const byteLen = pcm.byteLength;
    const pcmPtr = wasmExports.tinyasr_alloc(byteLen);
    if (!pcmPtr) throw new Error("Không cấp phát được bộ nhớ cho audio PCM.");
    try {
      new Float32Array(wasmExports.memory.buffer, pcmPtr, pcm.length).set(pcm);
      wasmExports.tinyasr_file_push(filePtr, pcmPtr, pcm.length);
    } finally {
      wasmExports.tinyasr_dealloc(pcmPtr, byteLen);
    }

    wasmExports.tinyasr_file_finish(filePtr);

    const parts = [];
    while (true) {
      const jsonPtr = wasmExports.tinyasr_file_next(filePtr);
      if (!jsonPtr) break;
      const raw = readCString(jsonPtr);
      if (!raw) continue;
      try {
        const words = JSON.parse(raw);
        if (Array.isArray(words)) {
          for (const w of words) {
            const t = String(w.text || "");
            if (!t) continue;
            if (parts.length > 0 && !w.join) parts.push(" ");
            parts.push(t);
          }
        }
      } catch (_) {
        parts.push(raw);
      }
    }
    return parts.join("").replace(/\s+/g, " ").trim();
  } finally {
    if (filePtr) wasmExports.tinyasr_file_free(filePtr);
    wasmExports.tinyasr_dealloc(lang.ptr, lang.len);
    wasmExports.tinyasr_dealloc(errPtr, errCap);
  }
}

self.onmessage = async (event) => {
  const data = event.data || {};
  try {
    if (data.type === "warmup") {
      await ensureModelsLoaded();
      return;
    }
    if (data.type === "transcribe") {
      await ensureModelsLoaded();
      self.postMessage({ type: "status", message: "Đang chép lời offline bằng TinyASR..." });
      const pcm = data.pcm instanceof Float32Array ? data.pcm : new Float32Array(data.pcm || []);
      if (!pcm.length) {
        self.postMessage({ type: "result", text: "" });
        return;
      }
      const text = transcribePcm16k(pcm);
      self.postMessage({ type: "result", text });
    }
  } catch (err) {
    self.postMessage({ type: "error", message: err?.message || String(err) });
  }
};
