/* Runs the Kokoro AI voice off the main thread, so the page never freezes while audio is generated. */
import { KokoroTTS } from "https://cdn.jsdelivr.net/npm/kokoro-js@1.2.1/+esm";
let tts = null, loading = null;
const load = () => loading || (loading = KokoroTTS.from_pretrained("onnx-community/Kokoro-82M-v1.0-ONNX", { dtype: "q8", device: "wasm" }).then((t) => (tts = t)));
const queue = []; let busy = false;
const pump = async () => {
  if (busy || !queue.length) return; busy = true;
  const { id, text, voice, speed } = queue.shift();
  try { await load(); const a = await tts.generate(text, { voice, speed }); self.postMessage({ id, blob: a.toBlob() }); }
  catch (e) { self.postMessage({ id, error: String(e && e.message || e) }); }
  busy = false; pump();
};
self.onmessage = (ev) => {
  if (ev.data.type === "load") { load().then(() => self.postMessage({ type: "ready" })).catch((e) => self.postMessage({ type: "fail", error: String(e) })); return; }
  queue.push(ev.data); pump();
};
