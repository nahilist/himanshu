"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUp, Bot, RotateCcw, X } from "lucide-react";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
}

const WELCOME_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "assistant",
  content:
    "Hi! I'm Himanshu AI. Ask me about Himanshu's projects, skills, or anything general — in English, Hindi, or Hinglish.",
};

const STARTER_PROMPTS = [
  { label: "Projects", prompt: "Tell me about Himanshu's key projects." },
  { label: "Tech stack", prompt: "What skills and tech stack does Himanshu use?" },
  { label: "Education", prompt: "What is Himanshu's background and education?" },
  { label: "Contact", prompt: "How can I contact Himanshu or see his links?" },
] as const;

function renderMessageText(text: string) {
  return text.split(/(https?:\/\/[^\s]+)/g).map((part, index) => {
    if (!part.startsWith("http://") && !part.startsWith("https://")) return part;
    const match = part.match(/^(https?:\/\/[^\s]+?)([.,!?;:)]*)$/);
    const url = match?.[1] ?? part;
    const trailing = match?.[2] ?? "";
    return (
      <span key={index}>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2 hover:opacity-80"
        >
          {url}
        </a>
        {trailing}
      </span>
    );
  });
}

export function EdgePortfolioBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const nextIdRef = useRef(0);

  useEffect(() => {
    if (!isOpen) return;

    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 180);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      endRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isLoading, error, isOpen]);

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || isLoading) return;

    const userMessage: ChatMessage = {
      id: `user-${++nextIdRef.current}`,
      role: "user",
      content: trimmed,
    };

    const nextMessages = [...messages, userMessage];
    setMessages(nextMessages);
    setInput("");
    setError(null);
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextMessages
            .filter((msg) => msg.id !== WELCOME_MESSAGE.id)
            .map(({ role, content }) => ({ role, content })),
        }),
      });

      const data = (await response.json().catch(() => null)) as
        | { reply?: string; error?: string }
        | null;

      if (!response.ok || !data?.reply) {
        throw new Error(
          data?.error || "Something went wrong. Please try again in a moment.",
        );
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${++nextIdRef.current}`,
          role: "assistant",
          content: data.reply!,
        },
      ]);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to connect right now. Please try again.",
      );
    } finally {
      setIsLoading(false);
      inputRef.current?.focus();
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void sendMessage(input);
  };

  const handleReset = () => {
    if (isLoading) return;
    setMessages([WELCOME_MESSAGE]);
    setError(null);
    inputRef.current?.focus();
  };

  return (
    <>
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Ask AI — open Himanshu AI chat"
          aria-expanded={isOpen}
          className="group fixed right-0 top-1/2 z-50 flex h-[156px] w-[60px] -translate-y-1/2 translate-x-[22%] items-center justify-center transition-transform duration-300 ease-out hover:translate-x-0 focus-visible:translate-x-0 focus-visible:outline-none"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 60 156"
            className="pointer-events-none absolute inset-0 size-full drop-shadow-[0_10px_22px_rgba(0,0,0,0.14)]"
          >
            <path
              d="M 60 0 C 60 14, 46 18, 30 18 C 14 18, 4 30, 4 46 L 4 110 C 4 126, 14 138, 30 138 C 46 138, 60 142, 60 156 Z"
              fill="#ffffff"
              fillOpacity="0.96"
              stroke="#d4d4d8"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
          </svg>
          <span className="relative z-10 flex h-[112px] w-[40px] flex-col items-center justify-between rounded-full bg-gradient-to-b from-neutral-800 via-neutral-950 to-black py-3 text-white shadow-[0_10px_24px_-6px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.22)] ring-1 ring-black/40 group-focus-visible:ring-2 group-focus-visible:ring-neutral-950">
            <span className="relative flex items-center justify-center">
              <Bot className="size-[17px] text-white" strokeWidth={1.9} aria-hidden="true" />
              <span className="absolute -right-1 -top-1 flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-80" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.9)] ring-1 ring-neutral-950" />
              </span>
            </span>
            <span className="select-none text-[11px] font-medium tracking-[0.05em] text-white/95 [writing-mode:vertical-rl] rotate-180">
              Ask AI
            </span>
            <ArrowDown
              className="size-3.5 text-white/80 transition-transform duration-300 group-hover:translate-y-0.5"
              strokeWidth={1.8}
              aria-hidden="true"
            />
          </span>
        </button>
      )}

      <div
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
        className={`fixed inset-0 z-[80] bg-black/20 backdrop-blur-[1.5px] transition-opacity duration-300 ${isOpen ? "opacity-100" : "pointer-events-none opacity-0"}`}
      />

      <div className="pointer-events-none fixed inset-y-0 right-0 z-[85] flex w-full items-end justify-end p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:items-center sm:p-5">
        <section
          role="dialog"
          aria-modal="true"
          aria-label="Himanshu AI chat"
          aria-hidden={!isOpen}
          inert={!isOpen}
          className={`pointer-events-auto flex h-[min(68dvh,480px)] w-full max-w-[370px] flex-col overflow-hidden rounded-[1.5rem] border border-black/10 bg-white text-neutral-950 shadow-[0_24px_70px_-20px_rgba(0,0,0,0.3)] transition-all duration-300 ease-out sm:h-[min(78dvh,560px)] sm:max-w-[390px] sm:rounded-[1.75rem] ${isOpen ? "translate-x-0 opacity-100" : "pointer-events-none translate-x-[112%] opacity-0"}`}
        >
          <header className="flex items-center justify-between border-b border-black/[0.07] px-4 py-3.5">
            <div className="flex items-center gap-2.5">
              <span className="relative flex size-8 items-center justify-center rounded-full bg-neutral-950 text-white">
                <Bot className="size-4" strokeWidth={1.9} aria-hidden="true" />
                <span className="absolute -bottom-0.5 -right-0.5 size-2.5 rounded-full bg-emerald-500 ring-2 ring-white" />
              </span>
              <div>
                <h2 className="text-sm font-semibold leading-tight tracking-tight text-neutral-950">
                  Himanshu AI
                </h2>
                <p className="text-[11px] leading-tight text-neutral-500">
                  Portfolio &amp; general assistant
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              {messages.length > 1 && (
                <button
                  type="button"
                  onClick={handleReset}
                  disabled={isLoading}
                  aria-label="Reset chat"
                  title="New chat"
                  className="flex size-8 items-center justify-center rounded-full border border-black/10 text-neutral-600 transition-colors hover:border-black hover:text-black disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950"
                >
                  <RotateCcw className="size-3.5" strokeWidth={1.8} />
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close chat"
                className="flex size-8 items-center justify-center rounded-full border border-black/10 text-neutral-700 transition-colors hover:border-black hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950"
              >
                <X className="size-4" strokeWidth={1.8} />
              </button>
            </div>
          </header>

          <div
            className="flex-1 space-y-3 overflow-y-auto px-4 py-4"
            aria-live="polite"
          >
            {messages.map((message) => {
              const isUser = message.role === "user";
              return (
                <div
                  key={message.id}
                  className={`flex ${isUser ? "justify-end" : "justify-start"}`}
                >
                  <p
                    className={`max-w-[85%] whitespace-pre-wrap break-words rounded-2xl px-3.5 py-2.5 text-[13.5px] leading-relaxed ${
                      isUser
                        ? "rounded-br-sm bg-neutral-950 text-white"
                        : "rounded-bl-sm border border-black/[0.06] bg-neutral-100 text-neutral-900"
                    }`}
                  >
                    {renderMessageText(message.content)}
                  </p>
                </div>
              );
            })}

            {messages.length === 1 && !isLoading && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {STARTER_PROMPTS.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => void sendMessage(item.prompt)}
                    className="rounded-full border border-black/12 bg-white px-3 py-1.5 text-xs font-medium text-neutral-700 transition-colors hover:border-neutral-950 hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            )}

            {isLoading && (
              <div className="flex justify-start" aria-label="Himanshu AI is typing">
                <div className="inline-flex items-center gap-1 rounded-2xl rounded-bl-sm border border-black/[0.06] bg-neutral-100 px-4 py-3">
                  <span className="size-1.5 animate-bounce rounded-full bg-neutral-500 [animation-delay:0ms]" />
                  <span className="size-1.5 animate-bounce rounded-full bg-neutral-500 [animation-delay:150ms]" />
                  <span className="size-1.5 animate-bounce rounded-full bg-neutral-500 [animation-delay:300ms]" />
                </div>
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="rounded-2xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs leading-relaxed text-red-700"
              >
                {error}
              </div>
            )}

            <div ref={endRef} />
          </div>

          <form
            onSubmit={handleSubmit}
            className="border-t border-black/[0.07] bg-white p-3"
          >
            <div className="flex items-center gap-2 rounded-full border border-black/15 bg-neutral-50 py-1.5 pl-4 pr-1.5 transition-colors focus-within:border-neutral-900 focus-within:bg-white">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask about Himanshu or anything..."
                maxLength={2000}
                aria-label="Message Himanshu AI"
                className="min-w-0 flex-1 bg-transparent text-sm text-neutral-950 placeholder:text-neutral-500 focus:outline-none"
              />
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                aria-label="Send message"
                className="flex size-8 shrink-0 items-center justify-center rounded-full bg-neutral-950 text-white transition-all hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950"
              >
                <ArrowUp className="size-4" strokeWidth={2} />
              </button>
            </div>
          </form>
        </section>
      </div>
    </>
  );
}
