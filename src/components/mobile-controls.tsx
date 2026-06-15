import { Maximize2, RotateCw } from "lucide-react";
import { useARStore } from "@/store/ar-store";

export function MobileControls() {
  const rotation = useARStore((state) => state.rotation);
  const scale = useARStore((state) => state.scale);
  const setRotation = useARStore((state) => state.setRotation);
  const setScale = useARStore((state) => state.setScale);

  return (
    <div className="pointer-events-auto absolute left-3 right-3 top-20 z-30 grid gap-2 md:hidden">
      <label className="glass flex h-10 items-center gap-3 rounded-md px-3">
        <RotateCw size={16} className="text-crompton" />
        <input
          aria-label="Rotate fan"
          type="range"
          min="-3.14"
          max="3.14"
          step="0.01"
          value={rotation}
          onChange={(event) => setRotation(Number(event.target.value))}
          className="min-w-0 flex-1 accent-crompton"
        />
      </label>
      <label className="glass flex h-10 items-center gap-3 rounded-md px-3">
        <Maximize2 size={16} className="text-crompton" />
        <input
          aria-label="Resize fan"
          type="range"
          min="0.55"
          max="1.75"
          step="0.01"
          value={scale}
          onChange={(event) => setScale(Number(event.target.value))}
          className="min-w-0 flex-1 accent-crompton"
        />
      </label>
    </div>
  );
}
