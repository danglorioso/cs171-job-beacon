export type Company = "amazon" | "google" | "meta";

export type Notification = {
  id: string;
  title: string;
  location: string;
  time: string;
  applied?: boolean;
  company: Company;
};
