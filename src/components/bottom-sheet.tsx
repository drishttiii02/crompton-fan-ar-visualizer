import Image from "next/image";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { clsx } from "clsx";
import { fans } from "@/lib/fans";
import { useARStore } from "@/store/ar-store";

export function BottomSheet() {
  const [query, setQuery] = useState("");
  const selectedFan = useARStore((state) => state.selectedFan);
  const setSelectedFan = useARStore((state) => state.setSelectedFan);

  const visibleFans = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return fans;
    return fans.filter((fan) => `${fan.name} ${fan.details.finish} ${fan.details.motor}`.toLowerCase().includes(needle));
  }, [query]);

  return (
    <section className="pointer-events-auto absolute inset-x-0 bottom-0 z-30 safe-bottom">
      <div className="glass rounded-t-md px-4 pb-3 pt-3 shadow-panel md:mx-auto md:mb-4 md:max-w-3xl md:rounded-md">
        <div className="mb-3 flex items-center gap-3">
          <div className="relative min-w-0 flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-white/48" size={17} />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search ceiling fans"
              className="h-10 w-full rounded-md border border-white/12 bg-white/10 pl-10 pr-3 text-sm text-white outline-none transition placeholder:text-white/42 focus:border-crompton"
            />
          </div>
          <span className="hidden text-xs font-medium uppercase tracking-[0.16em] text-white/48 sm:block">
            Ceiling Fans
          </span>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {visibleFans.map((fan) => {
            const active = fan.id === selectedFan.id;
            return (
              <button
                key={fan.id}
                type="button"
                onClick={() => setSelectedFan(fan)}
                className={clsx(
                  "grid h-28 w-28 shrink-0 content-between rounded-md border p-2 text-left transition",
                  active ? "border-crompton bg-crompton/16" : "border-white/10 bg-white/8 hover:bg-white/14",
                )}
              >
                <span className="relative block h-16 w-full">
                  <Image src={fan.image} alt={fan.name} fill sizes="112px" className="object-contain" priority={active} />
                </span>
                <span className="truncate text-xs font-semibold text-white">{fan.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
