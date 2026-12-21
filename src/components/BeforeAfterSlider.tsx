import { useRef, useState } from "react";
import { ChevronsLeftRight } from "lucide-react";

interface BeforeAfterSliderProps {
  before: string;
  after: string;
  name: string;
  // Called on a tap (not a drag) on the photo.
  onTap?: () => void;
}

// Drag left and right on the photo to compare before and after. A quick tap calls onTap.
// While a photo is missing, a plain template box shows instead.
export function BeforeAfterSlider({ before, after, name, onTap }: BeforeAfterSliderProps) {
  const [pos, setPos] = useState(50);
  const box = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; moved: boolean } | null>(null);

  const moveTo = (clientX: number) => {
    const r = box.current?.getBoundingClientRect();
    if (!r) return;
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
  };

  return (
    <div className="select-none">
      <div
        ref={box}
        className={`relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-[#0d2233] ${onTap ? "cursor-pointer" : "cursor-ew-resize"}`}
        style={{ touchAction: "pan-y" }}
        onPointerDown={(e) => {
          drag.current = { x: e.clientX, moved: false };
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d) return;
          if (!d.moved && Math.abs(e.clientX - d.x) > 6) d.moved = true;
          if (d.moved) moveTo(e.clientX);
        }}
        onPointerUp={() => {
          const d = drag.current;
          drag.current = null;
          if (d && !d.moved && onTap) onTap();
        }}
        onPointerCancel={() => (drag.current = null)}
      >
        {/* After (full photo underneath) */}
        {after ? (
          <img src={after} alt={`${name} after`} className="absolute inset-0 h-full w-full object-cover" loading="lazy" draggable={false} />
        ) : (
          <div className="absolute inset-0 flex items-center justify-end bg-[#2b4a5e] pr-[12%] text-sm font-semibold text-white/70">After photo</div>
        )}
        {/* Before (cut to the slider position) */}
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          {before ? (
            <img src={before} alt={`${name} before`} className="h-full w-full object-cover" loading="lazy" draggable={false} />
          ) : (
            <div className="flex h-full w-full items-center bg-[#14303f] pl-[12%] text-sm font-semibold text-white/70">Before photo</div>
          )}
        </div>
        {/* Handle */}
        <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow" style={{ left: `${pos}%` }}>
          <div className="absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#B3263A] shadow-lg">
            <ChevronsLeftRight className="h-5 w-5" />
          </div>
        </div>
        <span className="pointer-events-none absolute left-2 top-2 rounded bg-black/60 px-2 py-0.5 text-xs font-semibold text-white">Before</span>
        <span className="pointer-events-none absolute right-2 top-2 rounded bg-black/60 px-2 py-0.5 text-xs font-semibold text-white">After</span>
      </div>
      {/* Keyboard and screen-reader control */}
      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label={`Compare ${name} before and after`}
        className="sr-only"
      />
    </div>
  );
}
