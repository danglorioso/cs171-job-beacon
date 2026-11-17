"use client";

import { useLayoutEffect, useState, type CSSProperties, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { SetupHeader } from "../../components/SetupChrome";
import { ACTION_BLUE, CREAM, PILL_GRAY } from "../../components/tokens";
import {
  BENEFITS,
  COMPANY_SIZES,
  COMPANY_SIZE_INITIAL,
  JOB_TYPES,
  LOCATION_RANGE,
  SALARY_RANGE,
  formatBenefits,
  formatCompanySize,
  formatMiles,
  formatSalary,
  isComplete,
  usePreferences,
  type Benefit,
  type Preferences,
} from "../../components/preferences";

const FIELD_BORDER = "#808080";
const BACK_BORDER = "#3D3D3C";
const SELECTED_GREEN = "#BAE4B8";
const SELECTED_GREEN_BORDER = "#5D725C";
const SLIDER_BLUE = "#4986E7";
const SLIDER_TRACK = "#C3C3C3";
const LOCATION_SUGGESTION = "Medford, MA";

type Field = "location" | "jobType" | "salary" | "locationRange" | "companySize" | "benefits";

// Overview grid, measured from the Figma frame: 3 columns x 2 rows of label + value box.
const COLUMNS = [
  { left: 62, width: 178, labelCenter: 146.5 },
  { left: 341, width: 169, labelCenter: 425 },
  { left: 612, width: 169, labelCenter: 693 },
];
const ROWS = [
  { labelCenterY: 176, boxTop: 190 },
  { labelCenterY: 252.5, boxTop: 268 },
];
const FIELDS: { field: Field; label: string; col: number; row: number }[] = [
  { field: "location", label: "Location", col: 0, row: 0 },
  { field: "jobType", label: "Job Type", col: 1, row: 0 },
  { field: "salary", label: "Salary Range", col: 2, row: 0 },
  { field: "locationRange", label: "Location Range", col: 0, row: 1 },
  { field: "companySize", label: "Company Size", col: 1, row: 1 },
  { field: "benefits", label: "Benefits", col: 2, row: 1 },
];

function displayValue(field: Field, p: Preferences): string {
  switch (field) {
    case "location":
      return p.location ?? "";
    case "jobType":
      return p.jobType ?? "";
    case "salary":
      return p.salaryMinPerHour === null ? "" : formatSalary(p.salaryMinPerHour);
    case "locationRange":
      return p.locationRangeMiles === null ? "" : formatMiles(p.locationRangeMiles);
    case "companySize":
      return p.companySizeMin === null ? "" : formatCompanySize(p.companySizeMin);
    case "benefits":
      return formatBenefits(p.benefits);
  }
}

function CenteredLabel({ centerX, centerY, children }: { centerX: number; centerY: number; children: ReactNode }) {
  return (
    <span
      className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-[19px] leading-none"
      style={{ left: centerX, top: centerY }}
    >
      {children}
    </span>
  );
}

function BlueButton({ onClick, style, children }: { onClick: () => void; style: CSSProperties; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="absolute flex h-[37.5px] items-center justify-center rounded-[4px] text-[13.5px] font-bold text-white"
      style={{ backgroundColor: ACTION_BLUE, ...style }}
    >
      {children}
    </button>
  );
}

function Slider({
  min,
  max,
  step,
  value,
  onChange,
  label,
}: {
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (v: number) => void;
  label: string;
}) {
  const fill = ((value - min) / (max - min)) * 100;
  return (
    <input
      type="range"
      aria-label={label}
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      className="pref-slider absolute left-[87px] top-[226px] w-[646px]"
      style={{ "--fill": `${fill}%`, "--slider-blue": SLIDER_BLUE, "--slider-track": SLIDER_TRACK } as CSSProperties}
    />
  );
}

function SliderPanel({
  label,
  labelCenterX,
  min,
  max,
  step,
  initial,
  format,
  onSave,
}: {
  label: string;
  labelCenterX: number;
  min: number;
  max: number;
  step: number;
  initial: number;
  format: (v: number) => string;
  onSave: (v: number) => void;
}) {
  const [value, setValue] = useState(initial);
  return (
    <>
      <CenteredLabel centerX={labelCenterX} centerY={189}>
        {label}
      </CenteredLabel>
      <Slider label={label} min={min} max={max} step={step} value={value} onChange={setValue} />
      <BlueButton onClick={() => onSave(value)} style={{ left: 328, top: 262, width: 200 }}>
        {format(value)}
      </BlueButton>
    </>
  );
}

function LocationPanel({ initial, onSave }: { initial: string; onSave: (v: string) => void }) {
  const [text, setText] = useState(initial);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (text.trim()) onSave(text.trim());
      }}
    >
      <span className="absolute left-[59px] top-[184px] -translate-y-1/2 whitespace-nowrap text-[19px] leading-none">
        Location (City, State)
      </span>
      <input
        autoFocus
        enterKeyHint="done"
        value={text}
        onChange={(e) => setText(e.target.value)}
        aria-label="Location (City, State)"
        className="absolute left-[259px] top-[162.5px] h-[40.5px] w-[181px] rounded-[3px] bg-white px-2 text-[19px] outline-none"
        style={{ border: `1px solid ${FIELD_BORDER}` }}
      />
      {text.trim() !== "" && (
        <span className="absolute left-[459px] top-[185.5px] -translate-y-1/2 whitespace-nowrap text-[19px] leading-none">
          Did you mean:{" "}
          <button type="button" onClick={() => onSave(LOCATION_SUGGESTION)} className="underline">
            {LOCATION_SUGGESTION}?
          </button>
        </span>
      )}
    </form>
  );
}

