import type { Job } from "../components/jobs";

export const JOB_OPTIONS = [
  "Mystic Motion Labs",
  "Quarry Hill Robotics",
  "Northfield Dynamics",
  "Retro Robots",
] as const;

export type PracticeQuestion = {
  prompt: string;
  detail: string;
  /** Short sample answer, shown as bullets after "Reveal answer". */
  answer: readonly string[];
};

export type PracticeSet = "technical" | "behavioral" | "company";

export const TECHNICAL_QUESTIONS: readonly PracticeQuestion[] = [
  {
    prompt: "A robot arm joint overshoots its target and oscillates before settling. How would you tune its PID controller?",
    detail: "Why? This job post mentions “tuning controllers on real arms” and C++/ROS 2.",
    answer: [
      "Lower Kp to cut the overshoot.",
      "Raise Kd to damp the oscillation.",
      "Add Ki only to remove steady-state error, then retest on the real arm.",
    ],
  },
  {
    prompt: "A ROS 2 node receives camera frames faster than it can process them. How would you prevent latency from building up?",
    detail: "Why? This role involves writing reliable software for perception and control systems.",
    answer: [
      "Set the subscriber QoS to keep last, depth 1, so old frames are dropped.",
      "Check each frame’s timestamp and skip stale ones.",
      "Move heavy processing to its own thread or node.",
    ],
  },
  {
    prompt: "A robotic gripper occasionally misses its target after the arm is recalibrated. How would you investigate the issue?",
    detail: "Why? The team needs engineers who can debug hardware and software together.",
    answer: [
      "Compare commanded vs. measured joint positions after calibration.",
      "Re-check the camera-to-arm transform (TF).",
      "Log every miss: a constant offset means calibration, random misses mean noise.",
    ],
  },
  {
    prompt: "You need to add a safety stop to a motion-planning service. What conditions would trigger it, and how would you test it?",
    detail: "Why? Real-world robot software must behave safely when sensors or commands fail.",
    answer: [
      "Trigger on lost sensor data, command timeouts, joint or force limits, or the e-stop.",
      "Unit-test each trigger on its own.",
      "Inject faults in simulation before testing on the real robot.",
    ],
  },
];

export const BEHAVIORAL_QUESTIONS: readonly PracticeQuestion[] = [
  {
    prompt: "Tell me about a time you worked on a team project with a tight deadline. What was your role?",
    detail: "Why? Robotics teams build hardware and software together, so they look for strong teammates.",
    answer: [
      "Situation: a 4-person class robot with two weeks until the demo.",
      "Action: I owned the navigation code and ran short daily check-ins.",
      "Result: the robot worked at the demo, and we finished a day early.",
    ],
  },
  {
    prompt: "Describe a time you disagreed with a teammate about a technical decision. How did you resolve it?",
    detail: "Why? Engineers on this team review each other’s designs and code every day.",
    answer: [
      "Situation: we disagreed on which sensor to use for obstacle detection.",
      "Action: we tested both for a day and compared the results.",
      "Result: we picked the better one and stayed on good terms.",
    ],
  },
  {
    prompt: "Tell me about a project where you had to work with people outside your team, like users or another group.",
    detail: "Why? This role works with hardware, testing, and product people, not just software.",
    answer: [
      "Situation: we built a delivery robot for our department’s front office.",
      "Action: I met the staff weekly and showed demos instead of slides.",
      "Result: they asked for a quieter route, and we added it.",
    ],
  },
  {
    prompt: "Describe a time you took ownership of a problem that wasn’t assigned to you.",
    detail: "Why? Small robotics teams count on engineers who fix problems without being asked.",
    answer: [
      "Situation: our lab robot’s build broke and nobody owned it.",
      "Action: I found the cause, fixed it, and wrote setup notes.",
      "Result: new members got running in an hour instead of a day.",
    ],
  },
  {
    prompt: "Tell me about a time something you built failed. What did you do next?",
    detail: "Why? Robots fail in the real world, so interviewers want to see how you recover.",
    answer: [
      "Situation: my line-following robot crashed at its first demo.",
      "Action: I logged sensor data and found a lighting problem.",
      "Result: I added startup calibration, and it passed the retest.",
    ],
  },
];

const CURRENT_YEAR = 2026;

/** "About <company>" questions, filled in from the applied job. */
export function companyQuestions(job: Job): readonly PracticeQuestion[] {
  const age = CURRENT_YEAR - job.founded;
  const size = job.employees < 100
    ? `A small team (~${job.employees} people), so I’d own real work early.`
    : `About ${job.employees.toLocaleString("en-US")} people: big enough to learn from, small enough to ship.`;
  const culture = age <= 5
    ? `Founded in ${job.founded}: a young startup that values speed and ownership.`
    : age <= 12
      ? `Founded in ${job.founded}: a growing company that values learning and teamwork.`
      : `Founded in ${job.founded}: an established company that values reliable, well-tested work.`;

  return [
    {
      prompt: `Why do you want to work at ${job.company}?`,
      detail: `Why? Interviewers want to know you chose ${job.shortName} on purpose.`,
      answer: [
        `The ${job.title} role matches my robotics coursework.`,
        size,
        `It’s in ${job.city}, close enough to work hands-on with the robots.`,
      ],
    },
    {
      prompt: `What do you know about ${job.shortName}’s values and culture, and how would you fit in?`,
      detail: `Why? Teams hire people who will work well the way they already work.`,
      answer: [
        culture,
        "Give one example where you showed that same value.",
        "Quote one value from their website word for word.",
      ],
    },
    {
      prompt: `What do you know about ${job.shortName}’s products, and how would your role help them?`,
      detail: `Why? Interviewers check that you researched ${job.shortName} before applying.`,
      answer: [
        "Name one product and who uses it.",
        "Connect it to a project you built, like a class robot on ROS 2.",
        "Ask one question about what they’re building next.",
      ],
    },
  ];
}

export function practiceQuestions(set: PracticeSet, job: Job): readonly PracticeQuestion[] {
  if (set === "technical") return TECHNICAL_QUESTIONS;
  if (set === "behavioral") return BEHAVIORAL_QUESTIONS;
  return companyQuestions(job);
}

/** Card title, also used in the question header and on the complete screen. */
export function practiceSetLabel(set: PracticeSet, job: Job) {
  if (set === "technical") return "Technical";
  if (set === "behavioral") return "Behavioral";
  return `About ${job.shortName}`;
}
