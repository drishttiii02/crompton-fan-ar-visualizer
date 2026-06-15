import { useCallback, useEffect, useRef } from "react";
import { useARStore } from "@/store/ar-store";

export function useCamera() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const setCameraStatus = useARStore((state) => state.setCameraStatus);

  const stopCamera = useCallback(() => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
  }, []);

  const startCamera = useCallback(async () => {
    if (!("mediaDevices" in navigator) || !navigator.mediaDevices.getUserMedia) {
      setCameraStatus("unsupported");
      return;
    }

    setCameraStatus("requesting");
    try {
      stopCamera();
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: false,
        video: {
          facingMode: { ideal: "environment" },
          width: { ideal: 1280 },
          height: { ideal: 720 },
          frameRate: { ideal: 60, max: 60 },
        },
      });

      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setCameraStatus("ready");
    } catch (error) {
      const name = error instanceof DOMException ? error.name : "UnknownError";
      setCameraStatus(name === "NotAllowedError" || name === "PermissionDeniedError" ? "denied" : "error");
    }
  }, [setCameraStatus, stopCamera]);

  useEffect(() => stopCamera, [stopCamera]);

  return { videoRef, startCamera, stopCamera };
}
