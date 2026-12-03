"use client";

import { useSyncExternalStore } from "react";
import {
  COMPANY_SIZE_INITIAL,
  EXAMPLE_JOB_TYPE,
  EXAMPLE_RANGE_MILES,
  effectiveBenefits,
  mustHaves,
  type Benefit,
  type MustHave,
  type MustHaveKind,
  type Preferences,
} from "./preferences";

// Mock job postings for the Wizard-of-Oz job alerts. All companies are fictional.
// Every alert cycles to the next job in a shuffled order (no repeats until all have been shown).

export type Job = {
  id: string;
  /** Short role for the alert: "Your new match for <role>" and "<role> @ <company>". */
  role: string;
  /** Full posting title on the job details page. */
  title: string;
  company: string;
  /** Used in "About <shortName>" on the interview practice screen. */
  shortName: string;
  city: string;
  /** Distance from the participant (Medford, per the scenario card). */
  miles: number;
  employees: number;
  founded: number;
  payPerHour: number;
  jobType: "Full-time" | "Internship" | "Part-time";
  /** Shown where the Figma shows "Summer 2027"; defaults to the job type. */
  term?: string;
  posted: string;
  benefits: Benefit[];
  /** For the facilitator (/control): which scenario-card criterion this job breaks, if any. */
  breaks: string | null;
};

/** The Figma example. Shown before any alert has arrived and as the default applied job (home + interview practice). */
export const FIGMA_JOB: Job = {
  id: "mystic-motion",
  role: "Software Engineer",
  title: "Humanoid Robotics Software Engineer",
  company: "Mystic Motion Labs",
  shortName: "Mystic Motion",
  city: "Medford, MA",
  miles: 2,
  employees: 85,
  founded: 2019,
  payPerHour: 28,
  jobType: "Full-time",
  term: "Summer 2027",
  posted: "1 hr ago",
  benefits: ["Health Insurance"],
  breaks: "~85 employees (scenario minimum is 100)",
};

const ALL_BENEFITS: Benefit[] = ["Health Insurance", "Dental", "401k Match"];