function BenefitsPanel({ initial, onSave }: { initial: Benefit[]; onSave: (v: Benefit[]) => void }) {
  const [selected, setSelected] = useState<Benefit[]>(initial);
  const lefts = [91, 350, 612];
  const widths = [168, 171, 168];
  return (
    <>
      <CenteredLabel centerX={429} centerY={176.5}>
        Benefits
      </CenteredLabel>
      {BENEFITS.map((b, i) => {
        const on = selected.includes(b);
        return (
          <button
            key={b}
            type="button"
            aria-pressed={on}
            onClick={() => setSelected((prev) => (prev.includes(b) ? prev.filter((s) => s !== b) : [...prev, b]))}
            className="absolute top-[206px] flex h-[37.5px] items-center justify-center rounded-[3px] text-[15.25px]"
            style={{
              left: lefts[i],
              width: widths[i],
              backgroundColor: on ? SELECTED_GREEN : "#fff",
              border: `1px solid ${on ? SELECTED_GREEN_BORDER : FIELD_BORDER}`,
            }}
          >
            {b}
          </button>
        );
      })}
      {/* Benefits ship in the fixed BENEFITS order regardless of tap order. */}
      <BlueButton
        onClick={() => onSave(BENEFITS.filter((b) => selected.includes(b)))}
        style={{ left: 334, top: 321.5, width: 197, height: 40.5 }}
      >
        Save
      </BlueButton>
    </>
  );
}

export default function PreferencesSetupPage() {
  const router = useRouter();
  const [prefs, updatePrefs] = usePreferences();
  const [open, setOpen] = useState<Field | null>(null);

  // Cache Components keeps this route alive (hidden) after navigating away; always return to the overview.
  useLayoutEffect(() => {
    return () => setOpen(null);
  }, []);

  function save(patch: Partial<Preferences>) {
    updatePrefs(patch);
    setOpen(null);
  }

  return (
    <div className="relative h-full min-h-full text-black" style={{ backgroundColor: CREAM }}>
      <SetupHeader step={3} />
      <p className="absolute left-[61px] top-[108.5px] text-[32px] font-bold leading-[39px]">
        Set your job preferences
      </p>

      {open === null && (
        <>
          {FIELDS.map(({ field, label, col, row }) => {
            const c = COLUMNS[col];
            const r = ROWS[row];
            return (
              <div key={field}>
                <CenteredLabel centerX={c.labelCenter} centerY={r.labelCenterY}>
                  {label}
                </CenteredLabel>
                <button
                  type="button"
                  aria-label={`${label}: ${displayValue(field, prefs) || "not set"}`}
                  onClick={() => setOpen(field)}
                  className="absolute h-[41px] truncate rounded-[3px] bg-white px-2 text-[15.25px]"
                  style={{ left: c.left, top: r.boxTop, width: c.width, border: `1px solid ${FIELD_BORDER}` }}
                >
                  {displayValue(field, prefs)}
                </button>
              </div>
            );
          })}

          <button
            type="button"
            onClick={() => router.push("/setup/linkedin")}
            className="absolute left-[59px] top-[325px] flex h-[40px] w-[97px] items-center justify-center rounded-[5px] text-[15px] font-bold"
            style={{ backgroundColor: PILL_GRAY, border: `1px solid ${BACK_BORDER}` }}
          >
            Back
          </button>
          {isComplete(prefs) && (
            <BlueButton onClick={() => router.push("/home")} style={{ left: 624, top: 334, width: 197 }}>
              Complete
            </BlueButton>
          )}
        </>
      )}

      {open === "location" && (
        <LocationPanel initial={prefs.location ?? ""} onSave={(location) => save({ location })} />
      )}

      {open === "jobType" && (
        <>
          <CenteredLabel centerX={424.5} centerY={176}>
            Job Type
          </CenteredLabel>
          <div
            className="absolute left-[341px] top-[190px] flex h-[41px] w-[169px] items-center justify-center rounded-[3px] bg-white text-[15.25px]"
            style={{ border: `1px solid ${FIELD_BORDER}` }}
          >
            {prefs.jobType ?? ""}
          </div>
          {JOB_TYPES.map((jobType, i) => (
            <BlueButton
              key={jobType}
              onClick={() => save({ jobType })}
              style={{ left: [147, 340, 527][i], top: 256, width: 167 }}
            >
              {jobType}
            </BlueButton>
          ))}
        </>
      )}

      {open === "salary" && (
        <SliderPanel
          label="Salary Range"
          labelCenterX={419.5}
          {...SALARY_RANGE}
          initial={prefs.salaryMinPerHour ?? SALARY_RANGE.initial}
          format={formatSalary}
          onSave={(salaryMinPerHour) => save({ salaryMinPerHour })}
        />
      )}

      {open === "locationRange" && (
        <SliderPanel
          label="Location Range"
          labelCenterX={429}
          {...LOCATION_RANGE}
          initial={prefs.locationRangeMiles ?? LOCATION_RANGE.initial}
          format={formatMiles}
          onSave={(locationRangeMiles) => save({ locationRangeMiles })}
        />
      )}

      {open === "companySize" && (
        <SliderPanel
          label="Company Size"
          labelCenterX={423}
          min={0}
          max={COMPANY_SIZES.length - 1}
          step={1}
          initial={COMPANY_SIZES.indexOf(
            (prefs.companySizeMin ?? COMPANY_SIZE_INITIAL) as (typeof COMPANY_SIZES)[number]
          )}
          format={(i) => formatCompanySize(COMPANY_SIZES[i])}
          onSave={(i) => save({ companySizeMin: COMPANY_SIZES[i] })}
        />
      )}

      {open === "benefits" && (
        <BenefitsPanel initial={prefs.benefits} onSave={(benefits) => save({ benefits })} />
      )}
    </div>
  );
}
