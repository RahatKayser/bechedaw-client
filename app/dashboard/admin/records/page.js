"use client";
import { useData, api, Status } from "../../../lib";
export default function Records() {
  const t = useData("/admin/transactions"), r = useData("/admin/reviews");
  const act = async (s, path, method) => { if (!confirm("Are you sure?")) return; try { await api(path, method); s.load(); } catch (e) { alert(e.message); } };
  return (<div className="space-y-4">
    <section className="card overflow-x-auto"><h1 className="text-xl font-bold">Transactions</h1>{t.data?.length ? t.data.map((p) => <div key={p._id} className="flex justify-between gap-3 border-t py-2 text-sm"><span>{p.transactionId.slice(-10)} · order {p.orderId.slice(-6)} · ৳{p.amount} · {p.method} · {p.status}</span>{p.status === "paid" && <button className="btn" onClick={() => act(t, `/admin/transactions/${p._id}/refund`, "POST")}>Refund</button>}</div>) : <Status {...t} empty="No transactions" />}</section>
    <section className="card"><h2 className="text-xl font-bold">Reviews</h2>{r.data?.length ? r.data.map((x) => <div key={x._id} className="flex justify-between gap-3 border-t py-2"><span>{x.rating}★ {x.comment}</span><button className="btn" onClick={() => act(r, `/admin/reviews/${x._id}`, "DELETE")}>Remove</button></div>) : <Status {...r} empty="No reviews" />}</section>
  </div>);
}
