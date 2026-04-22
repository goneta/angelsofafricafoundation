"use client";

import { useState, useEffect, useRef } from "react";
import { Send, MessageSquare, User } from "lucide-react";

interface Message {
  id: string;
  content: string;
  fromUserId: string;
  toUserId: string;
  readAt: string | null;
  createdAt: string;
  from: { id: string; name: string | null; email: string };
  to: { id: string; name: string | null; email: string };
}

interface Client {
  id: string;
  name: string | null;
  email: string;
}

interface Props {
  locale: string;
  currentUserId: string;
  isAdmin: boolean;
  initialMessages: Message[];
  clients: Client[];
}

const l = {
  fr: {
    messages: "Messages",
    typeMessage: "Écrire un message...",
    send: "Envoyer",
    noMessages: "Aucun message",
    startConversation: "Envoyez un message à l'équipe ONG KIDS",
    selectClient: "Sélectionnez un client",
    noClients: "Aucun client",
    today: "Aujourd'hui",
  },
  en: {
    messages: "Messages",
    typeMessage: "Type a message...",
    send: "Send",
    noMessages: "No messages",
    startConversation: "Send a message to the ONG KIDS team",
    selectClient: "Select a client",
    noClients: "No clients",
    today: "Today",
  },
};

function formatTime(dateStr: string) {
  const d = new Date(dateStr);
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function formatDate(dateStr: string, locale: string) {
  const d = new Date(dateStr);
  const today = new Date();
  if (d.toDateString() === today.toDateString()) return locale === "fr" ? "Aujourd'hui" : "Today";
  return d.toLocaleDateString(locale === "fr" ? "fr-FR" : "en-US", { month: "short", day: "numeric" });
}

export function MessagesClient({ locale, currentUserId, isAdmin, initialMessages, clients }: Props) {
  const t = l[locale as "fr" | "en"] ?? l.fr;
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [content, setContent] = useState("");
  const [selectedClientId, setSelectedClientId] = useState<string>(clients[0]?.id ?? "");
  const [sending, setSending] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  const visibleMessages = isAdmin
    ? messages.filter(
        (m) =>
          m.fromUserId === selectedClientId ||
          m.toUserId === selectedClientId
      )
    : messages;

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [visibleMessages]);

  // Poll for new messages every 5s
  useEffect(() => {
    const poll = setInterval(async () => {
      const res = await fetch("/api/messages");
      if (res.ok) {
        const data = await res.json();
        setMessages(data);
      }
    }, 5000);
    return () => clearInterval(poll);
  }, []);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;
    setSending(true);

    const body: { content: string; toUserId?: string } = { content };
    if (isAdmin && selectedClientId) body.toUserId = selectedClientId;

    const res = await fetch("/api/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    if (res.ok) {
      const newMsg = await res.json();
      setMessages((prev) => [...prev, newMsg]);
      setContent("");
    }
    setSending(false);
  };

  // Group messages by date
  const grouped: { date: string; msgs: Message[] }[] = [];
  for (const msg of visibleMessages) {
    const dateLabel = formatDate(msg.createdAt, locale);
    const last = grouped[grouped.length - 1];
    if (last?.date === dateLabel) {
      last.msgs.push(msg);
    } else {
      grouped.push({ date: dateLabel, msgs: [msg] });
    }
  }

  return (
    <div className="min-h-[calc(100vh-64px)] bg-gray-50 dark:bg-gray-950 flex flex-col">
      <div className="max-w-4xl w-full mx-auto flex flex-col flex-1 px-4 sm:px-6 py-6 gap-4">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
          <MessageSquare size={22} className="text-emerald-600 dark:text-emerald-400" />
          {t.messages}
        </h1>

        <div className="flex flex-1 gap-4">
          {/* Admin: client selector sidebar */}
          {isAdmin && (
            <div className="w-56 shrink-0 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden">
              <div className="p-3 border-b border-gray-100 dark:border-gray-700 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                {t.selectClient}
              </div>
              <div className="overflow-y-auto max-h-96">
                {clients.length === 0 ? (
                  <div className="p-4 text-sm text-gray-400 dark:text-gray-500">{t.noClients}</div>
                ) : (
                  clients.map((client) => {
                    const unread = messages.filter(
                      (m) => m.fromUserId === client.id && !m.readAt
                    ).length;
                    return (
                      <button
                        key={client.id}
                        onClick={() => setSelectedClientId(client.id)}
                        className={`w-full text-left p-3 flex items-center gap-2 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors ${selectedClientId === client.id ? "bg-emerald-50 dark:bg-emerald-900/20 border-l-2 border-emerald-500" : ""}`}
                      >
                        <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center flex-shrink-0">
                          <User size={14} className="text-gray-500" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                            {client.name ?? client.email}
                          </p>
                          {client.name && (
                            <p className="text-xs text-gray-400 truncate">{client.email}</p>
                          )}
                        </div>
                        {unread > 0 && (
                          <span className="bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center flex-shrink-0">
                            {unread}
                          </span>
                        )}
                      </button>
                    );
                  })
                )}
              </div>
            </div>
          )}

          {/* Chat area */}
          <div className="flex-1 flex flex-col bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden">
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 min-h-0" style={{ maxHeight: "60vh" }}>
              {visibleMessages.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full py-16 text-center">
                  <MessageSquare size={40} className="text-gray-300 dark:text-gray-600 mb-3" />
                  <p className="text-gray-500 dark:text-gray-400 font-medium">{t.noMessages}</p>
                  {!isAdmin && <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">{t.startConversation}</p>}
                </div>
              ) : (
                <>
                  {grouped.map(({ date, msgs }) => (
                    <div key={date}>
                      <div className="flex items-center gap-3 mb-3">
                        <div className="flex-1 h-px bg-gray-100 dark:bg-gray-700" />
                        <span className="text-xs text-gray-400 dark:text-gray-500 font-medium">{date}</span>
                        <div className="flex-1 h-px bg-gray-100 dark:bg-gray-700" />
                      </div>
                      <div className="space-y-2">
                        {msgs.map((msg) => {
                          const isOwn = msg.fromUserId === currentUserId;
                          return (
                            <div key={msg.id} className={`flex ${isOwn ? "justify-end" : "justify-start"}`}>
                              <div className={`max-w-xs sm:max-w-md lg:max-w-lg`}>
                                {!isOwn && (
                                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-1 ml-1">
                                    {msg.from.name ?? msg.from.email}
                                  </p>
                                )}
                                <div
                                  className={`px-4 py-2.5 rounded-2xl text-sm ${
                                    isOwn
                                      ? "bg-emerald-600 text-white rounded-br-sm"
                                      : "bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white rounded-bl-sm"
                                  }`}
                                >
                                  {msg.content}
                                </div>
                                <p className={`text-xs text-gray-400 mt-0.5 ${isOwn ? "text-right" : "text-left"} ml-1 mr-1`}>
                                  {formatTime(msg.createdAt)}
                                </p>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                  <div ref={bottomRef} />
                </>
              )}
            </div>

            {/* Input */}
            <form
              onSubmit={handleSend}
              className="p-4 border-t border-gray-100 dark:border-gray-700 flex gap-3 items-end"
            >
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    if (content.trim()) handleSend(e as any);
                  }
                }}
                placeholder={t.typeMessage}
                rows={1}
                className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm resize-none"
              />
              <button
                type="submit"
                disabled={sending || !content.trim() || (isAdmin && !selectedClientId)}
                className="bg-emerald-600 text-white p-2.5 rounded-xl hover:bg-emerald-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
