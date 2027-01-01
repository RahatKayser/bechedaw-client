"use client";
import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

const TEXT = {
  success: ["Payment successful", "Your order is in your dashboard."],
  failed: ["Payment failed", "You were not marked as paid. You can try again from your order."],
  cancelled: ["Payment cancelled", "Nothing was charged. You can pay later from your order."],
};
function Result() {
  const [title, text] = TEXT[useSearchParams().get("status")] || TEXT.failed;
  return (
    <div className="wrap grid place-items-center gap-4 py-24 text-center">
      <h1 className="text-3xl font-bold">{title}</h1><p>{text}</p>
      <Link href="/dashboard/orders" className="btn btn-primary">View my orders</Link>
    </div>
  );
}
export default function Page() { return <Suspense><Result /></Suspense>; }
