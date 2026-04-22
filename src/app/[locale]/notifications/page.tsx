"use client";

import { useEffect, useState } from "react";
import { Bell, CheckCheck, Heart, MessageSquare, Info } from "lucide-react";
import { useLocale } from "next-intl";
import Link from "next/link";

interface Notification {
  id: string;
  type: string;
  title: string;
  titleEn: string | null;
  body: string;
  bodyEn: string | null;
  readAt: string | null;
  link: string | null;
  createdAt: string;
}

export default function NotificationsPage() {
  const locale = useLocale();
  const fr = locale === "fr";
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/notifications")
      .then((r) => r.json())
      .then((data) => {
        setNotifications(Array.isArray(data) ? data : []);
        setLoading(false);
      });
  }, []);

  const markRead = async (id: string) => {
    await fetch(`/api/notifications/${id}/read`, { method: "PATCH" });
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, readAt: new Date().toISOString() } : n))
    );
  };

  const markAllRead = async () => {
    const unread = notifications.filter((n) => !n.readAt);
    await Promise.all(unread.map((n) => fetch(`/api/notifications/${n.id}/read`, { method: "PATCH" })));
    setNotifications((prev) => prev.map((n) => ({ ...n, readAt: n.readAt ?? new Date().toISOString() })));
  };

  const getTitle = (n: Notification) => (fr ? n.title : (n.titleEn ?? n.title));
  const getBody = (n: Notification) => (fr ? n.body : (n.bodyEn ?? n.body));

  const unreadCount = notifications.filter((n) => !n.readAt).length;

  const Icon = ({ type }: { type: string }) => {
    if (type === "MESSAGE") return <MessageSquare size={18} className="text-blue-500" />;
    if (type === "DONATION") return <Heart size={18} className="text-emerald-500 fill-emerald-500" />;
    return <Info size={18} className="text-gray-500" />;
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <Bell size={22} className="text-emerald-600 dark:text-emerald-400" />
            {fr ? "Notifications" : "Notifications"}
            {unreadCount > 0 && (
              <span className="bg-red-500 text-white text-xs rounded-full px-2 py-0.5 font-normal">
                {unreadCount}
              </span>
            )}
          </h1>
          {unreadCount > 0 && (
            <button
              onClick={markAllRead}
              className="text-sm text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1"
            >
              <CheckCheck size={15} />
              {fr ? "Tout marquer comme lu" : "Mark all as read"}
            </button>
          )}
        </div>

        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-16 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 animate-pulse" />
            ))}
          </div>
        ) : notifications.length === 0 ? (
          <div className="py-20 text-center">
            <Bell size={40} className="mx-auto mb-4 text-gray-300 dark:text-gray-600" />
            <p className="text-gray-500 dark:text-gray-400">
              {fr ? "Aucune notification" : "No notifications"}
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {notifications.map((n) => {
              const content = (
                <div
                  className={`bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-4 flex gap-3 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors ${!n.readAt ? "border-l-4 border-l-emerald-500" : ""}`}
                  onClick={() => { if (!n.readAt) markRead(n.id); }}
                >
                  <div className="w-9 h-9 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center flex-shrink-0">
                    <Icon type={n.type} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-medium text-gray-900 dark:text-white ${!n.readAt ? "font-semibold" : ""}`}>
                      {getTitle(n)}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5 line-clamp-2">
                      {getBody(n)}
                    </p>
                    <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                      {new Date(n.createdAt).toLocaleString(fr ? "fr-FR" : "en-US", {
                        month: "short",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>
                  {!n.readAt && (
                    <div className="w-2 h-2 bg-emerald-500 rounded-full mt-1 flex-shrink-0" />
                  )}
                </div>
              );

              return n.link ? (
                <Link key={n.id} href={n.link}>
                  {content}
                </Link>
              ) : (
                <div key={n.id}>{content}</div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
