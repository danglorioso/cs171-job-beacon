"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Slider from "../../components/Slider";
import { type AlarmSettings, fromLabel, saveAlarm, toLabel, useAlarm } from "../store";

const CREAM = "#F3F3EF";
const LINK_BLUE = "#0044FF";
const TOGGLE_ON = "#2F88EE";
const TOGGLE_OFF = "#C3C3C3";

export default function AlarmScreen() {
  const router = useRouter();
  const saved = useAlarm();
  // Changes stay in this draft until Save; "< Back" leaves without applying them.
  const [draft, setDraft] = useState<AlarmSettings | null>(null);
  const alarm = draft ?? saved;
  const update = (changes: Partial<AlarmSettings>) => setDraft({ ...alarm, ...changes });

  return (
    <div className="relative h-full min-h-full overflow-hidden text-black" style={{ backgroundColor: CREAM }}>
      <header className="absolute inset-x-0 top-0 h-[63px] bg-white">
        <Link href="/settings" className="absolute left-[36px] top-[23.5px] whitespace-nowrap text-[20.25px] leading-none" style={{ color: LINK_BLUE }}>
          &lt; Back
        </Link>
        <h1 className="absolute left-[363px] top-[21px] whitespace-nowrap text-[23.25px] font-bold leading-none">Alarm Settings</h1>
      </header>

      <p className="absolute left-[49px] top-[85px] whitespace-nowrap text-[28.5px] leading-none">Light brightness</p>
      <Slider
        x0={309.5} x1={731.5} trackTop={96.5} trackBottom={103} knobY={99.25} knobSize={12.5}
        value={alarm.brightness}
        onChange={(brightness) => update({ brightness })}
        label="Light brightness"
        valueText={`${Math.round(alarm.brightness * 100)}%`}
      />

      <button
        type="button"
        role="switch"
        aria-checked={alarm.quietHours}
        aria-label="Quiet hours"
        onClick={() => update({ quietHours: !alarm.quietHours })}
        className="absolute left-[65.5px] top-[152px] h-[28px] w-[70px] rounded-full transition-colors"
        style={{ backgroundColor: alarm.quietHours ? TOGGLE_ON : TOGGLE_OFF }}
      >
        <span
          className="absolute top-[2.5px] h-[23px] w-[23px] rounded-full bg-white transition-[left]"
          style={{ left: alarm.quietHours ? 43 : 4 }}
        />
      </button>
      <p className="absolute left-[157.5px] top-[151.5px] whitespace-nowrap text-[28.25px] leading-none">Quiet hours</p>

      <p className="absolute left-[241px] top-[199.5px] whitespace-nowrap text-[28px] leading-none">from:</p>
      <Slider
        x0={328.5} x1={668.5} trackTop={212} trackBottom={218.5} knobY={215.25} knobSize={12}
        value={alarm.from}
        onChange={(from) => update({ from })}
        label="Quiet hours from"
        valueText={fromLabel(alarm.from)}
      />
      <p className="absolute left-[686px] top-[201px] whitespace-nowrap text-[29.5px] leading-none">{fromLabel(alarm.from)}</p>

      <p className="absolute left-[273px] top-[247px] whitespace-nowrap text-[29px] leading-none">to:</p>
      <Slider
        x0={328.5} x1={668.5} trackTop={263.5} trackBottom={270} knobY={266.75} knobSize={12}
        value={alarm.to}
        onChange={(to) => update({ to })}
        label="Quiet hours to"
        valueText={toLabel(alarm.to)}
      />
      <p className="absolute left-[684.5px] top-[257px] whitespace-nowrap text-[28.5px] leading-none">{toLabel(alarm.to)}</p>

      <button
        type="button"
        onClick={() => {
          saveAlarm(alarm);
          router.push("/settings");
        }}
        className="absolute left-[714px] top-[320.5px] h-[42.5px] w-[84px] rounded-[5.5px] border border-black bg-[#6FC867]"
      >
        <span className="absolute left-[13px] top-[7px] whitespace-nowrap text-[23px] font-bold leading-none text-white">Save</span>
      </button>
    </div>
  );
}
