"use client";

import { useRef } from "react";

const BLUE = "#2F88EE";
const GRAY = "#C3C3C3";
const HIT_HEIGHT = 32; // taller invisible touch area around the thin track

type Props = {
  /** Left and right ends of the track, in screen px. */
  x0: number;
  x1: number;
  /** Top and bottom of the track bar, in screen px. */
  trackTop: number;
  trackBottom: number;
  /** Vertical center and diameter of the round knob, in screen px. */
  knobY: number;
  knobSize: number;
  /** Position from 0 (left) to 1 (right). */
  value: number;
  onChange: (value: number) => void;
  label: string;
  valueText?: string;
};

/** Draggable slider drawn like the Figma: blue up to the knob, gray after it. */
export default function Slider({ x0, x1, trackTop, trackBottom, knobY, knobSize, value, onChange, label, valueText }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const width = x1 - x0;
  const top = knobY - HIT_HEIGHT / 2;
  const knobX = value * width;

  function moveTo({ clientX, clientY }: { clientX: number; clientY: number }) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    // On a phone held upright the whole app is turned 90° clockwise (globals.css), so the track runs down the screen
    // and its box is taller than wide. Level, it's always wider than tall.
    const rotated = rect.height > rect.width;
    const position = rotated ? (clientY - rect.top) / rect.height : (clientX - rect.left) / rect.width;
    onChange(Math.min(1, Math.max(0, position)));
  }

  return (
    <div
      ref={ref}
      role="slider"
      tabIndex={0}
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(value * 100)}
      aria-valuetext={valueText}
      className="absolute cursor-pointer touch-none outline-none"
      style={{ left: x0, top, width, height: HIT_HEIGHT }}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        moveTo(e);
      }}
      onPointerMove={(e) => {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) moveTo(e);
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") onChange(Math.min(1, value + 0.02));
        if (e.key === "ArrowLeft") onChange(Math.max(0, value - 0.02));
      }}
    >
      <div
        className="absolute left-0"
        style={{ top: trackTop - top, height: trackBottom - trackTop, width: knobX, backgroundColor: BLUE }}
      />
      <div
        className="absolute"
        style={{ left: knobX, top: trackTop - top, height: trackBottom - trackTop, width: width - knobX, backgroundColor: GRAY }}
      />
      <div
        className="absolute rounded-full"
        style={{
          left: knobX - knobSize / 2,
          top: knobY - knobSize / 2 - top,
          width: knobSize,
          height: knobSize,
          backgroundColor: BLUE,
        }}
      />
    </div>
  );
}
