"use client";
import { OrderList } from "@/components/Orders";
import { PageHead } from "@/components/ui";
export default function Page() { return <><PageHead title="My sales" /><OrderList kind="sales" base="/dashboard/seller/sales" /></>; }
