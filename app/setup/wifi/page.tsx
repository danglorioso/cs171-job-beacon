"use client";

import { useEffect, useLayoutEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { SetupButton, SetupHeader } from "../../components/SetupChrome";
import { CREAM, PILL_GRAY, SETUP_BORDER } from "../../components/tokens";

const NETWORKS = ["Tufts_Secure", "Tufts_Wireless", "Other"] as const;
type Network = (typeof NETWORKS)[number];

// Prototype rule: only Tufts_Secure connects (no password); every other choice fails.
const CONNECTABLE: Network = "Tufts_Secure";

const CONNECTING_MS = 2000;
const CONNECTED_MS = 2000;
const NEXT_STEP_ROUTE = "/setup/linkedin";

type Phase = "list" | "connecting" | "failed" | "connected";

export default function WifiSetupPage() {
  const router = useRouter();
  const [phase, setPhase] = useState<Phase>("list");
  const [network, setNetwork] = useState<Network | null>(null);

  // Cache Components keeps this route alive (hidden) after navigating away; start fresh on every return.
  useLayoutEffect(() => {
    return () => {
      setPhase("list");
      setNetwork(null);
    };
  }, []);

  useEffect(() => {
    if (phase === "connecting") {
      const id = setTimeout(
        () => setPhase(network === CONNECTABLE ? "connected" : "failed"),
        CONNECTING_MS
      );
      return () => clearTimeout(id);
    }
    if (phase === "connected") {
      const id = setTimeout(() => router.push(NEXT_STEP_ROUTE), CONNECTED_MS);
      return () => clearTimeout(id);
    }
  }, [phase, network, router]);

  function connect(choice: Network) {
    setNetwork(choice);
    setPhase("connecting");
  }

  return (
    <div className="relative h-full min-h-full text-black" style={{ backgroundColor: CREAM }}>
      <SetupHeader step={1} />

      {phase === "list" && (
        <>
          <p className="absolute left-[63px] top-[144px] text-[32px] font-bold leading-[39px]">
            Connect to WiFi:
          </p>
          <ul
            className="absolute left-[60px] top-[195px] w-[732px] overflow-hidden rounded-[5px] shadow-[0_2px_2px_rgba(0,0,0,0.2)]"
            style={{ backgroundColor: PILL_GRAY, border: `1px solid ${SETUP_BORDER}` }}
          >
            {NETWORKS.map((name, i) => (
              <li key={name} style={i > 0 ? { borderTop: `1px solid ${SETUP_BORDER}` } : undefined}>
                <button
                  type="button"
                  onClick={() => connect(name)}
                  className="flex h-[50px] w-full items-center pl-[17px] pt-[5px] text-left text-[26.4px] font-semibold"
                >
                  {name}
                </button>
              </li>
            ))}
          </ul>
        </>
      )}

      {phase === "connecting" && (
        <>
          <p className="absolute inset-x-0 top-[172.5px] text-center text-[32px] font-bold leading-[39px]">
            Connecting...
          </p>
          <SetupButton onClick={() => setPhase("list")} className="left-[355px] top-[300px]">
            Cancel
          </SetupButton>
        </>
      )}

      {phase === "failed" && (
        <>
          <p className="absolute left-[291px] top-[162.5px] text-[32px] font-bold leading-[39px]">
            Connection Failed
          </p>
          <SetupButton onClick={() => setPhase("list")} className="left-[362px] top-[228px]">
            Go Back
          </SetupButton>
        </>
      )}

      {phase === "connected" && (
        <p className="absolute left-[320px] top-[176.5px] text-[32px] font-bold leading-[39px]">
          Connected!
        </p>
      )}
    </div>
  );
}
