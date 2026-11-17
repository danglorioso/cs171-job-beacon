import type { ReactNode } from "react";
import { PILL_GRAY, SETUP_BORDER } from "./tokens";

const DOT_CENTERS_X = [644.5, 684.5, 723];

export function SetupHeader({ step }: { step: 1 | 2 | 3 }) {
  return (
    <>
      <p className="absolute left-[63px] top-[53px] text-[32px] font-bold leading-[39px]">
        Step {step} of 3
      </p>
      {DOT_CENTERS_X.map((cx, i) => (
        <span
          key={cx}
          className="absolute top-[60.5px] h-[25px] w-[25px] -translate-x-1/2 rounded-full"
          style={
            i === step - 1
              ? { left: cx, backgroundColor: "#000" }
              : { left: cx, backgroundColor: PILL_GRAY, border: "1px solid #B1B1B1" }
          }
        />
      ))}
    </>
  );
}

export function SetupButton({
  onClick,
  className = "",
  children,
}: {
  onClick: () => void;
  className?: string;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`absolute flex h-[48px] w-[138px] items-center justify-center rounded-[5px] text-[15px] font-medium shadow-[0_2px_2px_rgba(0,0,0,0.2)] ${className}`}
      style={{ backgroundColor: PILL_GRAY, border: `1.5px solid ${SETUP_BORDER}` }}
    >
      {children}
    </button>
  );
}
