"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, MessageCircleHeart, RotateCcw, Sparkles, Square, X } from "lucide-react";

const STORAGE_KEY = "sleek-chat-v1";
const TEASER_KEY = "sleek-teaser-dismissed";

const WELCOME = {
  role: "assistant",
  content:
    "Hey gorgeous! I'm **Sleek**, your Dimplesluxe hair bestie 💕 Tell me the look you're dreaming of and I'll match you with the perfect texture, length and bundle count.",
};

const STARTERS = [
  "Help me choose a texture",
  "How many bundles do I need?",
  "What's in stock right now?",
  "Tell me about crochet hair",
  "Delivery & returns",
];

// ---------------------------------------------------------------------------
// Tiny, safe markdown renderer: **bold**, [links](/path), bullet lists
// ---------------------------------------------------------------------------
function toInternalPath(href) {
  if (href.startsWith("/")) return href;
  const match = href.match(/^https?:\/\/(www\.)?dimplesluxe\.com(\/.*)?$/i);
  return match ? match[2] || "/" : null;
}

function renderInline(text, keyPrefix, onNavigate) {
  const parts = [];
  const pattern = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\))/g;
  let last = 0;
  let match;
  let i = 0;
  while ((match = pattern.exec(text))) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    const token = match[0];
    const key = `${keyPrefix}-${i++}`;
    if (token.startsWith("**")) {
      parts.push(<strong key={key} className="font-black">{token.slice(2, -2)}</strong>);
    } else {
      const [, label, href] = token.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
      const internal = toInternalPath(href);
      const linkClass = "font-bold text-[#c30059] underline decoration-[#ff1783]/50 underline-offset-[3px] hover:decoration-[#ff1783]";
      if (internal) {
        parts.push(<Link key={key} href={internal} onClick={onNavigate} className={linkClass}>{label}</Link>);
      } else if (/^https:\/\//i.test(href)) {
        parts.push(<a key={key} href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>{label}</a>);
      } else {
        parts.push(label);
      }
    }
    last = match.index + token.length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

function RichText({ text, onNavigate }) {
  const blocks = [];
  let list = null;
  text.split("\n").forEach((rawLine, index) => {
    const line = rawLine.trimEnd();
    const bullet = line.match(/^\s*(?:[-*•]|\d+[.)])\s+(.*)$/);
    if (bullet) {
      if (!list) {
        list = [];
        blocks.push({ type: "list", items: list });
      }
      list.push(bullet[1]);
      return;
    }
    list = null;
    if (line.trim()) blocks.push({ type: "p", text: line.replace(/^#+\s*/, "") });
    else if (index) blocks.push({ type: "gap" });
  });

  return (
    <div className="space-y-1.5">
      {blocks.map((block, index) => {
        if (block.type === "list") {
          return (
            <ul key={index} className="space-y-1.5 py-0.5">
              {block.items.map((item, j) => (
                <li key={j} className="flex gap-2">
                  <span className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff1783]" />
                  <span>{renderInline(item, `${index}-${j}`, onNavigate)}</span>
                </li>
              ))}
            </ul>
          );
        }
        if (block.type === "gap") return <div key={index} className="h-1" />;
        return <p key={index}>{renderInline(block.text, `${index}`, onNavigate)}</p>;
      })}
    </div>
  );
}

function Avatar({ size = "h-8 w-8", icon = 15 }) {
  return (
    <span className={`relative grid ${size} shrink-0 place-items-center rounded-full bg-[#ff1783] text-black shadow-[0_0_0_2px_#fff]`}>
      <Sparkles size={icon} strokeWidth={2.4} />
    </span>
  );
}

function TypingDots() {
  return (
    <span className="flex items-center gap-1 py-1" aria-label="Sleek is typing">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="h-2 w-2 rounded-full bg-[#ff1783]"
          animate={{ y: [0, -5, 0], opacity: [0.45, 1, 0.45] }}
          transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15 }}
        />
      ))}
    </span>
  );
}

