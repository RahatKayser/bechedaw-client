"use client";
import Link from "next/link";
import Chart, { Stat, toRows } from "@/components/Charts";
import { Loaded, PageHead, Table, Status } from "@/components/ui";
import { useApi, money, date } from "@/lib/api";
export default function Overview() {
  const state = useApi("/stats/seller");
  return (
    <Loaded state={state}>
      {(d) => (
        <div className="space-y-5">
          <PageHead title="Seller overview"><Link href="/dashboard/seller/listings/create" className="btn btn-primary">Create listing</Link></PageHead>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <Stat label="Total listings" value={d.totalListings} /><Stat label="Active" value={d.statuses.approved || 0} /><Stat label="Pending" value={d.statuses.pending || 0} /><Stat label="Sold" value={d.statuses.sold || 0} />
            <Stat label="Orders received" value={d.totalOrders} /><Stat label="Sales revenue" value={money(d.revenue)} /><Stat label="Pending shipments" value={d.pendingShipments} />
          </div>
          <div className="grid gap-4 xl:grid-cols-3"><Chart title="Monthly revenue (৳)" data={d.revenueTrend} /><Chart title="Monthly orders" data={d.orderTrend} /><Chart title="Listing status" data={toRows(d.statuses)} x="name" /></div>
          <h2 className="font-semibold">Recent orders</h2>
          <Table empty="No orders yet" head={["Item", "Buyer", "Amount", "Status", "Date"]} rows={d.recentOrders.map((o) => ({ key: o._id, cells: [<Link className="link" href={`/dashboard/seller/sales/${o._id}`}>{o.listingTitle}</Link>, o.buyer?.name, money(o.amount), <Status value={o.status} />, date(o.createdAt)] }))} />
        </div>
      )}
    </Loaded>
  );
}
