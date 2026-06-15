import { Maximize2, RotateCw } from "lucide-react";
import { useARStore } from "@/store/ar-store";

export function SidePanel() {
  const fan = useARStore((state) => state.selectedFan);
  const rotation = useARStore((state) => state.rotation);
  const scale = useARStore((state) => state.scale);
  const setRotation = useARStore((state) => state.setRotation);
  const setScale = useARStore((state) => state.setScale);
  const confidence = useARStore((state) => state.ceiling.confidence);

  return (
    <aside className="pointer-events-auto absolute right-3 top-20 z-30 hidden w-72 md:block">
      <div className="glass rounded-md p-4 shadow-panel">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-crompton">Selected ceiling fan</p>
        <h2 className="mt-2 text-xl font-semibold">{fan.name}</h2>
        <dl className="mt-4 grid gap-3 text-sm">
          <div className="flex justify-between gap-4 border-b border-white/10 pb-2">
            <dt className="text-white/56">Category</dt>
            <dd>{fan.details.category}</dd>
          </div>
          <div className="flex justify-between gap-4 border-b border-white/10 pb-2">
            <dt className="text-white/56">Finish</dt>
            <dd>{fan.details.finish}</dd>
          </div>
          <div className="flex justify-between gap-4 border-b border-white/10 pb-2">
            <dt className="text-white/56">Sweep</dt>
            <dd>{fan.details.sweep}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-white/56">Motor</dt>
            <dd className="max-w-36 text-right">{fan.details.motor}</dd>
          </div>
        </dl>
        <div className="mt-5 space-y-4">
          <label className="block">
            <span className="mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-white/58">
              <RotateCw size={14} />
              Rotate
            </span>
            <input
              type="range"
              min="-3.14"
              max="3.14"
              step="0.01"
              value={rotation}
              onChange={(event) => setRotation(Number(event.target.value))}
              className="w-full accent-crompton"
            />
          </label>
          <label className="block">
            <span className="mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-white/58">
              <Maximize2 size={14} />
              Resize
            </span>
            <input
              type="range"
              min="0.55"
              max="1.75"
              step="0.01"
              value={scale}
              onChange={(event) => setScale(Number(event.target.value))}
              className="w-full accent-crompton"
            />
          </label>
        </div>
        <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/12">
          <div className="h-full rounded-full bg-crompton transition-all" style={{ width: `${Math.round(confidence * 100)}%` }} />
        </div>
      </div>
    </aside>
  );
}
