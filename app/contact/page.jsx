"use client";
import { useState } from "react";
import { run } from "@/components/ui";
import { api } from "@/lib/api";
export default function Contact() {
  const [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    setBusy(true);
    await run(() => api("/notifications/contact", { method: "POST", body: Object.fromEntries(new FormData(form)) }), () => form.reset());
    setBusy(false);
  }
  return (
    <div className="wrap grid gap-10 py-12 md:grid-cols-2">
      <div className="space-y-3"><h1 className="text-4xl font-bold">Contact us</h1><p>Questions about an order, a listing or your seller application? Write to us.</p><p>support@bechedaw.khl<br />+880 1700-000000<br />Khulna, Bangladesh</p></div>
      <form onSubmit={submit} className="card-surface grid gap-4 p-6">
        <label className="field">Name<input name="name" required minLength={2} className="input" /></label>
        <label className="field">Email<input name="email" type="email" required className="input" /></label>
        <label className="field">Message<textarea name="message" required minLength={10} maxLength={1000} rows={5} className="textarea" /></label>
        <button className="btn btn-primary" disabled={busy}>{busy ? "Sending…" : "Send message"}</button>
      </form>
    </div>
  );
}
