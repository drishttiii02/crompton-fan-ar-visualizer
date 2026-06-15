import { RotateCcw, Wifi, WifiOff } from "lucide-react";
import { useARStore } from "@/store/ar-store";

const statusLabel = {
  idle: "Camera idle",
  requesting: "Requesting camera",
  ready: "Camera live",
  denied: "Camera blocked",
  unsupported: "Unsupported",
  error: "Camera error",
};

export function TopBar() {
  const status = useARStore((state) => state.cameraStatus);
  const resetPlacement = useARStore((state) => state.resetPlacement);
  const ready = status === "ready";

  return (
    <header className="pointer-events-none absolute inset-x-0 top-0 z-30 safe-top px-3 sm:px-5">
      <div className="glass mx-auto flex h-12 max-w-5xl items-center justify-between rounded-md px-3 shadow-panel">
        <div className="flex min-w-0 items-center gap-2">
          <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full ${ready ? "bg-crompton/20 text-crompton" : "bg-current/20 text-current"}`}>
            {ready ? <Wifi size={17} /> : <WifiOff size={17} />}
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">Crompton Fan AR Visualizer</p>
            <p className="text-xs text-white/58">{statusLabel[status]}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={resetPlacement}
          className="pointer-events-auto inline-grid h-9 w-9 place-items-center rounded-md bg-white/10 text-white transition hover:bg-white/18"
          aria-label="Reset placement"
          title="Reset placement"
        >
          <RotateCcw size={17} />
        </button>
      </div>
    </header>
  );
}
