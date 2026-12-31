"use client";
import Link from "next/link";
import { useState } from "react";
import { auth, api } from "./lib";
export default function Shell({ children }) {
  const { data } = auth.useSession();
  const [q, setQ] = useState(""), [chat, setChat] = useState(""), [busy, setBusy] = useState(false), [open, setOpen] = useState(false);
  async function ask(e) {
    e.preventDefault(); setBusy(true);
    try { setChat((await api("/assistant", "POST", { message: q })).reply); } catch (x) { setChat(x.message); }
    setBusy(false);
  }
  return (<>
    <nav className="flex flex-wrap items-center gap-4 bg-white p-4 shadow-sm">
      <Link href="/" className="mr-auto text-xl font-bold text-emerald-800">Bechedaw.com</Link>
      <Link href="/listings">Browse Listings</Link>
      {data ? <><Link href="/dashboard">Dashboard</Link><button onClick={() => auth.signOut().then(() => location.assign("/"))}>Logout</button></>
        : <><Link href="/login">Login</Link><Link href="/register" className="btn">Register</Link></>}
    </nav>
    <main className="mx-auto min-h-screen max-w-6xl p-4">{children}</main>
    <div className="fixed bottom-4 right-4 w-72 text-sm">
      {open && <form onSubmit={ask} className="card mb-2 space-y-2"><p className="max-h-48 overflow-auto whitespace-pre-wrap">{busy ? "Thinking..." : chat || "What are you looking for?"}</p><input required value={q} onChange={(e) => setQ(e.target.value)} /><button className="btn" disabled={busy}>Ask</button></form>}
      <button className="btn float-right" onClick={() => setOpen(!open)}>Bechedaw Assistant</button>
    </div>
    <footer className="bg-emerald-950 p-8 text-center text-white">© 2026 Bechedaw.com · Buy and sell pre-owned goods</footer>
  </>);
}
