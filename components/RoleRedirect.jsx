"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useMe } from "./Providers";
import { Spinner } from "./ui";

export default function RoleRedirect({ orders }) {
  const { me } = useMe();
  const router = useRouter();
  useEffect(() => {
    if (!me) return;
    const approved = me.role === "seller" && me.sellerStatus === "approved";
    if (orders) router.replace(me.role === "admin" ? "/dashboard/admin/orders" : approved ? "/dashboard/seller/purchases" : "/dashboard/user/orders");
    else router.replace(`/dashboard/${me.role}`);
  }, [me, orders, router]);
  return <Spinner />;
}
