"use client";
import Link from "next/link";
import { useData, Card, Status } from "./lib";
export default function Home() {
  const f = useData("/listings?featured=1");
  return (<div className="space-y-10">
    <section className="rounded-2xl bg-emerald-900 p-10 text-white"><h1 className="text-4xl font-bold">Give good things a second home</h1><p className="my-4">Verified sellers, moderated listings and secure payment.</p><Link href="/register" className="btn mr-3 border">Start Selling</Link><Link href="/listings" className="underline">Explore Listings</Link></section>
    <section><h2 className="mb-4 text-2xl font-bold">Featured Listings</h2>{f.data?.items.length ? <div className="grid3">{f.data.items.map((l) => <Card key={l._id} l={l} />)}</div> : <Status {...f} empty="No featured listings yet" />}</section>
    <section><h2 className="mb-4 text-2xl font-bold">How it works</h2><div className="grid3">{["Create your account", "List or browse products", "Pay securely", "Receive and review"].map((s, i) => <div key={s} className="card">{i + 1}. {s}</div>)}</div></section>
  </div>);
}
