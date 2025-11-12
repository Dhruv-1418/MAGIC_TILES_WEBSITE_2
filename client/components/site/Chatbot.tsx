import { useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface Msg { id: string; from: "bot" | "user"; text: string; }

const QUICK_REPLIES = [
  { key: "collections", label: "🧱 Show me tile collections" },
  { key: "quote", label: "💰 I need a price quote" },
  { key: "where", label: "📦 Where can I buy your tiles?" },
  { key: "support", label: "📞 Connect with customer support" },
];

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([{
    id: crypto.randomUUID(),
    from: "bot",
    text: "👋 Welcome to Magic Ceramic Tiles! I’m Magic Assistant, here to help you find the perfect tiles for your space.",
  }]);
  const [input, setInput] = useState("");
  const boxRef = useRef<HTMLDivElement>(null);

  const handleQuick = (key: string) => {
    if (key === "collections") {
      pushUser("Show me tile collections");
      pushBot(
        "Great choice! Here are our top wall tile collections: \n\n• Glossy Finish\n• Matte Texture\n• 3D Designer Tiles\n\nWould you like residential or commercial designs?"
      );
    } else if (key === "quote") {
      pushUser("I need a price quote");
      pushBot(
        "Sure! Please share your name, email, and preferred tile type — we’ll send you design options and pricing within 24 hours!"
      );
    } else if (key === "where") {
      pushUser("Where can I buy your tiles?");
      pushBot(
        "You can purchase directly from us or via our authorized distributors. Share your city and we’ll connect you with the nearest partner."
      );
    } else if (key === "support") {
      pushUser("Connect with customer support");
      pushBot("I’ve alerted our team. You can also email raj.vachhani1418@gmail.com or call 9904400183.");
    }
    scrollToBottom();
  };

  const pushUser = (text: string) => setMessages((m) => [...m, { id: crypto.randomUUID(), from: "user", text }]);
  const pushBot = (text: string) => setMessages((m) => [...m, { id: crypto.randomUUID(), from: "bot", text }]);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    const text = input.trim();
    setInput("");
    pushUser(text);
    const lower = text.toLowerCase();
    if (lower.includes("wall")) {
      pushBot("Great choice! Explore our residential wall tiles here 👉 /products");
      pushBot("Would you like me to send you a free quote or catalog?");
    } else if (lower.includes("residential")) {
      pushBot("Perfect! You can explore our residential designs here 👉 /products");
      pushBot("Would you like me to send you a free quote or catalog?");
    } else if (lower.includes("yes")) {
      pushBot("Please share your name, email, and preferred tile type — we’ll send options and pricing within 24 hours!");
    } else {
      pushBot("I’m here to help. Try a quick action below, or ask about wall, floor, bathroom, kitchen or outdoor tiles.");
    }
    scrollToBottom();
  };

  const scrollToBottom = () => {
    requestAnimationFrame(() => {
      boxRef.current?.scrollTo({ top: boxRef.current.scrollHeight, behavior: "smooth" });
    });
  };

  return (
    <div>
      {open && (
        <div className="fixed bottom-24 right-6 z-50 w-[min(92vw,380px)] rounded-xl border bg-background shadow-xl">
          <div className="flex items-center justify-between border-b px-4 py-3">
            <div className="font-semibold">Magic Assistant</div>
            <button aria-label="Close" className="h-8 w-8 rounded-md hover:bg-accent" onClick={() => setOpen(false)}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>
          </div>
          <div ref={boxRef} className="max-h-[50vh] overflow-y-auto px-4 py-3 space-y-3">
            {messages.map((m) => (
              <div key={m.id} className={m.from === "bot" ? "text-sm" : "text-sm text-right"}>
                <div className={m.from === "bot" ? "inline-block rounded-lg bg-secondary px-3 py-2" : "inline-block rounded-lg bg-primary text-primary-foreground px-3 py-2"}>
                  {m.text}
                </div>
              </div>
            ))}
            <div className="flex flex-wrap gap-2 pt-1">
              {QUICK_REPLIES.map((q) => (
                <Button key={q.key} variant="outline" size="sm" onClick={() => handleQuick(q.key)}>
                  {q.label}
                </Button>
              ))}
            </div>
          </div>
          <form onSubmit={onSubmit} className="flex items-center gap-2 border-t p-3">
            <Input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Type your message..." aria-label="Message" />
            <Button type="submit">Send</Button>
          </form>
        </div>
      )}
      <button
        className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-lg hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-ring"
        onClick={() => setOpen((v) => !v)}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="opacity-90"><path d="M12 3C6.5 3 2 6.8 2 11.5c0 2.5 1.3 4.7 3.4 6.2V22l3.1-1.7c1 .3 2 .5 3.1.5 5.5 0 10-3.8 10-8.5S17.5 3 12 3Z"/></svg>
        Chat with Magic
      </button>
    </div>
  );
}
