"use client";

import { useEffect, useLayoutEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import LinkedInQr from "../../components/LinkedInQr";
import { SetupHeader } from "../../components/SetupChrome";
import { CREAM, PILL_GRAY } from "../../components/tokens";
import { LINKEDIN_LINKED_EVENT } from "../../components/wizard";

const CONNECTED_MS = 2000;
// Step 3 isn't built yet.
const NEXT_STEP_ROUTE = "/home";

function StepButton({
  onClick,
  className,
  children,
}: {
  onClick: () => void;
  className: string;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`absolute top-[323px] flex h-[40.3px] w-[101.5px] items-center justify-center rounded-[8px] border border-[#3D3D3C] text-[15px] font-bold ${className}`}
      style={{ backgroundColor: PILL_GRAY }}
    >
      {children}
    </button>
  );
}

export default function LinkedInSetupPage() {
  const router = useRouter();
  const [linked, setLinked] = useState(false);

  // Cache Components keeps this route alive (hidden) after navigating away; start fresh on every return.
  useLayoutEffect(() => {
    return () => setLinked(false);
  }, []);

  useEffect(() => {
    const onLinked = () => setLinked(true);
    window.addEventListener(LINKEDIN_LINKED_EVENT, onLinked);
    return () => window.removeEventListener(LINKEDIN_LINKED_EVENT, onLinked);
  }, []);

  useEffect(() => {
    if (!linked) return;
    const id = setTimeout(() => router.push(NEXT_STEP_ROUTE), CONNECTED_MS);
    return () => clearTimeout(id);
  }, [linked, router]);

  return (
    <div className="relative h-full min-h-full text-black" style={{ backgroundColor: CREAM }}>
      <SetupHeader step={2} />

      {linked ? (
        <p className="absolute left-[278px] top-[212px] text-[25.8px] font-bold leading-[32px]">
          Connected! One last step...
        </p>
      ) : (
        <>
          <p className="absolute left-[61.5px] top-[116.5px] text-[32px] font-bold leading-[39px]">
            Link your LinkedIn
          </p>
          <div className="absolute left-[142.4px] top-[171.3px]">
            <LinkedInQr size={119} />
          </div>

          <p className="absolute left-[429px] top-[134px] whitespace-pre text-[14.85px] leading-[18px]">
            On your phone or laptop,  go to beacon.link/go and enter:
          </p>
          <p className="absolute left-[566px] top-[182px] text-[26px] font-bold leading-[29px]">
            VK3-7CA
          </p>

          <StepButton onClick={() => router.push("/setup/wifi")} className="left-[68px]">
            Back
          </StepButton>
          <StepButton onClick={() => router.push(NEXT_STEP_ROUTE)} className="left-[696.4px]">
            Skip
          </StepButton>
        </>
      )}
    </div>
  );
}
