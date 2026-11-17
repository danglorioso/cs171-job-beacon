"use client";

import { useState } from "react";
import { INITIAL_NOTIFICATIONS } from "../data";
import type { Notification } from "../types";
import NotificationCard from "./NotificationCard";

const CREAM = "#F3F3EF";

function EmptyNotifications() {
  return <p className="flex h-full items-center justify-center text-[22px] leading-[27px]">Notifications cleared on November 9th, 2026</p>;
}

function NotificationsList({ notifications }: { notifications: Notification[] }) {
  if (notifications.length === 0) return <EmptyNotifications />;

  return (
    <div className="notifications-list h-[calc(100%-24px)] overflow-y-auto pr-[29px]">
      <div className="flex flex-col gap-[15px]">
        {notifications.map((notification) => <NotificationCard key={notification.id} notification={notification} />)}
      </div>
    </div>
  );
}

export default function NotificationsScreen() {
  const [notifications, setNotifications] = useState<Notification[]>(INITIAL_NOTIFICATIONS);
  const hasNotifications = notifications.length > 0;

  return (
    <div className="flex h-full min-h-full flex-col text-black" style={{ backgroundColor: CREAM }}>
      <header className="relative flex h-[63px] shrink-0 items-center justify-center bg-white">
        <button type="button" className="absolute left-[36px] top-[20px] text-[17px] leading-none text-[#004cff]">&lt; Home</button>
        <h1 className="text-[20px] font-bold leading-none">Notifications</h1>
      </header>
      <main className="relative min-h-0 flex-1 pl-[34px] pr-[17px] pt-[13px] pb-[23px]">
        <section className="h-full rounded-[17px] bg-white py-[10px] pl-[13px] pr-0"><NotificationsList notifications={notifications} /></section>
        <button type="button" onClick={() => setNotifications([])} className="absolute bottom-[30px] right-[67px] text-[17px] leading-none text-[#004cff] cursor-pointer">Clear All</button>
      </main>
    </div>
  );
}
