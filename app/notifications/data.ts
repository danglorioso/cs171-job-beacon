import type { Notification } from "./types";

export const INITIAL_NOTIFICATIONS: Notification[] = [
  { id: "google-now", title: "Software Engineer @ Google", location: "Medford, MA", time: "Now", company: "google" },
  { id: "amazon-3m", title: "IT Intern @ Amazon Web Services", location: "New York City, NY", time: "3m ago", applied: true, company: "amazon" },
  { id: "meta-1153", title: "Software Engineer @ Meta", location: "Sunnyvale, CA", time: "11:53pm", company: "meta" },
  { id: "google-earlier", title: "Software Engineer @ Google", location: "Medford, MA", time: "10:45pm", company: "google" },
  { id: "amazon-earlier", title: "IT Intern @ Amazon Web Services", location: "New York City, NY", time: "10:12pm", applied: true, company: "amazon" },
  { id: "meta-earlier", title: "Software Engineer @ Meta", location: "Sunnyvale, CA", time: "9:48pm", company: "meta" },
];
