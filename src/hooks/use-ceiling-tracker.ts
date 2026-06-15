import { useEffect, useMemo, useRef } from "react";
import { useARStore } from "@/store/ar-store";

type TrackerOptions = {
  videoRef: React.RefObject<HTMLVideoElement | null>;
  enabled: boolean;
};

type FrameSignature = {
  brightness: number;
  left: number;
  right: number;
  top: number;
  bottom: number;
};

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

function analyzeFrame(ctx: CanvasRenderingContext2D): {
  ceilingX: number;
  ceilingY: number;
  confidence: number;
  signature: FrameSignature;
} {
  const sampleW = 96;
  const sampleH = 64;
  ctx.drawImage(ctx.canvas, 0, 0);
  const frame = ctx.getImageData(0, 0, sampleW, sampleH).data;

  let bestScore = -Infinity;
  let bestX = 0.5;
  let bestY = 0.28;
  let ceilingPixels = 0;
  let totalBrightness = 0;
  let left = 0;
  let right = 0;
  let top = 0;
  let bottom = 0;

  for (let y = 0; y < sampleH * 0.62; y += 1) {
    for (let x = 0; x < sampleW; x += 1) {
      const idx = (y * sampleW + x) * 4;
      const r = frame[idx];
      const g = frame[idx + 1];
      const b = frame[idx + 2];
      const brightness = (r + g + b) / 3;
      const saturation = Math.max(r, g, b) - Math.min(r, g, b);
      totalBrightness += brightness;
      if (x < sampleW / 2) left += brightness;
      else right += brightness;
      if (y < sampleH / 2) top += brightness;
      else bottom += brightness;

      const yBias = 1 - Math.abs(y / sampleH - 0.28);
      const ceilingScore = brightness * 0.7 - saturation * 1.25 + yBias * 72;
      if (ceilingScore > bestScore) {
        bestScore = ceilingScore;
        bestX = x / sampleW;
        bestY = y / sampleH;
      }
      if (brightness > 132 && saturation < 44 && y < sampleH * 0.58) {
        ceilingPixels += 1;
      }
    }
  }

  const ceilingRatio = ceilingPixels / (sampleW * sampleH * 0.62);
  const confidence = clamp(ceilingRatio * 1.8, 0.05, 0.96);
  return {
    ceilingX: clamp(bestX, 0.18, 0.82),
    ceilingY: clamp(bestY, 0.12, 0.46),
    confidence,
    signature: {
      brightness: totalBrightness / (sampleW * sampleH),
      left,
      right,
      top,
      bottom,
    },
  };
}

export function useCeilingTracker({ videoRef, enabled }: TrackerOptions) {
  const setCeiling = useARStore((state) => state.setCeiling);
  const setTrackingDrift = useARStore((state) => state.setTrackingDrift);
  const previousSignature = useRef<FrameSignature | null>(null);
  const smoothed = useRef({ x: 0.5, y: 0.28, confidence: 0 });

  const canvas = useMemo(() => {
    if (typeof document === "undefined") return null;
    const el = document.createElement("canvas");
    el.width = 96;
    el.height = 64;
    return el;
  }, []);

  useEffect(() => {
    let raf = 0;
    let stopped = false;

    async function warmupVisionRuntime() {
      try {
        const tf = await import("@tensorflow/tfjs");
        await tf.ready();
      } catch {
        // The frame analyzer remains active even if TensorFlow cannot initialize.
      }
    }

    if (enabled) {
      void warmupVisionRuntime();
    }

    const tick = () => {
      if (stopped || !enabled || !canvas) return;
      const video = videoRef.current;
      if (video && video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
        const ctx = canvas.getContext("2d", { willReadFrequently: true });
        if (ctx) {
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
          const next = analyzeFrame(ctx);
          smoothed.current = {
            x: smoothed.current.x * 0.86 + next.ceilingX * 0.14,
            y: smoothed.current.y * 0.86 + next.ceilingY * 0.14,
            confidence: smoothed.current.confidence * 0.82 + next.confidence * 0.18,
          };
          setCeiling(smoothed.current);

          const prev = previousSignature.current;
          if (prev) {
            const horizontal = (next.signature.left - next.signature.right - (prev.left - prev.right)) / 3_000_000;
            const vertical = (next.signature.top - next.signature.bottom - (prev.top - prev.bottom)) / 3_000_000;
            setTrackingDrift({
              x: clamp(horizontal, -0.035, 0.035),
              y: clamp(vertical, -0.03, 0.03),
            });
          }
          previousSignature.current = next.signature;
        }
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => {
      stopped = true;
      cancelAnimationFrame(raf);
    };
  }, [canvas, enabled, setCeiling, setTrackingDrift, videoRef]);
}
