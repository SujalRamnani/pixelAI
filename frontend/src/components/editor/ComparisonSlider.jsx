import React, { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

export function ComparisonSlider({ beforeSrc, afterSrc, beforeLabel = 'Original', afterLabel = 'Processed' }) {
  const [position, setPosition] = useState(50);

  return (
    <div className="relative w-full aspect-[16/10] rounded-md overflow-hidden border border-outline-variant bg-[repeating-conic-gradient(#181C27_0%_25%,#12151D_0%_50%)] bg-[length:20px_20px] select-none">
      {/* After Image (Full) */}
      <img
        src={afterSrc}
        alt={afterLabel}
        className="absolute inset-0 w-full h-full object-contain"
      />

      {/* Before Image (Clipped) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <img
          src={beforeSrc}
          alt={beforeLabel}
          className="absolute inset-0 w-full h-full object-contain"
        />
      </div>

      {/* Divider Line */}
      <div
        className="absolute top-0 bottom-0 w-0.5 bg-brand-violet pointer-events-none"
        style={{ left: `${position}%` }}
      >
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 h-8 w-8 rounded-full bg-brand-violet text-white flex items-center justify-center shadow-lg">
          <MoveHorizontal className="h-4 w-4" />
        </div>
      </div>

      {/* Labels */}
      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-medium bg-surface/80 text-on-surface border border-outline-variant">
        {beforeLabel}
      </span>
      <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[11px] font-medium bg-surface/80 text-on-surface border border-outline-variant">
        {afterLabel}
      </span>

      {/* Range Input Overlay */}
      <input
        type="range"
        min={0}
        max={100}
        value={position}
        onChange={(e) => setPosition(Number(e.target.value))}
        aria-label="Comparison slider"
        className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
      />
    </div>
  );
}
