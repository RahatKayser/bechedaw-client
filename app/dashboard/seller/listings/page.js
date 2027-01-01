"use client";
import Link from "next/link";
import { useData, Status } from "../../../lib";
export default function MyListings() {
  const s = useData("/my/listings");
  return (<div className="card"><h1 className="text-2xl font-bold">My Listings</h1>{s.data?.length ? s.data.map((l) => <div key={l._id} className="flex justify-between gap-2 border-t py-2"><span>{l.title} · ৳{l.price} · {l.status}</span>{l.status !== "sold" && <Link className="btn" href={`/dashboard/seller/listings/${l._id}/edit`}>Edit</Link>}</div>) : <Status {...s} empty="No listings yet" />}</div>);
}
