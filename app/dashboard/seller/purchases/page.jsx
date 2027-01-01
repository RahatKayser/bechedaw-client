"use client";
import { OrderList } from "@/components/Orders";
import { PageHead } from "@/components/ui";
export default function Page() { return <><PageHead title="My orders" /><OrderList kind="purchases" base="/dashboard/seller/purchases" /></>; }
