"use client";
import { useState } from "react";
import { Loaded, PageHead, Table, Pager, Confirm, run } from "@/components/ui";
import { useApi, api, date } from "@/lib/api";
export default function Reviews() {
  const [page, setPage] = useState(1);
  const state = useApi(`/reviews?page=${page}`);
  return (
    <>
      <PageHead title="Manage reviews" />
      <Loaded state={state}>{(d) => <>
        <Table empty="No reviews yet" head={["Item", "Buyer", "Seller", "Rating", "Comment", "Date", ""]} rows={d.items.map((r) => ({ key: r._id, cells: [
          r.listingTitle, r.reviewer, r.seller, "★".repeat(r.rating), <p className="w-64 whitespace-normal">{r.comment}</p>, date(r.createdAt),
          <Confirm label="Remove" title="Remove this review?" onConfirm={() => run(() => api(`/reviews/${r._id}`, { method: "DELETE" }), state.reload)} />,
        ] }))} />
        <Pager page={d.page} pages={d.pages} onChange={setPage} />
      </>}</Loaded>
    </>
  );
}
