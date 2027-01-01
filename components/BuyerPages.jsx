"use client";
import { useState } from "react";
import ListingCard from "./ListingCard";
import { Loaded, PageHead, Table, Status, Pager, Empty } from "./ui";
import { useApi, money, date } from "@/lib/api";

export function Wishlist() {
  const state = useApi("/users/me/wishlist");
  return (
    <><PageHead title="Wishlist" /><Loaded state={state}>{(d) => d.items.length === 0 ? <Empty title="Nothing saved yet" hint="Save items to find them later." href="/listings" action="Browse listings" /> : <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{d.items.map((i) => <ListingCard key={i._id} item={i} />)}</div>}</Loaded></>
  );
}
export function MyReviews() {
  const [page, setPage] = useState(1);
  const state = useApi(`/reviews/mine?page=${page}`);
  return (
    <><PageHead title="My reviews" /><Loaded state={state}>{(d) => <><Table empty="No reviews yet" head={["Item", "Seller", "Rating", "Comment", "Date"]} rows={d.items.map((r) => ({ key: r._id, cells: [r.listingTitle, r.seller, "★".repeat(r.rating), r.comment, date(r.createdAt)] }))} /><Pager page={d.page} pages={d.pages} onChange={setPage} /></>}</Loaded></>
  );
}
export function Payments({ title = "Payment history", revenue }) {
  const [page, setPage] = useState(1);
  const state = useApi(`/payments/history?page=${page}`);
  const stats = useApi(revenue ? "/stats/admin" : null);
  return (
    <>
      <PageHead title={title}>{stats.data && <p className="text-lg font-semibold">Platform revenue: {money(stats.data.revenue)}</p>}</PageHead>
      <Loaded state={state}>{(d) => <><Table empty="No payments yet" head={["Transaction ID", "Order ID", "Buyer", "Seller", "Amount", "Method", "Status", "Date"]} rows={d.items.map((p) => ({ key: p._id, cells: [p.transactionId, p.orderId, p.buyer, p.seller, money(p.amount), p.method, <><Status value={p.status} />{p.needsRefund && <span className="badge badge-error">refund due</span>}</>, date(p.createdAt)] }))} /><Pager page={d.page} pages={d.pages} onChange={setPage} /></>}</Loaded>
    </>
  );
}
