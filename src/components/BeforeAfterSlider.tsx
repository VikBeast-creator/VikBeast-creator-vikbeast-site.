import { useState } from "react";

interface BeforeAfterSliderProps {
  before: string;
  after: string;
  name: string;
}

// Drag the handle (or the slider under the photo) to compare before and after.
export function BeforeAfterSlider({ before, after, name }: BeforeAfterSliderProps) {
  const [pos, setPos] = useState(50);

  return (
    <div className="select-none">
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-black">
        <img src={after} alt={`${name} after`} className="absolute inset-0 h-full w-full object-cover" loading="lazy" draggable={false} />
        <img
          src={before}
          alt={`${name} before`}
          className="absolute inset-0 h-full w-full object-cover"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
          loading="lazy"
          draggable={false}
        />
        <div className="absolute inset-y-0 w-0.5 bg-white shadow" style={{ left: `${pos}%` }} />
        <span className="absolute left-2 top-2 rounded bg-black/60 px-2 py-0.5 text-xs font-semibold text-white">Before</span>
        <span className="absolute right-2 top-2 rounded bg-black/60 px-2 py-0.5 text-xs font-semibold text-white">After</span>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        onClick={(e) => e.stopPropagation()}
        aria-label={`Compare ${name} before and after`}
        className="mt-2 w-full accent-[#B3263A]"
      />
    </div>
  );
}
