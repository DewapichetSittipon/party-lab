"use client";

import type { DualRangeSliderProps } from "@/types/components";

const DualRangeSlider = ({
  min,
  max,
  value,
  onChange,
  step = 1,
  formatValue = String,
  label,
}: DualRangeSliderProps) => {
  const [lo, hi] = value;
  const pct = (v: number) => ((v - min) / (max - min)) * 100;

  const trackStyle = {
    background: `linear-gradient(to right, #1d1f29 ${pct(lo)}%, #00eefc ${pct(lo)}%, #00eefc ${pct(hi)}%, #1d1f29 ${pct(hi)}%)`,
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-mono font-bold tracking-[0.1em] text-outline uppercase">
          {label}
        </span>
        <span className="text-xs font-mono text-secondary-container">
          {formatValue(lo)} – {formatValue(hi)}
        </span>
      </div>

      <div className="relative h-5 flex items-center">
        {/* Track */}
        <div
          className="absolute w-full h-1 rounded-full"
          style={trackStyle}
        />

        {/* Min thumb */}
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={lo}
          onChange={(e) => {
            const v = Number(e.target.value);
            if (v <= hi) onChange([v, hi]);
          }}
          className="absolute w-full h-1 appearance-none bg-transparent cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-secondary-container [&::-webkit-slider-thumb]:shadow-[0_0_8px_#00eefc88] [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-surface"
        />

        {/* Max thumb */}
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={hi}
          onChange={(e) => {
            const v = Number(e.target.value);
            if (v >= lo) onChange([lo, v]);
          }}
          className="absolute w-full h-1 appearance-none bg-transparent cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-secondary-container [&::-webkit-slider-thumb]:shadow-[0_0_8px_#00eefc88] [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-surface"
        />
      </div>

      <div className="flex justify-between">
        <span className="text-[10px] font-mono text-outline/50">{formatValue(min)}</span>
        <span className="text-[10px] font-mono text-outline/50">{formatValue(max)}</span>
      </div>
    </div>
  );
};

export default DualRangeSlider;
