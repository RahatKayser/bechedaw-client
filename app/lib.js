"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { createAuthClient } from "better-auth/react";
import { jwtClient } from "better-auth/client/plugins";
export const auth = createAuthClient({ plugins: [jwtClient()] });

export async function api(path, method = "GET", body) {
  const { data } = await auth.token();
  const r = await fetch(`/api${path}`, { method, headers: { "Content-Type": "application/json", ...(data && { Authorization: `Bearer ${data.token}` }) }, body: body && JSON.stringify(body) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.message || "Request failed");
  return j;
}
export function useData(path) {
  const [state, set] = useState({ loading: true });
  const load = () => api(path).then((data) => set({ data })).catch((e) => set({ error: e.message }));
  useEffect(() => { load(); }, [path]);
  return { ...state, load };
}
export const Status = ({ loading, error, empty }) => loading ? <div className="h-32 animate-pulse rounded-xl bg-stone-200" /> : <p className="py-6 text-stone-600">{error || empty}</p>;
export const Card = ({ l }) => (
  <div className="card flex h-full flex-col gap-2">
    <img src={l.images[0]} alt={l.title} className="h-40 w-full rounded-lg object-cover" />
    <h3 className="font-semibold">{l.title}</h3>
    <p className="line-clamp-2 text-sm text-stone-600">{l.description}</p>
    <p className="text-sm">{l.condition} · {l.location}</p>
    <p className="font-bold text-emerald-800">৳{l.price}</p>
    <Link className="btn mt-auto text-center" href={`/listings/${l._id}`}>View Details</Link>
  </div>
);
