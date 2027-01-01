"use client";
import { useState } from "react";
import Link from "next/link";
import { useMe } from "./Providers";
import { Table, Status, Loaded, Pager, Confirm, Img, run } from "./ui";
import { useApi, api, money, date, query } from "@/lib/api";

const setStatus = (id, status, done) => run(() => api(`/orders/${id}/status`, { method: "PATCH", body: { status } }), done);
export const shortId = (id) => `#${id.slice(-8).toUpperCase()}`;

/** kind: "purchases" (buyer) or "sales" (seller) */
export function OrderList({ kind, base }) {
  const [page, setPage] = useState(1);
  const state = useApi(`/orders/${kind === "sales" ? "sales" : "mine"}?${query({ page })}`);
  const sales = kind === "sales";
  return (
    <Loaded state={state}>
      {(d) => (
        <>
          <Table empty={sales ? "No sales yet" : "No orders yet"}
            head={["Order", "Item", ...(sales ? ["Buyer"] : []), "Amount", "Payment", "Status", "Actions"]}
            rows={d.items.map((o) => ({ key: o._id, cells: [
              <span title={o._id}>{shortId(o._id)}</span>, o.listingTitle,
              ...(sales ? [<div>{o.buyer?.name}<br /><span className="text-xs opacity-70">{o.shippingAddress?.phone}, {o.shippingAddress?.city}</span></div>] : []),
              money(o.amount), <Status value={o.paymentStatus} />, <Status value={o.status} />,
              <div className="flex gap-1">
                <Link href={`${base}/${o._id}`} className="btn btn-sm">View</Link>
                {sales && o.status === "confirmed" && <button className="btn btn-sm btn-primary" onClick={() => setStatus(o._id, "shipped", state.reload)}>Mark shipped</button>}
                {o.status === "shipped" && <Confirm label="Mark delivered" title="Confirm the item was delivered?" onConfirm={() => setStatus(o._id, "delivered", state.reload)} />}
              </div>,
            ] }))} />
          <Pager page={d.page} pages={d.pages} onChange={setPage} />
        </>
      )}
    </Loaded>
  );
}

function downloadReceipt(o) {
  const paid = o.payments.find((p) => p.status === "paid");
  const text = ["Bechedaw.com payment receipt", "", `Order: ${o._id}`, `Transaction: ${paid?.transactionId || "-"}`, `Item: ${o.listingTitle}`,
    `Buyer: ${o.buyer?.name}`, `Seller: ${o.seller?.businessName || o.seller?.name}`, `Amount: BDT ${o.amount}`, `Method: ${paid?.method || "-"}`, `Date: ${date(o.createdAt)}`].join("\n");
  const url = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
  Object.assign(document.createElement("a"), { href: url, download: `receipt-${o._id}.txt` }).click();
  URL.revokeObjectURL(url);
}

export function OrderDetails({ id }) {
  const { me } = useMe();
  const state = useApi(`/orders/${id}`);
  const post = (path, body) => run(() => api(path, { method: "POST", body }), state.reload);
  return (
    <Loaded state={state}>
      {(o) => {
        const buyer = me._id === o.buyerId, seller = me._id === o.sellerId;
        return (
          <div className="grid gap-5 lg:grid-cols-2">
            <section className="card-surface space-y-3 p-5">
              <h1 className="text-xl font-bold">Order {shortId(o._id)}</h1>
              <div className="flex gap-3"><Img src={o.listingImage} alt="" className="size-20 rounded-lg" /><div><Link href={`/listings/${o.listingId}`} className="link font-semibold">{o.listingTitle}</Link><p>{money(o.amount)}</p><div className="flex gap-1"><Status value={o.status} /><Status value={o.paymentStatus} /></div></div></div>
              <p><strong>Seller:</strong> {o.seller?.businessName || o.seller?.name} ({o.seller?.email})</p>
              <p><strong>Buyer:</strong> {o.buyer?.name} ({o.buyer?.email})</p>
              {o.shippingAddress && <p><strong>Ship to:</strong> {typeof o.shippingAddress === "string" ? o.shippingAddress : [o.shippingAddress.name, o.shippingAddress.address, o.shippingAddress.city, o.shippingAddress.phone].join(", ")}</p>}
              {o.refundRequested && <p className="alert alert-warning alert-soft">Refund requested: {o.refundReason}</p>}
              <div className="flex flex-wrap gap-2">
                {buyer && o.status === "pending" && <><Link href={`/checkout/${o.listingId}`} className="btn btn-sm btn-primary">Pay now</Link><Confirm label="Cancel order" title="Cancel this order?" onConfirm={() => setStatus(o._id, "cancelled", state.reload)} /></>}
                {seller && o.status === "confirmed" && <button className="btn btn-sm btn-primary" onClick={() => setStatus(o._id, "shipped", state.reload)}>Mark shipped</button>}
                {(buyer || seller) && o.status === "shipped" && <Confirm label="Mark as Delivered" title="Confirm the item was delivered?" className="btn btn-sm btn-primary" onConfirm={() => setStatus(o._id, "delivered", state.reload)} />}
                {o.paymentStatus === "paid" && <button className="btn btn-sm" onClick={() => downloadReceipt(o)}>Download receipt</button>}
                {me.role === "admin" && o.paymentStatus === "paid" && <Confirm label="Mark refunded" title="Refund this payment? The money goes back through Stripe." onConfirm={() => post(`/orders/${o._id}/refund`)} />}
              </div>
            </section>
            <section className="card-surface p-5">
              <h2 className="mb-3 font-semibold">Order timeline</h2>
              <ul className="steps steps-vertical">{o.timeline?.map((t, i) => <li key={i} className="step step-primary"><span className="text-left capitalize">{t.status}, {date(t.at)}</span></li>)}</ul>
            </section>
            {buyer && o.status === "delivered" && (
              <section className="card-surface p-5">
                {o.review ? <><h2 className="font-semibold">Your review</h2><p className="text-secondary">{"★".repeat(o.review.rating)}</p><p>{o.review.comment}</p></> : (
                  <form className="grid gap-3" onSubmit={(e) => { e.preventDefault(); post("/reviews", { orderId: o._id, ...Object.fromEntries(new FormData(e.currentTarget)) }); }}>
                    <h2 className="font-semibold">Leave a Review</h2>
                    <label className="field">Rating<select name="rating" className="select">{[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} stars</option>)}</select></label>
                    <label className="field">Comment<textarea name="comment" required minLength={5} maxLength={500} className="textarea" /></label>
                    <button className="btn btn-primary">Publish review</button>
                  </form>
                )}
              </section>
            )}
            {buyer && o.paymentStatus === "paid" && !o.refundRequested && (
              <form className="card-surface grid h-fit gap-3 p-5" onSubmit={(e) => { e.preventDefault(); post(`/orders/${o._id}/refund-request`, Object.fromEntries(new FormData(e.currentTarget))); }}>
                <h2 className="font-semibold">Request a refund</h2>
                <label className="field">Reason<input name="reason" required minLength={5} maxLength={300} className="input" /></label>
                <button className="btn">Send request</button>
              </form>
            )}
          </div>
        );
      }}
    </Loaded>
  );
}
