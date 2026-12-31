"use client";
import { useParams } from "next/navigation";
import { useData, api, Status } from "../../lib";
export default function Details() {
  const { id } = useParams(), s = useData(`/listings/${id}`), l = s.data;
  if (!l) return <Status {...s} />;
  async function buy(e) {
    e.preventDefault();
    try { location.assign((await api("/orders", "POST", { listingId: id, shippingAddress: e.target.address.value })).url); } catch (x) { alert(x.message); }
  }
  return (<div className="grid gap-6 md:grid-cols-2"><img src={l.images[0]} alt={l.title} className="rounded-xl" />
    <div className="space-y-3"><h1 className="text-3xl font-bold">{l.title}</h1><p>{l.description}</p><p>{l.condition} · {l.location}</p><p className="text-2xl font-bold">৳{l.price}</p>
      {l.status === "sold" ? <p>Sold</p> : <form onSubmit={buy} className="space-y-2"><textarea name="address" required placeholder="Shipping address" /><button className="btn">Buy Now</button></form>}</div></div>);
}
