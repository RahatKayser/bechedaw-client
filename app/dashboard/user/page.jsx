"use client";
import Link from "next/link";
import Chart, { Stat } from "@/components/Charts";
import { Loaded, PageHead, Table, Status } from "@/components/ui";
import { useApi, money, date } from "@/lib/api";
export default function Overview() {
  const state = useApi("/stats/user");
  return (
    <Loaded state={state}>
      {(d) => (
        <div className="space-y-5">
          <PageHead title="Buyer overview" />
          <div className="grid gap-4 sm:grid-cols-3"><Stat label="Total orders" value={d.totalOrders} /><Stat label="Total spent" value={money(d.totalSpent)} /><Stat label="Wishlist" value={d.wishlistCount} /></div>
          <Chart title="Monthly spending (৳)" data={d.spending} />
          <h2 className="font-semibold">Recent orders</h2>
          <Table empty="No orders yet" head={["Item", "Amount", "Status", "Date"]} rows={d.recentOrders.map((o) => ({ key: o._id, cells: [<Link className="link" href={`/dashboard/user/orders/${o._id}`}>{o.listingTitle}</Link>, money(o.amount), <Status value={o.status} />, date(o.createdAt)] }))} />
          <h2 className="font-semibold">Recent reviews</h2>
          <Table empty="No reviews yet" head={["Rating", "Comment", "Date"]} rows={d.recentReviews.map((r) => ({ key: r._id, cells: ["★".repeat(r.rating), r.comment, date(r.createdAt)] }))} />
        </div>
      )}
    </Loaded>
  );
}
