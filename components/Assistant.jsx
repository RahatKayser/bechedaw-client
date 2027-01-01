"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { MessageCircle, Send, X } from "lucide-react";
import { api, money } from "@/lib/api";
import { Img } from "./ui";

const HELLO = { role: "assistant", text: "Hi, I am Bechedaw Assistant. Tell me what you need, like “a used iPhone under 30,000 BDT in Dhaka”, or ask how buying and selling works." };

export default function Assistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([HELLO]);
  const [busy, setBusy] = useState(false);
  const end = useRef(null);
  useEffect(() => { end.current?.scrollIntoView({ block: "nearest" }); }, [messages, busy, open]);

  async function send(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const text = new FormData(form).get("text").trim();
    if (!text || busy) return;
    form.reset();
    const next = [...messages, { role: "user", text }];
    setMessages(next);
    setBusy(true);
    try {
      const history = next.filter((m) => m !== HELLO && !m.failed).slice(-10).map((m) => ({ role: m.role, text: m.text.slice(0, 1000) }));
      const data = await api("/assistant", { method: "POST", body: { messages: history } });
      setMessages([...next, { role: "assistant", text: data.reply, listings: data.listings }]);
    } catch (error) {
      setMessages([...next, { role: "assistant", text: error.message, failed: true }]);
    }
    setBusy(false);
  }

  return (
    <div className="fixed bottom-4 right-4 z-40">
      {open ? (
        <section className="card-surface flex h-[32rem] max-h-[80vh] w-[min(22rem,calc(100vw-2rem))] flex-col shadow-2xl" aria-label="Bechedaw Assistant">
          <header className="flex items-center justify-between rounded-t-[inherit] bg-primary px-4 py-3 text-primary-content">
            <strong>Bechedaw Assistant</strong>
            <button aria-label="Close chat" onClick={() => setOpen(false)}><X size={18} /></button>
          </header>
          <div className="flex-1 space-y-3 overflow-y-auto p-3 text-sm" aria-live="polite">
            {messages.map((m, i) => (
              <div key={i} className={m.role === "user" ? "chat chat-end" : "chat chat-start"}>
                <div className={`chat-bubble whitespace-pre-wrap ${m.role === "user" ? "chat-bubble-primary" : ""} ${m.failed ? "chat-bubble-error" : ""}`}>{m.text}</div>
                {m.listings?.map((l) => (
                  <Link key={l._id} href={`/listings/${l._id}`} onClick={() => setOpen(false)} className="card-surface mt-2 flex w-64 gap-2 p-2 hover:border-primary">
                    <Img src={l.image} alt="" className="size-14 rounded-md" />
                    <span className="min-w-0"><span className="block truncate font-medium">{l.title}</span><span className="block text-primary">{money(l.price)}, {l.location}</span></span>
                  </Link>
                ))}
              </div>
            ))}
            {busy && <div className="chat chat-start"><div className="chat-bubble"><span className="loading loading-dots" /></div></div>}
            <div ref={end} />
          </div>
          <form onSubmit={send} className="flex gap-2 border-t border-base-300 p-3">
            <input name="text" maxLength={500} autoComplete="off" aria-label="Your question" placeholder="Ask about products" className="input input-sm flex-1" />
            <button className="btn btn-primary btn-sm" disabled={busy} aria-label="Send"><Send size={16} /></button>
          </form>
        </section>
      ) : (
        <button onClick={() => setOpen(true)} className="btn btn-primary btn-circle btn-lg shadow-xl" aria-label="Open Bechedaw Assistant"><MessageCircle /></button>
      )}
    </div>
  );
}
