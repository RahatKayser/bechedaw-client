"use client";
import { useState } from "react";
import Link from "next/link";
import Filters from "@/components/Filters";
import { shortId } from "@/components/Orders";
import { Loaded, PageHead, Table, Status, Pager } from "@/components/ui";
import { useApi, money, date, query } from "@/lib/api";
export default function AdminOrders() {
  const [filters, setFilters] = useState({});
  const state = useApi(`/admin/orders?${query(filters)}`);
  return (
    <>
      <PageHead title="Manage orders" />
      <Filters onApply={setFilters} search="Full order ID, name or email" dates selects={[["status", "Any status", ["pending", "confirmed", "shipped", "delivered", "cancelled", "refunded"]], ["paymentStatus", "Any payment", ["unpaid", "paid", "failed", "refunded"]]]} />
      <Loaded state={state}>{(d) => <>
        <Table empty="No orders match" head={["Order", "Item", "Buyer", "Seller", "Amount", "Payment", "Status", "Date", ""]} rows={d.items.map((o) => ({ key: o._id, cells: [
          shortId(o._id), o.listingTitle, o.buyer?.name, o.seller?.name, money(o.amount), <Status value={o.paymentStatus} />,
          <><Status value={o.status} />{o.refundRequested && <span className="badge badge-error">refund asked</span>}</>, date(o.createdAt),
          <Link href={`/dashboard/admin/orders/${o._id}`} className="btn btn-sm">View</Link>,
        ] }))} />
        <Pager page={d.page} pages={d.pages} onChange={(page) => setFilters({ ...filters, page })} />
      </>}</Loaded>
    </>
  );
}
