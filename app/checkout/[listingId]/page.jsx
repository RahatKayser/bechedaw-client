"use client";
import { useState } from "react";
import { useParams } from "next/navigation";
import toast from "react-hot-toast";
import Guard from "@/components/Guard";
import { useMe } from "@/components/Providers";
import { Img, Loaded } from "@/components/ui";
import { useApi, api, money } from "@/lib/api";

function Checkout() {
  const { listingId } = useParams();
  const { me } = useMe();
  const state = useApi(`/listings/${listingId}`);
  const [busy, setBusy] = useState(false);

  async function pay(e) {
    e.preventDefault();
    const shippingAddress = Object.fromEntries(new FormData(e.currentTarget));
    setBusy(true);
    try {
      const order = await api("/orders", { method: "POST", body: { listingId, shippingAddress } });
      const { url } = await api("/payments/init", { method: "POST", body: { orderId: order._id } });
      window.location.assign(url);
    } catch (error) {
      toast.error(error.message);
      setBusy(false);
    }
  }

  return (
    <div className="wrap py-8">
      <h1 className="mb-6 text-3xl font-bold">Checkout</h1>
      <Loaded state={state}>
        {(item) => (
          <div className="grid gap-6 lg:grid-cols-[1fr_20rem]">
            <form onSubmit={pay} className="card-surface grid gap-4 p-6">
              <h2 className="text-xl font-semibold">Shipping details</h2>
              <label className="field">Recipient name<input name="name" required defaultValue={me.name} className="input" /></label>
              <label className="field">Phone<input name="phone" required defaultValue={me.phone} pattern="\+?[0-9][0-9 \-]{8,16}" className="input" /></label>
              <label className="field">Address<textarea name="address" required minLength={8} defaultValue={me.address} className="textarea" /></label>
              <label className="field">City<input name="city" required className="input" /></label>
              <button className="btn btn-primary" disabled={busy || item.status !== "approved"}>{busy ? <><span className="loading loading-spinner" />Opening payment gateway</> : `Pay ${money(item.price)}`}</button>
            </form>
            <aside className="card-surface h-fit space-y-3 p-4"><Img src={item.images[0]} alt="" className="aspect-[4/3] w-full rounded-lg" /><h3 className="font-semibold">{item.title}</h3><span className="price-tag">{money(item.price)}</span></aside>
          </div>
        )}
      </Loaded>
    </div>
  );
}
export default function Page() { return <Guard roles={["user", "seller"]}><Checkout /></Guard>; }