// ---------------------------------------------------------------------------
// Main widget
// ---------------------------------------------------------------------------
export default function SleekChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([WELCOME]);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const [waiting, setWaiting] = useState(false);
  const [error, setError] = useState("");
  const [showTeaser, setShowTeaser] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [enabled, setEnabled] = useState(false);

  const scrollRef = useRef(null);
  const inputRef = useRef(null);
  const abortRef = useRef(null);
  const stickToBottom = useRef(true);
  const messagesRef = useRef(messages);
  messagesRef.current = messages;

  // Only show Sleek once the server confirms the bot is configured
  useEffect(() => {
    let active = true;
    fetch("/api/chat", { cache: "no-store" })
      .then((response) => (response.ok ? response.json() : { enabled: false }))
      .then((data) => active && setEnabled(Boolean(data.enabled)))
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  // Restore conversation for this browser session
  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || "null");
      if (Array.isArray(saved) && saved.length) setMessages(saved);
    } catch {}
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated || streaming) return;
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-40)));
    } catch {}
  }, [messages, hydrated, streaming]);

  // Friendly teaser bubble a few seconds after landing
  useEffect(() => {
    if (!enabled || sessionStorage.getItem(TEASER_KEY)) return undefined;
    const timer = window.setTimeout(() => setShowTeaser(true), 4000);
    return () => window.clearTimeout(timer);
  }, [enabled]);

  const dismissTeaser = () => {
    setShowTeaser(false);
    try {
      sessionStorage.setItem(TEASER_KEY, "1");
    } catch {}
  };

  // Lock page scroll on phones while open, Escape to close, focus input on desktop
  useEffect(() => {
    if (!open) return undefined;
    const isPhone = window.matchMedia("(max-width: 639px)").matches;
    const previous = document.body.style.overflow;
    if (isPhone) document.body.style.overflow = "hidden";
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    if (window.matchMedia("(pointer: fine)").matches) {
      window.requestAnimationFrame(() => inputRef.current?.focus());
    }
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Keep the newest message in view unless the shopper scrolled up to read
  useEffect(() => {
    const el = scrollRef.current;
    if (el && stickToBottom.current) el.scrollTop = el.scrollHeight;
  }, [messages, waiting, open, error]);

  const onScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    stickToBottom.current = el.scrollHeight - el.scrollTop - el.clientHeight < 80;
  };

  const autoGrow = () => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 120)}px`;
  };

  const send = useCallback(
    async (rawText) => {
      const text = String(rawText ?? input).trim();
      if (!text || streaming) return;

      const history = [...messagesRef.current, { role: "user", content: text }];
      messagesRef.current = [...history, { role: "assistant", content: "" }];
      setMessages(messagesRef.current);
      setInput("");
      setError("");
      setStreaming(true);
      setWaiting(true);
      stickToBottom.current = true;
      window.requestAnimationFrame(autoGrow);

      const controller = new AbortController();
      abortRef.current = controller;
      let reply = "";

      try {
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: history.filter((m) => m.content).slice(-20) }),
          signal: controller.signal,
        });

        if (!response.ok || !response.body) {
          const data = await response.json().catch(() => ({}));
          throw new Error(data.error || "I couldn't connect just now.");
        }

        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          reply += decoder.decode(value, { stream: true });
          setWaiting(false);
          setMessages((current) => {
            const next = [...current];
            next[next.length - 1] = { role: "assistant", content: reply };
            return next;
          });
        }
        if (!reply.trim()) throw new Error("I lost my train of thought there. Could you ask that again?");
      } catch (err) {
        if (err?.name === "AbortError") {
          if (!reply.trim()) setMessages((current) => current.slice(0, -1));
        } else {
          setMessages((current) => (reply.trim() ? current : current.slice(0, -1)));
          setError(err?.message || "Something went wrong. Please try again.");
        }
      } finally {
        setStreaming(false);
        setWaiting(false);
        abortRef.current = null;
      }
    },
    [input, streaming]
  );

  const stop = () => abortRef.current?.abort();

  const retry = () => {
    const current = messagesRef.current;
    const index = current.map((m) => m.role).lastIndexOf("user");
    if (index < 0) return;
    const text = current[index].content;
    messagesRef.current = current.slice(0, index);
    setMessages(messagesRef.current);
    send(text);
  };

  const reset = () => {
    abortRef.current?.abort();
    setMessages([WELCOME]);
    setError("");
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {}
  };

  const openChat = () => {
    dismissTeaser();
    setOpen(true);
  };

  const closeOnNavigate = () => {
    if (window.matchMedia("(max-width: 639px)").matches) setOpen(false);
  };

  const onlyWelcome = messages.length === 1;

  if (!enabled) return null;

  return (
    <>
      {/* Launcher + teaser */}
      <AnimatePresence>
        {!open && (
          <motion.div
            key="launcher"
            initial={{ opacity: 0, y: 16, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 380, damping: 28 }}
            className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-[60] flex flex-col items-end gap-3 sm:right-6"
          >
            <AnimatePresence>
              {showTeaser && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="relative max-w-[260px] rounded-2xl rounded-br-md border border-black/10 bg-white p-4 pr-9 text-sm font-semibold leading-5 text-black shadow-[0_18px_50px_rgba(0,0,0,.18)]"
                >
                  <button type="button" onClick={openChat} className="text-left">
                    Hey gorgeous 💕 Need help finding your perfect hair? Ask me anything!
                  </button>
                  <button
                    type="button"
                    onClick={dismissTeaser}
                    className="absolute right-2 top-2 grid h-7 w-7 place-items-center rounded-full text-black/40 transition hover:bg-black/5 hover:text-black"
                    aria-label="Dismiss message"
                  >
                    <X size={14} />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            <button
              type="button"
              onClick={openChat}
              className="group relative flex h-14 items-center gap-3 rounded-full bg-black py-2 pl-2 pr-5 text-white shadow-[0_16px_40px_rgba(255,23,131,.35)] ring-2 ring-[#ff1783] transition hover:-translate-y-0.5 hover:shadow-[0_20px_50px_rgba(255,23,131,.5)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff1783]"
              aria-label="Chat with Sleek by Dimples"
            >
              <span className="absolute -inset-1 -z-10 animate-ping rounded-full bg-[#ff1783]/25 [animation-duration:2.6s]" />
              <span className="grid h-10 w-10 place-items-center rounded-full bg-[#ff1783] text-black transition group-hover:rotate-12">
                <MessageCircleHeart size={20} strokeWidth={2.3} />
              </span>
              <span className="flex flex-col items-start leading-none">
                <span className="text-[0.78rem] font-black uppercase tracking-[0.08em]">Chat with Sleek</span>
                <span className="mt-1 flex items-center gap-1.5 text-[0.62rem] font-semibold text-white/60">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Online now
                </span>
              </span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chat panel */}
      <AnimatePresence>
        {open && (
          <motion.section
            key="panel"
            role="dialog"
            aria-modal="false"
            aria-label="Sleek by Dimples chat"
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 360, damping: 32 }}
            style={{ transformOrigin: "bottom right" }}
            className="fixed inset-0 z-[65] flex h-[100dvh] flex-col overflow-hidden bg-[#fbf8fa] text-black sm:inset-auto sm:bottom-6 sm:right-6 sm:h-[min(680px,calc(100dvh-3rem))] sm:w-[400px] sm:rounded-[28px] sm:border sm:border-black/10 sm:shadow-[0_30px_90px_rgba(0,0,0,.28)]"
          >
            {/* Header */}
            <header className="relative shrink-0 overflow-hidden bg-black px-4 pb-4 pt-[max(1rem,env(safe-area-inset-top))] text-white sm:pt-4">
              <div className="pointer-events-none absolute -right-10 -top-16 h-40 w-40 rounded-full border-[26px] border-[#ff1783] opacity-60" />
              <div className="relative flex items-center gap-3">
                <span className="relative">
                  <Avatar size="h-11 w-11" icon={20} />
                  <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-black bg-emerald-400" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[1.02rem] font-black uppercase leading-none tracking-[-0.02em]">
                    Sleek <span className="text-[#ff5da6]">by Dimples</span>
                  </p>
                  <p className="mt-1.5 text-[0.7rem] font-semibold text-white/60">
                    {streaming ? "Typing…" : "Your AI hair bestie · replies instantly"}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={reset}
                  className="grid h-10 w-10 place-items-center rounded-full text-white/70 transition hover:bg-white/10 hover:text-white"
                  aria-label="Start a new chat"
                  title="New chat"
                >
                  <RotateCcw size={17} />
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="grid h-10 w-10 place-items-center rounded-full text-white/70 transition hover:bg-white/10 hover:text-white"
                  aria-label="Close chat"
                >
                  <X size={20} />
                </button>
              </div>
            </header>
            <div className="h-1 shrink-0 bg-gradient-to-r from-[#ff1783] via-[#ff8cc2] to-[#ff1783]" />

            {/* Messages */}
            <div
              ref={scrollRef}
              onScroll={onScroll}
              className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain px-4 py-5"
              aria-live="polite"
            >
              {messages.map((message, index) => {
                const isUser = message.role === "user";
                const isLast = index === messages.length - 1;
                if (!isUser && !message.content && !(isLast && waiting)) return null;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.22 }}
                    className={`flex items-end gap-2 ${isUser ? "justify-end" : "justify-start"}`}
                  >
                    {!isUser && <Avatar size="h-7 w-7" icon={13} />}
                    <div
                      className={`max-w-[82%] px-4 py-2.5 text-[0.92rem] leading-6 ${
                        isUser
                          ? "rounded-[20px] rounded-br-md bg-[#ff1783] font-semibold text-black"
                          : "rounded-[20px] rounded-bl-md border border-black/[.06] bg-white text-black/85 shadow-[0_4px_18px_rgba(0,0,0,.05)]"
                      }`}
                    >
                      {isUser ? (
                        <p className="whitespace-pre-wrap break-words">{message.content}</p>
                      ) : message.content ? (
                        <RichText text={message.content} onNavigate={closeOnNavigate} />
                      ) : (
                        <TypingDots />
                      )}
                    </div>
                  </motion.div>
                );
              })}

              {onlyWelcome && (
                <div className="flex flex-wrap gap-2 pl-9">
                  {STARTERS.map((starter) => (
                    <button
                      key={starter}
                      type="button"
                      onClick={() => send(starter)}
                      className="rounded-full border border-[#ff1783]/40 bg-white px-3.5 py-2 text-[0.8rem] font-bold text-[#c30059] transition hover:-translate-y-0.5 hover:border-[#ff1783] hover:bg-[#ff1783] hover:text-black"
                    >
                      {starter}
                    </button>
                  ))}
                </div>
              )}

              {error && (
                <div className="ml-9 rounded-2xl border border-[#ff1783]/30 bg-[#fff0f7] px-4 py-3 text-sm text-black/75">
                  <p>{error}</p>
                  <button type="button" onClick={retry} className="mt-2 text-xs font-black uppercase tracking-[0.12em] text-[#c30059] underline underline-offset-4">
                    Try again
                  </button>
                </div>
              )}
            </div>

            {/* Composer */}
            <form
              onSubmit={(event) => {
                event.preventDefault();
                send();
              }}
              className="shrink-0 border-t border-black/10 bg-white px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3"
            >
              <div className="flex items-end gap-2 rounded-[24px] border border-black/15 bg-[#fbf8fa] py-1.5 pl-4 pr-1.5 transition focus-within:border-[#ff1783] focus-within:bg-white focus-within:shadow-[0_0_0_4px_rgba(255,23,131,.12)]">
                <label htmlFor="sleek-input" className="sr-only">Message Sleek</label>
                <textarea
                  id="sleek-input"
                  ref={inputRef}
                  rows={1}
                  value={input}
                  maxLength={1500}
                  onChange={(event) => {
                    setInput(event.target.value);
                    autoGrow();
                  }}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
                      event.preventDefault();
                      send();
                    }
                  }}
                  placeholder="Ask about textures, lengths, delivery…"
                  className="max-h-[120px] min-h-[40px] flex-1 resize-none bg-transparent py-2 text-base leading-6 text-black outline-none placeholder:text-black/40 sm:text-[0.92rem]"
                />
                {streaming ? (
                  <button
                    type="button"
                    onClick={stop}
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-black text-white transition hover:bg-[#c30059]"
                    aria-label="Stop reply"
                  >
                    <Square size={14} fill="currentColor" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={!input.trim()}
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#ff1783] text-black transition hover:scale-105 hover:bg-black hover:text-white disabled:scale-100 disabled:bg-black/10 disabled:text-black/30"
                    aria-label="Send message"
                  >
                    <ArrowUp size={19} strokeWidth={2.6} />
                  </button>
                )}
              </div>
              <p className="mt-2 text-center text-[0.62rem] font-medium text-black/40">
                Sleek is an AI assistant and can make mistakes. Prices &amp; stock at checkout are final.
              </p>
            </form>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}
