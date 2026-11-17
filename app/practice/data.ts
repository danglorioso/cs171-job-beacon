export const JOB_OPTIONS = [
  "Mystic Motion Labs",
  "Quarry Hill Robotics",
  "Northfield Dynamics",
  "Retro Robots",
] as const;

export const TECHNICAL_QUESTIONS = [
  {
    prompt: "A robot arm joint overshoots its target and oscillates before settling. How would you tune its PID controller?",
    detail: "Why? This job post mentions “tuning controllers on real arms” and C++/ROS 2.",
  },
  {
    prompt: "A ROS 2 node receives camera frames faster than it can process them. How would you prevent latency from building up?",
    detail: "Why? This role involves writing reliable software for perception and control systems.",
  },
  {
    prompt: "A robotic gripper occasionally misses its target after the arm is recalibrated. How would you investigate the issue?",
    detail: "Why? The team needs engineers who can debug hardware and software together.",
  },
  {
    prompt: "You need to add a safety stop to a motion-planning service. What conditions would trigger it, and how would you test it?",
    detail: "Why? Real-world robot software must behave safely when sensors or commands fail.",
  },
] as const;

export const QUESTION_COUNT = TECHNICAL_QUESTIONS.length;
