// AETHER · nhận diện bàn tay chạy nền (classic worker), để luồng chính rảnh cho camera và 3D.
// Tự đối chiếu GPU với CPU trên khung thật rồi giữ bộ nhận ra tay và nhanh hơn.
'use strict';
self.exports = {};
importScripts('./vision_bundle.js');
(() => { // phạm vi riêng: bundle khai báo nhiều tên ngắn ở mức toàn cục
const { FilesetResolver, HandLandmarker } = self.exports;
let make, lm = null, kind = '', probe = null, probeState = 'done', two = false, hands = 1;
let frames = 0, seen = 0, firstAt = 0, cpuOnly = 0, lastProbe = 0;
let ms = [], pms = [];
const med = (a) => { const s = [...a].sort((x, y) => x - y); return s.length ? s[s.length >> 1] : 0; };

function run(m, bmp) { const t0 = performance.now(); const r = m.detectForVideo(bmp, t0); return { r, ms: performance.now() - t0 }; }

function settle(d) {
  probeState = 'done';
  if (d === 'CPU' && probe) { lm.close(); lm = probe; kind = 'CPU'; ms = []; } else if (probe) probe.close();
  probe = null;
  postMessage({ type: 'settled', delegate: d });
}

function check(bmp, n) {
  if (kind !== 'GPU' || probeState === 'done') return;
  const g = med(ms.slice(-6));
  const slow = frames >= 8 && g > 45;
  if (n && frames >= 8 && !slow) return settle('GPU');
  const blind = !seen && performance.now() - firstAt > 1500;
  if (!slow && !blind) return;
  if (probeState === 'off') {
    probeState = 'loading';
    make('CPU').then((m) => { probe = m; pms = []; probeState = 'on'; }, () => { probeState = 'done'; });
    return;
  }
  if (probeState !== 'on' || (!n && performance.now() - lastProbe < 500)) return;
  const p = run(probe, bmp);
  lastProbe = performance.now();
  pms.push(p.ms);
  const c = p.r.landmarks.length;
  if (c && !n) { if (++cpuOnly >= 2) settle('CPU'); }
  else if (c && n && pms.length >= 5) settle(med(pms.slice(-4)) < g ? 'CPU' : 'GPU');
}

self.onmessage = async (e) => {
  const d = e.data;
  if (d.type === 'init') {
    try {
      const fs = await FilesetResolver.forVisionTasks(d.wasm);
      make = (delegate) => HandLandmarker.createFromOptions(fs, {
        baseOptions: { modelAssetPath: d.model, delegate }, runningMode: 'VIDEO', numHands: hands,
        minHandDetectionConfidence: 0.5, minHandPresenceConfidence: 0.5, minTrackingConfidence: 0.5,
      });
      two = d.two;
      if (d.delegate === 'CPU') { lm = await make('CPU'); kind = 'CPU'; }
      else {
        try { lm = await make('GPU'); kind = 'GPU'; probeState = d.delegate === 'GPU' ? 'done' : 'off'; }
        catch { lm = await make('CPU'); kind = 'CPU'; }
      }
      postMessage({ type: 'ready', delegate: kind });
    } catch (err) { postMessage({ type: 'fatal', error: String((err && err.message) || err) }); }
  } else if (d.type === 'two') { two = d.two; if (!two && hands === 2) { hands = 1; await lm.setOptions({ numHands: 1 }); } }
  else if (d.type === 'frame') {
    try {
      const { r, ms: took } = run(lm, d.bmp);
      if (!frames++) firstAt = performance.now();
      const n = r.landmarks.length;
      if (n) seen++;
      ms.push(took); if (ms.length > 30) ms.shift();
      postMessage({ type: 'result', id: d.id, landmarks: r.landmarks, handedness: r.handedness, ms: took, delegate: kind });
      check(d.bmp, n);
      // Dò hai tay tốn gần gấp đôi thời gian: chỉ bật khi máy đủ nhanh.
      if (two && hands === 1 && probeState === 'done' && ms.length >= 20 && med(ms) < 16) { hands = 2; ms = []; await lm.setOptions({ numHands: 2 }); }
      else if (hands === 2 && ms.length >= 20 && med(ms) > 40) { hands = 1; two = false; ms = []; await lm.setOptions({ numHands: 1 }); }
    } catch (err) { postMessage({ type: 'error', id: d.id, error: String((err && err.message) || err) }); }
    finally { d.bmp.close(); }
  }
};
})();
