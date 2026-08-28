"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { BEFORE_AFTER } from "@/lib/data";

function Slider({ before, after, label }: (typeof BEFORE_AFTER)[number]) {
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const move = (clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(0, Math.min(100, pct)));
  };

  return (
    <div className="w-full">
      <div
        ref={ref}
        className="relative aspect-[4/5] w-full cursor-ew-resize select-none overflow-hidden rounded-3xl bg-muted shadow-soft"
        onMouseMove={(e) => dragging.current && move(e.clientX)}
        onMouseDown={(e) => {
          dragging.current = true;
          move(e.clientX);
        }}
        onMouseUp={() => (dragging.current = false)}
        onMouseLeave={() => (dragging.current = false)}
        onTouchMove={(e) => move(e.touches[0].clientX)}
      >
        {/* After (base) */}
        <Image src={after} alt={`After ${label}`} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover" />
        <span className="absolute right-3 top-3 rounded-full bg-black/50 px-3 py-1 text-xs font-medium text-white">
          After
        </span>

        {/* Before (clipped) */}
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <Image src={before} alt={`Before ${label}`} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover" />
          <span className="absolute left-3 top-3 rounded-full bg-black/50 px-3 py-1 text-xs font-medium text-white">
            Before
          </span>
        </div>

        {/* Handle */}
        <div
          className="absolute inset-y-0 w-0.5 bg-white/90"
          style={{ left: `${pos}%` }}
        >
          <div className="absolute top-1/2 grid h-9 w-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-charcoal-900 shadow-lg">
            <span className="text-xs">↔</span>
          </div>
        </div>

        {/* Accessible range control */}
        <input
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label={`Reveal before and after for ${label}`}
          className="absolute inset-x-0 bottom-0 h-10 w-full cursor-ew-resize opacity-0"
        />
      </div>
      <p className="mt-3 text-center text-sm font-medium text-dim">{label}</p>
    </div>
  );
}

export function BeforeAfterGallery() {
  return (
    <div className="mx-auto grid max-w-3xl gap-8 sm:grid-cols-2">
      {BEFORE_AFTER.map((b) => (
        <Slider key={b.label} {...b} />
      ))}
    </div>
  );
}