// Scenario card: full-time, ≤ 10 miles from Medford, 100+ employees, health insurance.
// Most jobs fit it; the rest break exactly one criterion, visibly on the job details page.
export const JOB_POOL: Job[] = [
  {
    id: "fellsway", role: "Robotics Engineer", title: "Robotics Software Engineer, Manipulation",
    company: "Fellsway Robotics", shortName: "Fellsway", city: "Somerville, MA", miles: 3,
    employees: 240, founded: 2014, payPerHour: 42, jobType: "Full-time", posted: "12 mins ago",
    benefits: ALL_BENEFITS, breaks: null,
  },
  {
    id: "harbor-kinetics", role: "Software Engineer", title: "Software Engineer, Warehouse Robotics",
    company: "Harbor Kinetics", shortName: "Harbor Kinetics", city: "Everett, MA", miles: 4,
    employees: 410, founded: 2011, payPerHour: 45, jobType: "Full-time", posted: "25 mins ago",
    benefits: ["Health Insurance", "401k Match"], breaks: null,
  },
  {
    id: "spot-pond", role: "Controls Engineer", title: "Controls Software Engineer, Legged Robots",
    company: "Spot Pond Systems", shortName: "Spot Pond", city: "Stoneham, MA", miles: 3,
    employees: 150, founded: 2016, payPerHour: 40, jobType: "Full-time", posted: "40 mins ago",
    benefits: ["Health Insurance", "Dental"], breaks: null,
  },
  {
    id: "brickyard", role: "Perception Engineer", title: "Perception Engineer, Computer Vision",
    company: "Brickyard Bots", shortName: "Brickyard", city: "Cambridge, MA", miles: 5,
    employees: 320, founded: 2013, payPerHour: 47, jobType: "Full-time", posted: "1 hr ago",
    benefits: ALL_BENEFITS, breaks: null,
  },
  {
    id: "lantern", role: "Autonomy Engineer", title: "Autonomy Software Engineer, Field Robots",
    company: "Lantern Robotics", shortName: "Lantern", city: "Woburn, MA", miles: 6,
    employees: 180, founded: 2018, payPerHour: 44, jobType: "Full-time", posted: "2 hrs ago",
    benefits: ["Health Insurance", "401k Match"], breaks: null,
  },
  {
    id: "mill-pond", role: "Embedded Engineer", title: "Embedded Software Engineer, Motor Control",
    company: "Mill Pond Devices", shortName: "Mill Pond", city: "Malden, MA", miles: 3,
    employees: 130, founded: 2009, payPerHour: 39, jobType: "Full-time", posted: "3 hrs ago",
    benefits: ["Health Insurance"], breaks: null,
  },
  {
    id: "riverbend", role: "ML Engineer", title: "Machine Learning Engineer, Robot Learning",
    company: "Riverbend Robotics", shortName: "Riverbend", city: "Boston, MA", miles: 6,
    employees: 560, founded: 2012, payPerHour: 50, jobType: "Full-time", posted: "5 hrs ago",
    benefits: ALL_BENEFITS, breaks: null,
  },
  {
    id: "wellington", role: "Simulation Engineer", title: "Simulation Software Engineer, Robot Fleets",
    company: "Wellington Labs", shortName: "Wellington", city: "Arlington, MA", miles: 4,
    employees: 270, founded: 2015, payPerHour: 43, jobType: "Full-time", posted: "30 mins ago",
    benefits: ["Health Insurance", "Dental"], breaks: null,
  },
  {
    id: "merrimack", role: "Robotics Engineer", title: "Robotics Software Engineer, Drones",
    company: "Merrimack Motion", shortName: "Merrimack", city: "Lowell, MA", miles: 22,
    employees: 300, founded: 2010, payPerHour: 46, jobType: "Full-time", posted: "45 mins ago",
    benefits: ["Health Insurance", "401k Match"], breaks: "22 miles away (scenario limit is 10)",
  },
  {
    id: "tiny-torque", role: "Software Engineer", title: "Founding Software Engineer, Robot Arms",
    company: "Tiny Torque", shortName: "Tiny Torque", city: "Somerville, MA", miles: 2,
    employees: 25, founded: 2023, payPerHour: 38, jobType: "Full-time", posted: "20 mins ago",
    benefits: ["Health Insurance"], breaks: "~25 employees (scenario minimum is 100)",
  },
  {
    id: "granite", role: "Robotics Intern", title: "Robotics Software Engineering Intern",
    company: "Granite Robotics", shortName: "Granite", city: "Cambridge, MA", miles: 5,
    employees: 900, founded: 2005, payPerHour: 30, jobType: "Internship", posted: "1 hr ago",
    benefits: ["Health Insurance"], breaks: "internship, not full-time",
  },
  {
    id: "clipper", role: "Test Engineer", title: "Robotics Test Engineer (Part-time)",
    company: "Clipper Robotics", shortName: "Clipper", city: "Medford, MA", miles: 1,
    employees: 210, founded: 2017, payPerHour: 32, jobType: "Part-time", posted: "15 mins ago",
    benefits: ["Health Insurance", "Dental"], breaks: "part-time, not full-time",
  },
];

const ALL_JOBS = [FIGMA_JOB, ...JOB_POOL];
export const findJob = (id: string | null | undefined) => ALL_JOBS.find((job) => job.id === id) ?? null;

// ---- Display helpers (job details page) ----

export const formatJobLocation = (job: Job) => `${job.city} • ${job.miles} ${job.miles === 1 ? "mile" : "miles"}`;
export const formatJobCompany = (job: Job) =>
  `~${job.employees.toLocaleString("en-US")} employees • founded in ${job.founded}`;
