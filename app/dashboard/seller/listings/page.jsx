"use client";
import { useState } from "react";
import Link from "next/link";
import Filters from "@/components/Filters";
import { Loaded, PageHead, Table, Status, Pager, Confirm, run } from "@/components/ui";
import { useApi, api, money, date, query } from "@/lib/api";
export default function MyListings() {
  const [filters, setFilters] = useState({});
  const state = useApi(`/listings/mine?${query(filters)}`);
  return (
    <>
      <PageHead title="My listings"><Link href="/dashboard/seller/listings/create" className="btn btn-primary">Create listing</Link></PageHead>
      <Filters onApply={setFilters} selects={[["status", "Any status", ["pending", "approved", "rejected", "sold"]]]} />
      <Loaded state={state}>{(d) => <>
        <Table empty="No listings yet" head={["Title", "Price", "Status", "Views", "Created", "Actions"]} rows={d.items.map((l) => ({ key: l._id, cells: [
          <Link className="link" href={`/listings/${l._id}`}>{l.title}</Link>, money(l.price), <span title={l.rejectionReason}><Status value={l.status} /></span>, l.views, date(l.createdAt),
          <div className="flex gap-1">{l.status !== "sold" && <Link href={`/dashboard/seller/listings/${l._id}/edit`} className="btn btn-sm">Edit</Link>}<Confirm label="Delete" title={`Delete “${l.title}”? Past orders are kept.`} onConfirm={() => run(() => api(`/listings/${l._id}`, { method: "DELETE" }), state.reload)} /></div>,
        ] }))} />
        <Pager page={d.page} pages={d.pages} onChange={(page) => setFilters({ ...filters, page })} />
      </>}</Loaded>
    </>
  );
}
