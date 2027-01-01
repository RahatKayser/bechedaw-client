"use client";
import { useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import Filters from "@/components/Filters";
import { Loaded, PageHead, Table, Status, Pager, Confirm, run } from "@/components/ui";
import { useApi, api, money, query } from "@/lib/api";
export default function AdminListings() {
  const [filters, setFilters] = useState({});
  const state = useApi(`/admin/listings?${query(filters)}`);
  const patch = (id, body) => run(() => api(`/admin/listings/${id}`, { method: "PATCH", body }), state.reload);
  return (
    <>
      <PageHead title="Manage listings" />
      <Filters onApply={setFilters} search="Title or description" selects={[["status", "Any status", ["pending", "approved", "rejected", "sold"]], ["sort", "Newest first", ["price_asc", "price_desc", "popular"]]]} />
      <Loaded state={state}>{(d) => <>
        <Table empty="No listings match" head={["Title", "Seller", "Price", "Status", "Actions"]} rows={d.items.map((l) => ({ key: l._id, cells: [
          <Link className="link" href={`/listings/${l._id}`}>{l.title}</Link>, l.seller?.businessName || l.seller?.name, money(l.price), <Status value={l.status} />,
          <div className="flex gap-1">
            {l.status !== "sold" && l.status !== "approved" && <button className="btn btn-sm btn-primary" onClick={() => patch(l._id, { status: "approved" })}>Approve</button>}
            {l.status === "pending" && <Confirm label="Reject" title="Reject this listing?" onConfirm={() => patch(l._id, { status: "rejected" })} />}
            {l.status === "approved" && <button className="btn btn-sm" onClick={() => patch(l._id, { isFeatured: !l.isFeatured })}>{l.isFeatured ? "Unfeature" : "Feature"}</button>}
            <Confirm label="Remove" title={`Remove “${l.title}”?`} onConfirm={() => run(() => api(`/admin/listings/${l._id}`, { method: "DELETE" }), state.reload)} />
          </div>,
        ] }))} />
        <Pager page={d.page} pages={d.pages} onChange={(page) => setFilters({ ...filters, page })} />
      </>}</Loaded>
    </>
  );
}
