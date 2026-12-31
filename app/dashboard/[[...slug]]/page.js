"use client";
import { useEffect } from "react";
import { auth, api, useData, Status } from "../../lib";

const run = async (load, ...args) => { try { await api(...args); load?.(); alert("Done"); } catch (e) { alert(e.message); } };
const Btn = ({ children, onClick }) => <button className="btn mr-2 text-sm" onClick={() => confirm("Are you sure?") && onClick()}>{children}</button>;
function List({ title, path, label, actions }) {
  const s = useData(path);
  return <section className="card"><h2 className="mb-2 text-xl font-bold">{title}</h2>{s.data?.length ? s.data.map((x) => <div key={x._id} className="flex flex-wrap justify-between gap-2 border-t py-2"><span>{label(x)}</span><span>{actions?.(x, s.load)}</span></div>) : <Status {...s} empty="Nothing here yet" />}</section>;
}
function Fields({ title, names, path, extra }) {
  const submit = (e) => { e.preventDefault(); const v = Object.fromEntries(new FormData(e.target)); if (v.images) v.images = [v.images]; run(() => location.reload(), path, "POST", v); };
  return <form onSubmit={submit} className="card space-y-2"><h2 className="text-xl font-bold">{title}</h2>{names.map((n) => <input key={n} name={n} required placeholder={n === "images" ? "Image URL (https)" : n} />)}{extra}<button className="btn">Submit</button></form>;
}
function Stats() {
  const { data } = useData("/stats");
  const max = Math.max(1, ...(data?.monthly.map((m) => m.orders) || []));
  return <section className="card"><h2 className="text-xl font-bold">Monthly orders and revenue</h2>{data?.monthly.map((m) => <div key={m._id} className="my-2"><p>{m._id}: {m.orders} orders, ৳{m.revenue}</p><div className="h-3 rounded bg-emerald-700" style={{ width: `${(m.orders / max) * 100}%` }} /></div>)}{data?.listings.map((x) => <p key={x._id}>{x._id}: {x.count}</p>)}</section>;
}
export default function Dashboard() {
  const { data, isPending } = auth.useSession();
  const cats = useData("/categories");
  useEffect(() => { if (!isPending && !data) location.replace("/login"); }, [isPending, data]);
  if (!data) return <Status loading />;
  const u = data.user, admin = u.role === "admin", seller = u.role === "seller" && u.sellerStatus === "approved";
  const orderText = (o) => `#${o._id.slice(-6)} · ৳${o.amount} · ${o.status} · ${o.paymentStatus}`;
  return (<div className="space-y-4"><h1 className="text-2xl font-bold">{u.name} ({u.role})</h1>
    {u.role === "seller" && !seller && <p className="card">Seller status: {u.sellerStatus}</p>}
    {(admin || seller || u.role === "user") && <Stats />}
    <List title={admin ? "All orders" : "My orders"} path="/orders" label={orderText} actions={(o, load) => <>
      {!admin && o.status === "shipped" && <Btn onClick={() => run(load, `/orders/${o._id}/deliver`, "PATCH")}>Mark delivered</Btn>}
      {!admin && o.status === "delivered" && <Btn onClick={() => run(load, "/reviews", "POST", { orderId: o._id, rating: Number(prompt("Rating 1-5")), comment: prompt("Comment") })}>Review</Btn>}</>} />
    {u.role === "user" && <Fields title="Become a Seller" path="/applications" names={["businessName", "businessDescription", "nidOrDocument"]} />}
    {seller && <>
      <List title="Sales" path="/orders?as=seller" label={orderText} actions={(o, load) => o.status === "confirmed" && <Btn onClick={() => run(load, `/orders/${o._id}/ship`, "PATCH")}>Mark shipped</Btn>} />
      <Fields title="Create Listing" path="/listings" names={["title", "description", "price", "location", "images"]} extra={<><select name="categoryId">{cats.data?.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}</select><select name="condition">{["new", "like-new", "used", "refurbished"].map((c) => <option key={c}>{c}</option>)}</select></>} />
      <List title="My Listings" path="/my/listings" label={(l) => `${l.title} · ৳${l.price} · ${l.status} · ${l.views} views`} actions={(l, load) => <Btn onClick={() => run(load, `/listings/${l._id}`, "DELETE")}>Delete</Btn>} /></>}
    {admin && <>
      <Fields title="Add Category" path="/categories" names={["name", "description", "image"]} />
      <List title="Seller applications" path="/admin/applications" label={(a) => `${a.businessName} · ${a.status}`} actions={(a, load) => a.status === "pending" && [true, false].map((ok) => <Btn key={String(ok)} onClick={() => run(load, `/admin/applications/${a._id}`, "PATCH", { approve: ok })}>{ok ? "Approve" : "Reject"}</Btn>)} />
      <List title="Users" path="/admin/users" label={(x) => `${x.email} · ${x.role} ${x.sellerStatus || ""} ${x.isBanned ? "(banned)" : ""}`} actions={(x, load) => <><Btn onClick={() => run(load, `/admin/users/${x._id || x.id}`, "PATCH", { sellerStatus: "approved" })}>Make seller</Btn><Btn onClick={() => run(load, `/admin/users/${x._id}`, "PATCH", { isBanned: !x.isBanned })}>Ban/Unban</Btn></>} />
      <List title="Listings" path="/admin/listings" label={(l) => `${l.title} · ${l.status}`} actions={(l, load) => <><Btn onClick={() => run(load, `/admin/listings/${l._id}`, "PATCH", { status: "approved" })}>Approve</Btn><Btn onClick={() => run(load, `/admin/listings/${l._id}`, "PATCH", { status: "rejected" })}>Reject</Btn><Btn onClick={() => run(load, `/admin/listings/${l._id}`, "PATCH", { isFeatured: !l.isFeatured })}>Feature</Btn></>} /></>}
  </div>);
}
