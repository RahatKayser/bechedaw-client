"use client";
import Link from "next/link";
export default function Error({ reset }) {
  return (
    <div className="wrap grid place-items-center gap-4 py-24 text-center">
      <h1 className="text-3xl font-bold">This page could not load</h1>
      <p>Try again. If it keeps happening, return to the homepage.</p>
      <div className="flex gap-2"><button className="btn btn-primary" onClick={reset}>Try again</button><Link href="/" className="btn">Go to homepage</Link></div>
    </div>
  );
}
