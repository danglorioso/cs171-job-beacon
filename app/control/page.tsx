import type { Metadata } from "next";
import ControlPanel from "./ControlPanel";

export const metadata: Metadata = {
  title: "Job Beacon · Wizard-of-Oz control",
  robots: { index: false, follow: false },
};

export default function ControlPage() {
  return <ControlPanel />;
}
