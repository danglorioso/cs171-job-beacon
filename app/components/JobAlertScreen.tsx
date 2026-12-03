import type { MouseEvent } from "react";
import type { Job } from "./jobs";
import { CenteredBrandHeader, StatusPills } from "./StatusChrome";
import { ACTION_BLUE, CREAM } from "./tokens";

export default function JobAlertScreen({ job, onDismiss, onSeeJob, onPractice, onManageAlerts }: { job: Job; onDismiss: () => void; onSeeJob: () => void; onPractice: () => void; onManageAlerts: () => void }) {

  function stopAndRun(action: () => void) {
    return (event: MouseEvent) => {
      event.stopPropagation();
      action();
    };
  }

  return (
    <div className="flex h-full min-h-full flex-col text-black" onClick={onDismiss}>
      <CenteredBrandHeader />

      <main className="relative flex-1 min-h-0" style={{ backgroundColor: CREAM }}>
        <p className="absolute inset-x-0 top-[32px] text-center text-[16.5px] leading-[20px]">
          Your new match for <strong className="font-bold">{job.role}</strong>
        </p>

        <section className="absolute left-[103px] top-[70px] h-[168px] w-[648px] rounded-[15px] bg-white">
          <button
            type="button"
            aria-label="Dismiss alert"
            onClick={onDismiss}
            className="absolute right-[5px] top-[2px] flex h-[32px] w-[32px] items-center justify-center text-[16px] font-bold leading-none text-[#666666]"
          >
            X
          </button>

          <h2 className="absolute inset-x-0 top-[37px] pl-[5px] whitespace-nowrap text-center text-[30.85px] font-bold leading-[40px]">
            {job.role} @ {job.company}
          </h2>

          <button
            type="button"
            onClick={stopAndRun(onSeeJob)}
            className="absolute left-[268px] top-[96px] flex h-[47px] w-[137px] cursor-pointer items-center justify-center rounded-[4px] text-[20.5px] font-bold text-white"
            style={{ backgroundColor: ACTION_BLUE }}
          >
            See Job
          </button>

          <button
            type="button"
            onClick={stopAndRun(onManageAlerts)}
            className="absolute right-[16px] top-[143px] cursor-pointer text-[15.75px] leading-[18px]"
            style={{ color: ACTION_BLUE }}
          >
            Manage Alerts
          </button>
        </section>

        <StatusPills jobsLabel="3 NEW JOBS • CHECKED 4 MINS AGO" onPracticeClick={stopAndRun(onPractice)} />
      </main>
    </div>
  );
}
