// On-device pose estimation with MediaPipe Tasks Vision (runs in the browser; no upload).
// Self-hosted copy of @mediapipe/tasks-vision 1.2.3 and the pose model (see vendor/mediapipe/README.md)
const BASE = new URL('../vendor/mediapipe/', import.meta.url).href;
const MODEL = `${BASE}pose_landmarker_full.task`;

let landmarkerPromise = null;

export function loadLandmarker() {
  if (!landmarkerPromise) {
    landmarkerPromise = (async () => {
      const vision = await import(`${BASE}vision_bundle.mjs`);
      const fileset = await vision.FilesetResolver.forVisionTasks(`${BASE}wasm`);
      const make = (delegate) =>
        vision.PoseLandmarker.createFromOptions(fileset, {
          baseOptions: { modelAssetPath: MODEL, delegate },
          runningMode: 'IMAGE',
          numPoses: 1,
        });
      try {
        return await make('GPU');
      } catch {
        return await make('CPU');
      }
    })().catch((e) => {
      landmarkerPromise = null;
      throw e;
    });
  }
  return landmarkerPromise;
}

/** Detect pose on a canvas/image/video element. Returns landmarks array or null. */
export async function detectPose(source) {
  const lm = await loadLandmarker();
  const res = lm.detect(source);
  return res.landmarks?.[0] || null;
}

// Body connections for drawing the skeleton
const LINES = [
  [11, 12], [11, 13], [13, 15], [12, 14], [14, 16], [11, 23], [12, 24], [23, 24],
  [23, 25], [25, 27], [24, 26], [26, 28], [27, 31], [28, 32], [7, 11], [8, 12],
];

export function drawSkeleton(ctx, lm, w, h, view) {
  ctx.lineWidth = Math.max(2, w / 200);
  ctx.strokeStyle = 'rgba(0, 220, 180, 0.9)';
  for (const [a, b] of LINES) {
    if ((lm[a].visibility ?? 1) < 0.3 || (lm[b].visibility ?? 1) < 0.3) continue;
    ctx.beginPath();
    ctx.moveTo(lm[a].x * w, lm[a].y * h);
    ctx.lineTo(lm[b].x * w, lm[b].y * h);
    ctx.stroke();
  }
  ctx.fillStyle = '#ff7a1a';
  for (const i of [7, 8, 11, 12, 23, 24, 25, 26, 27, 28]) {
    if ((lm[i].visibility ?? 1) < 0.3) continue;
    ctx.beginPath();
    ctx.arc(lm[i].x * w, lm[i].y * h, Math.max(3, w / 120), 0, Math.PI * 2);
    ctx.fill();
  }
  // Reference lines
  ctx.setLineDash([6, 6]);
  ctx.strokeStyle = 'rgba(255,255,255,0.8)';
  ctx.lineWidth = Math.max(1, w / 400);
  if (view === 'front') {
    for (const [a, b] of [[11, 12], [23, 24]]) {
      const y = ((lm[a].y + lm[b].y) / 2) * h;
      ctx.beginPath();
      ctx.moveTo(Math.min(lm[a].x, lm[b].x) * w - w * 0.08, y);
      ctx.lineTo(Math.max(lm[a].x, lm[b].x) * w + w * 0.08, y);
      ctx.stroke();
    }
  } else {
    const ankle = (lm[27].visibility ?? 1) > (lm[28].visibility ?? 1) ? lm[27] : lm[28];
    ctx.beginPath();
    ctx.moveTo(ankle.x * w, 0);
    ctx.lineTo(ankle.x * w, h);
    ctx.stroke();
  }
  ctx.setLineDash([]);
}
