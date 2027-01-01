"use client";
import Chart, { Stat, toRows } from "@/components/Charts";
import { Loaded, PageHead } from "@/components/ui";
import { useApi, money } from "@/lib/api";
export default function Overview() {
  const state = useApi("/stats/admin");
  return (
    <Loaded state={state}>
      {(d) => (
        <div className="space-y-5">
          <PageHead title="Platform overview" />
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <Stat label="Total users" value={d.totalUsers} /><Stat label="Sellers (approved + pending)" value={(d.sellers.approved || 0) + (d.sellers.pending || 0)} />
            <Stat label="Total orders" value={d.totalOrders} /><Stat label="Total revenue" value={money(d.revenue)} />
            <Stat label="Total listings" value={d.totalListings} /><Stat label="Active listings" value={d.statuses.approved || 0} />
            <Stat label="Pending listings" value={d.statuses.pending || 0} /><Stat label="Sold listings" value={d.statuses.sold || 0} />
            <Stat label="Pending seller applications" value={d.applications.pending || 0} />
          </div>
          <div className="grid gap-4 xl:grid-cols-2">
            <Chart title="Monthly revenue (৳)" data={d.revenueTrend} /><Chart title="Monthly orders" data={d.orderTrend} />
            <Chart title="Monthly listings" data={d.listingTrend} /><Chart title="Seller approvals by month" data={d.approvalTrend} />
            <Chart title="Popular categories" data={d.categories} x="name" /><Chart title="Listing status" data={toRows(d.statuses)} x="name" />
          </div>
        </div>
      )}
    </Loaded>
  );
}
