import { Camera, RefreshCcw } from "lucide-react";
import { useEffect } from "react";
import { useCamera } from "@/hooks/use-camera";
import { useCeilingTracker } from "@/hooks/use-ceiling-tracker";
import { useARStore } from "@/store/ar-store";

export function CameraView() {
  const { videoRef, startCamera } = useCamera();
  const status = useARStore((state) => state.cameraStatus);
  useCeilingTracker({ videoRef, enabled: status === "ready" });

  useEffect(() => {
    void startCamera();
  }, [startCamera]);

  return (
    <div className="absolute inset-0 bg-ink">
      <video
        ref={videoRef}
        className="h-full w-full object-cover"
        playsInline
        muted
        autoPlay
      />
      {status !== "ready" ? (
        <div className="absolute inset-0 grid place-items-center bg-ink/92 px-6 text-center">
          <div className="max-w-sm">
            <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-crompton/20 text-crompton">
              <Camera size={28} />
            </div>
            <h1 className="text-2xl font-semibold tracking-normal">Crompton Fan AR Visualizer</h1>
            <p className="mt-3 text-sm leading-6 text-white/68">
              {status === "denied"
                ? "Camera permission was blocked. Allow camera access to preview ceiling fans in your room."
                : status === "unsupported"
                  ? "This browser does not expose the WebRTC Camera API."
                  : "Starting the rear camera for live ceiling visualization."}
            </p>
            <button
              type="button"
              onClick={() => void startCamera()}
              className="mt-6 inline-flex h-11 items-center gap-2 rounded-md bg-crompton px-4 text-sm font-semibold text-ink"
            >
              <RefreshCcw size={17} />
              Start camera
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