export const formatJobTerms = (job: Job) => `Paid, $${job.payPerHour}/hr • ${job.term ?? job.jobType} • Posted ${job.posted}`;

/** Does this job meet one of the participant's must-haves? Unset fields use the Figma examples, like the pills. */
function meets(job: Job, kind: MustHaveKind, p: Preferences) {
  switch (kind) {
    case "jobType":
      return job.jobType.toLowerCase() === (p.jobType ?? EXAMPLE_JOB_TYPE).trim().toLowerCase();
    case "distance":
      return job.miles <= (p.locationRangeMiles ?? EXAMPLE_RANGE_MILES);
    case "salary":
      return p.salaryMinPerHour === null || job.payPerHour >= p.salaryMinPerHour;
    case "companySize":
      return job.employees >= (p.companySizeMin ?? COMPANY_SIZE_INITIAL);
    case "benefits":
      return effectiveBenefits(p).every((benefit) => job.benefits.includes(benefit));
  }
}

// The job details Figma lists these must-haves, in this order (pay is shown in the details instead).
const JOB_PAGE_ORDER: MustHaveKind[] = ["jobType", "companySize", "benefits", "distance"];

/** "Matching MUST-HAVES" on the job details page: only the saved must-haves this job actually meets. */
export function matchingMustHaves(job: Job, p: Preferences): MustHave[] {
  const pills = mustHaves(p).filter((pill) => JOB_PAGE_ORDER.includes(pill.kind) && meets(job, pill.kind, p));
  return pills.sort((a, b) => JOB_PAGE_ORDER.indexOf(a.kind) - JOB_PAGE_ORDER.indexOf(b.kind));
}

// ---- Store: the current alert's job (in memory) and the last job applied to (persisted) ----

export type AlertJob = { job: Job; /** Increments with every alert, so the job page starts fresh each time. */ n: number };

const APPLIED_KEY = "jobBeacon.appliedJob";
const NO_ALERT: AlertJob = { job: FIGMA_JOB, n: 0 };
const listeners = new Set<() => void>();
let currentAlert: AlertJob = NO_ALERT;
let queue: Job[] = [];
let applied: Job | null = null; // null = not read from storage yet

const emit = () => listeners.forEach((listener) => listener());
function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function shuffled(jobs: Job[]) {
  const copy = [...jobs];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/** Picks the next job for a new alert. */
export function startJobAlert(): Job {
  if (queue.length === 0) {
    queue = shuffled(JOB_POOL);
    // Don't show the same job twice in a row across a reshuffle.
    if (queue[0].id === currentAlert.job.id) queue.push(queue.shift()!);
  }
  currentAlert = { job: queue.shift()!, n: currentAlert.n + 1 };
  emit();
  return currentAlert.job;
}

/** The job in the current (or last) alert; the Figma example before any alert. */
export const useAlertJob = () => useSyncExternalStore(subscribe, () => currentAlert, () => NO_ALERT);

function readApplied(): Job {
  if (applied === null) {
    let id: string | null = null;
    try {
      id = localStorage.getItem(APPLIED_KEY);
    } catch {
      // Storage unavailable: fall back to the Figma example.
    }
    applied = findJob(id) ?? FIGMA_JOB;
  }
  return applied;
}

/** The last job the participant applied to (home's Interview Practice card, interview practice). */
export const useAppliedJob = () => useSyncExternalStore(subscribe, readApplied, () => FIGMA_JOB);

export function markApplied(job: Job) {
  applied = job;
  try {
    localStorage.setItem(APPLIED_KEY, job.id);
  } catch {
    // Storage unavailable: it just won't survive a reload.
  }
  emit();
}

/** Reset simulation. */
export function clearJobs() {
  try {
    localStorage.removeItem(APPLIED_KEY);
  } catch {
    // Nothing was saved.
  }
  applied = null;
  currentAlert = NO_ALERT;
  queue = [];
  emit();
}
