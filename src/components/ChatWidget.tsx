"use client";
import { useState, useRef, useEffect } from "react";

interface Message {
  from: "user" | "bot";
  text: string;
}

const responses: Record<string, string> = {
  seo: "Our SEO practice covers technical audits, content strategy, link building, and local SEO. Clients typically see around 340% organic traffic growth within six months. Happy to go deeper on any of those.",
  ppc: "We run precision-targeted campaigns across Google and Meta — retargeting, A/B testing, the works. Average client ROAS sits at 5.2×. We're careful with every dollar.",
  "web design": "We build fast, modern sites with Next.js and React — designed to convert, not just look nice. Our last three clients saw 60%+ increases in qualified leads post-launch.",
  web: "We build fast, modern sites with Next.js and React — designed to convert, not just look nice. Our last three clients saw 60%+ increases in qualified leads post-launch.",
  social: "We handle strategy, content creation, community management, and analytics across all major platforms. The goal is always building engaged communities, not just follower counts.",
  services: "We focus on four areas:\n\n· Search & SEO\n· Paid Media\n· Web Design\n· Social & Content\n\nWhich one are you most interested in?",
  pricing: "We tailor pricing to scope and goals — monthly retainers start around $2,500. Book a free consultation and we'll put together something specific for your situation.",
  price: "We tailor pricing to scope and goals — monthly retainers start around $2,500. Book a free consultation and we'll put together something specific for your situation.",
  cost: "We tailor pricing to scope and goals — monthly retainers start around $2,500. Book a free consultation and we'll put together something specific for your situation.",
  contact: "Best way to reach us is hello@apexdigital.com — or book a free 30-minute strategy call through the site. We'd love to hear about what you're working on.",
  hello: "Hi there. I'm the Apex Digital assistant — I can answer questions about our services, approach, or how to get started. What can I help with?",
  hi: "Hi there. I'm the Apex Digital assistant — I can answer questions about our services, approach, or how to get started. What can I help with?",
  hey: "Hi there. I'm the Apex Digital assistant — I can answer questions about our services, approach, or how to get started. What can I help with?",
};

function getBotResponse(input: string): string {
  const lower = input.toLowerCase();
  for (const [key, value] of Object.entries(responses)) {
    if (lower.includes(key)) return value;
  }
  return "Good question. I can help with info about our services — SEO, Paid Media, Web Design, or Social — as well as pricing and getting in touch. What would you like to know?";
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { from: "bot", text: "Hi — welcome to Apex Digital. Ask me anything about our services, pricing, or how to get started." },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  const send = () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setMessages((m) => [...m, { from: "user", text: userMsg }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages((m) => [...m, { from: "bot", text: getBotResponse(userMsg) }]);
    }, 800 + Math.random() * 400);
  };

  return (
    <>
      {/* Toggle button */}
      <button
        onClick={() => setOpen(!open)}
        className={`fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500 ${
          open
            ? "bg-zinc-100 text-zinc-500 hover:bg-zinc-200 rotate-0"
            : "bg-primary text-white hover:bg-primary-hover shadow-lg shadow-black/10"
        }`}
        aria-label={open ? "Close chat" : "Open chat"}
      >
        {open ? (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
        ) : (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zM21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
        )}
      </button>

      {/* Chat panel */}
      <div className={`fixed bottom-24 right-6 z-50 w-[360px] max-w-[calc(100vw-3rem)] bg-white rounded-2xl border border-border-light shadow-2xl shadow-black/[0.08] flex flex-col overflow-hidden transition-all duration-300 origin-bottom-right ${
        open ? "opacity-100 scale-100 pointer-events-auto" : "opacity-0 scale-95 pointer-events-none"
      }`} style={{ height: "460px" }}>
        {/* Header */}
        <div className="px-6 py-5 border-b border-border-light">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <span className="text-white text-xs font-medium">a.</span>
            </div>
            <div>
              <div className="text-sm font-medium text-primary">apex.digital</div>
              <div className="text-xs text-text-tertiary flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />
                Typically replies instantly
              </div>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-[85%] px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                  m.from === "user"
                    ? "bg-primary text-white rounded-2xl rounded-br-md"
                    : "bg-zinc-50 text-text rounded-2xl rounded-bl-md border border-border-light"
                }`}
              >
                {m.text}
              </div>
            </div>
          ))}
          {typing && (
            <div className="flex justify-start">
              <div className="bg-zinc-50 border border-border-light rounded-2xl rounded-bl-md px-4 py-3 flex gap-1.5 items-center">
                <span className="w-1.5 h-1.5 bg-text-tertiary rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                <span className="w-1.5 h-1.5 bg-text-tertiary rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                <span className="w-1.5 h-1.5 bg-text-tertiary rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>

        {/* Input */}
        <div className="border-t border-border-light px-4 py-3 flex gap-2 items-center">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send()}
            placeholder="Ask a question..."
            className="flex-1 bg-transparent text-sm outline-none text-primary placeholder:text-text-tertiary"
          />
          <button
            onClick={send}
            disabled={!input.trim()}
            className="text-text-tertiary hover:text-primary disabled:opacity-30 transition-all duration-200 p-1"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 10.5L12 3m0 0l7.5 7.5M12 3v18" /></svg>
          </button>
        </div>
      </div>
    </>
  );
}
