"use client";
import { Loaded, Status, Table } from "./ui";
import { useApi, money, date } from "@/lib/api";

export default function UserDetails({ id, onClose }) {
  const state = useApi(`/admin/users/${id}`);
  const orders = (items) => items.map((o) => ({ key: o._id, cells: [o.listingTitle, money(o.amount), <Status value={o.status} />, <Status value={o.paymentStatus} />, date(o.createdAt)] }));
  const head = ["Item", "Amount", "Status", "Payment", "Date"];
  return (
    <div className="modal modal-open" role="dialog" aria-modal="true">
      <div className="modal-box max-w-3xl space-y-3">
        <Loaded state={state}>{(d) => <>
          <h2 className="text-xl font-bold">{d.user.name}</h2>
          <p>{d.user.email}, {d.user.phone || "no phone"}, {d.user.address || "no address"}</p>
          <h3 className="font-semibold">Orders placed</h3><Table empty="No orders" head={head} rows={orders(d.purchases)} />
          {d.user.role === "seller" && <>
            <h3 className="font-semibold">Sales</h3><Table empty="No sales" head={head} rows={orders(d.sales)} />
            <h3 className="font-semibold">Listings</h3><Table empty="No listings" head={["Title", "Price", "Status"]} rows={d.listings.map((l) => ({ key: l._id, cells: [l.title, money(l.price), <Status value={l.status} />] }))} />
          </>}
        </>}</Loaded>
        <div className="modal-action"><button className="btn" onClick={onClose}>Close</button></div>
      </div>
    </div>
  );
}
