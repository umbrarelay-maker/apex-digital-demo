"use client";
import { useState, useRef, useEffect } from "react";

interface Message {
  from: "user" | "bot";
  text: string;
}

const responses: Record<string, string> = {
  seo: "Our SEO services include technical audits, content strategy, link building, and local SEO. We've helped clients achieve an average 340% increase in organic traffic within 6 months. Want to learn more about a specific area?",
  ppc: "We manage Google Ads, Meta Ads, retargeting campaigns, and perform rigorous A/B testing. Our clients see an average 5.2x ROAS. We optimize every dollar for maximum conversions.",
  "web design": "We build beautiful, blazing-fast websites using modern tech like Next.js and React. Our sites are designed to convert — clients see up to 68% more qualified leads after launch.",
  "social media": "Our social media team handles strategy, content creation, community management, and analytics. We build engaged communities that amplify your brand across all major platforms.",
  services: "We offer four core services:\n\n🔍 SEO & Content\n🎯 PPC & Paid Media\n💻 Web Design & Dev\n📱 Social Media\n\nWhich one interests you most?",
  pricing: "Our pricing is tailored to each client's needs and goals. We offer flexible monthly retainers starting from $2,500/mo. Book a free consultation and we'll put together a custom proposal for you!",
  contact: "You can reach us at hello@apexdigital.com or book a free 30-minute strategy call through our website. We'd love to chat about your goals!",
  hello: "Hey there! 👋 I'm the Apex Digital assistant. I can tell you about our services (SEO, PPC, Web Design, Social Media), pricing, or help you get in touch. What are you curious about?",
  hi: "Hey there! 👋 I'm the Apex Digital assistant. I can tell you about our services (SEO, PPC, Web Design, Social Media), pricing, or help you get in touch. What are you curious about?",
};

function getBotResponse(input: string): string {
  const lower = input.toLowerCase();
  for (const [key, value] of Object.entries(responses)) {
    if (lower.includes(key)) return value;
  }
  return "Great question! I'd be happy to help. You can ask me about our services (SEO, PPC, Web Design, Social Media), pricing, or how to get in touch. What would you like to know?";
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { from: "bot", text: "Hi! 👋 Welcome to Apex Digital. How can I help you today? Ask me about our services, pricing, or anything else!" },
  ]);
  const [input, setInput] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setMessages((m) => [...m, { from: "user", text: userMsg }]);
    setInput("");
    setTimeout(() => {
      setMessages((m) => [...m, { from: "bot", text: getBotResponse(userMsg) }]);
    }, 600);
  };

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-primary hover:bg-primary-dark text-white rounded-full shadow-lg shadow-primary/30 flex items-center justify-center transition-all hover:scale-110"
      >
        {open ? (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
        ) : (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
        )}
      </button>

      {/* Chat Panel */}
      {open && (
        <div className="fixed bottom-24 right-6 z-50 w-[360px] max-w-[calc(100vw-3rem)] bg-white rounded-2xl shadow-2xl border border-gray-100 flex flex-col overflow-hidden" style={{ height: "480px" }}>
          {/* Header */}
          <div className="bg-gradient-to-r from-primary to-primary-dark p-4 flex items-center gap-3">
            <div className="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center text-white font-bold text-sm">AD</div>
            <div>
              <div className="text-white font-semibold text-sm">Apex Digital</div>
              <div className="text-white/70 text-xs flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-green-400 rounded-full" /> Online now
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed whitespace-pre-line ${
                    m.from === "user"
                      ? "bg-primary text-white rounded-br-md"
                      : "bg-gray-100 text-dark rounded-bl-md"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
            <div ref={endRef} />
          </div>

          {/* Input */}
          <div className="border-t p-3 flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Ask about our services..."
              className="flex-1 bg-gray-50 rounded-full px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/30 text-dark"
            />
            <button
              onClick={send}
              className="bg-primary hover:bg-primary-dark text-white w-10 h-10 rounded-full flex items-center justify-center transition-colors shrink-0"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M12 5l7 7-7 7" /></svg>
            </button>
          </div>
        </div>
      )}
    </>
  );
}
