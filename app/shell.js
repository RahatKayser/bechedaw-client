"use client";
import Link from "next/link";
import { useState } from "react";
import { auth, api } from "./lib";
const links = [["/", "Home"], ["/listings", "Browse Listings"], ["/categories", "Categories"], ["/about", "About Us"], ["/contact", "Contact"]];
export default function Shell({ children }) {
  const { data } = auth.useSession(), u = data?.user;
  const [menu, setMenu] = useState(false), [open, setOpen] = useState(false), [reply, setReply] = useState(""), [busy, setBusy] = useState(false);
  async function ask(e) {
    e.preventDefault(); setBusy(true);
    try { setReply((await api("/assistant", "POST", { message: e.target.q.value })).reply); } catch (x) { setReply(x.message); }
    setBusy(false);
  }
  const nav = links.map(([h, t]) => <Link key={h} href={h} className="hover:text-emerald-700" onClick={() => setMenu(false)}>{t}</Link>);
  return (<>
    <header className="flex flex-wrap items-center gap-4 bg-white p-4 shadow-sm">
      <Link href="/" className="mr-auto text-xl font-bold text-emerald-800">♻ Bechedaw.com</Link>
      <button className="btn lg:hidden" aria-label="Menu" onClick={() => setMenu(!menu)}>☰</button>
      <div className={`${menu ? "flex" : "hidden"} w-full flex-col gap-3 lg:flex lg:w-auto lg:flex-row lg:items-center`}>
        {nav}
        <form action="/listings"><input name="q" placeholder="Search products" /></form>
        {u ? <details className="relative"><summary className="cursor-pointer">{u.image ? <img src={u.image} alt={u.name} className="inline h-8 w-8 rounded-full object-cover" /> : u.name}</summary>
          <div className="card z-10 flex w-44 flex-col gap-2 lg:absolute lg:right-0">
            <Link href="/dashboard">Dashboard</Link><Link href="/dashboard">My Orders</Link>
            {u.role === "seller" && u.sellerStatus === "approved" && <Link href="/dashboard/seller/listings">My Listings</Link>}
            {u.role === "admin" && <Link href="/dashboard/admin/records">Transactions & Reviews</Link>}
            <Link href="/dashboard/profile">Profile Settings</Link>
            <button className="text-left" onClick={() => auth.signOut().then(() => location.assign("/"))}>Logout</button>
          </div></details> : <><Link href="/login">Login</Link><Link href="/register" className="btn">Register</Link></>}
      </div>
    </header>
    <main className="mx-auto min-h-screen max-w-6xl p-4">{children}</main>
    <div className="fixed bottom-4 right-4 w-72 text-right text-sm">
      {open && <form onSubmit={ask} className="card mb-2 space-y-2 text-left"><p className="max-h-48 overflow-auto whitespace-pre-wrap">{busy ? "Thinking..." : reply || "What are you looking for?"}</p><input name="q" required /><button className="btn" disabled={busy}>Ask</button></form>}
      <button className="btn" onClick={() => setOpen(!open)}>Assistant</button>
    </div>
    <footer className="grid gap-6 bg-emerald-950 p-8 pb-24 text-white sm:grid-cols-3">
      <div><b>♻ Bechedaw.com</b><p>A community marketplace for pre-owned goods.</p><p>support@bechedaw.khl · Khulna</p><a href="https://x.com" aria-label="X">𝕏</a> · <a href="https://facebook.com">Facebook</a></div>
      <div className="flex flex-col">{nav}<Link href="/about#terms">Terms</Link></div>
      <form onSubmit={(e) => { e.preventDefault(); alert("Subscribed"); e.target.reset(); }} className="space-y-2"><p>Newsletter</p><input type="email" required placeholder="Your email" className="text-stone-900" /><button className="btn">Subscribe</button></form>
      <p className="sm:col-span-3">© 2027 Bechedaw.com</p>
    </footer>
  </>);
}
