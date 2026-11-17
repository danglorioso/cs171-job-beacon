import type { MouseEvent } from "react";
import BeaconIcon from "./BeaconIcon";
import { HourglassIcon, MicIcon } from "./icons";
import { ACTION_BLUE } from "./tokens";

export function CenteredBrandHeader() {
  return (
    <header className="flex h-[63px] shrink-0 items-center justify-center gap-[10px] bg-white pr-[20px] pt-[4px]">
      <BeaconIcon size={33} />
      <span className="text-[28px] font-bold leading-none">Job Beacon</span>
    </header>
  );
}

export function StatusPills({
  jobsLabel,
  onPracticeClick,
}: {
  jobsLabel: string;
  onPracticeClick?: (e: MouseEvent) => void;
}) {
  return (
    <div className="absolute inset-x-0 bottom-[20px] flex justify-between pl-[29px] pr-[24px]">
      <div className="flex h-[51px] w-[352px] items-center gap-[11px] rounded-[15px] bg-white pl-[19px] text-[15.2px] leading-none">
        <HourglassIcon width={14.4} height={17.7} />
        {jobsLabel}
      </div>
      <div className="flex h-[51px] w-[382px] items-center rounded-[15px] bg-white pl-[25px] pr-[13px] text-[15.2px] leading-none">
        <MicIcon width={10} height={16} />
        <span className="ml-[10px]">INTERVIEW PRACTICE</span>
        <button
          type="button"
          onClick={onPracticeClick}
          className="ml-auto flex h-[31px] w-[92px] items-center justify-center rounded-[4px] text-[15.5px] font-bold text-white"
          style={{ backgroundColor: ACTION_BLUE }}
        >
          Practice
        </button>
      </div>
    </div>
  );
}
