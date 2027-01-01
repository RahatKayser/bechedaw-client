"use client";
import { useParams } from "next/navigation";
import { OrderDetails } from "@/components/Orders";
export default function Page() { return <OrderDetails id={useParams().id} />; }
