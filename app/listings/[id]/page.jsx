"use client";
import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Heart, MapPin, Eye } from "lucide-react";
import { useMe } from "@/components/Providers";
import { Img, Loaded, Status, run } from "@/components/ui";
import { useApi, api, money, date } from "@/lib/api";

export default function ListingDetails() {
  const { id } = useParams();
  const { me, loading, reload } = useMe();
  const state = useApi(loading ? null : `/listings/${id}`);
  const [active, setActive] = useState(0);
  const saved = me?.wishlist?.includes(id);

  return (
    <div className="wrap py-8">
      <Loaded state={state}>
        {(item) => (
          <>
            <div className="grid gap-8 lg:grid-cols-2">
              <div>
                <Img key={active} src={item.images[active]} alt={item.title} className="card-surface aspect-[4/3] w-full" />
                <div className="mt-3 flex gap-2 overflow-x-auto">
                  {item.images.length > 1 && item.images.map((src, i) => (
                    <button key={src + i} onClick={() => setActive(i)} aria-label={`Show image ${i + 1}`}><Img src={src} alt="" className={`size-20 rounded-lg border-2 ${i === active ? "border-primary" : "border-base-300"}`} /></button>
                  ))}
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2"><span className="badge badge-primary badge-soft capitalize">{item.condition}</span><span className="badge">{item.category?.name}</span>{item.status !== "approved" && <Status value={item.status} />}</div>
                <h1 className="text-3xl font-bold">{item.title}</h1>
                <span className="price-tag text-2xl">{money(item.price)}</span>
                <p className="flex flex-wrap gap-4 text-sm opacity-70"><span className="flex gap-1"><MapPin size={16} />{item.location}</span><span className="flex gap-1"><Eye size={16} />{item.views} views</span><span>Posted {date(item.createdAt)}</span></p>
                <p className="whitespace-pre-line">{item.description}</p>
                <div className="card-surface flex items-center gap-3 p-4">
                  <Img src={item.seller?.image} alt="" className="size-12 rounded-full" />
                  <div><p className="font-semibold">{item.seller?.businessName || item.seller?.name}</p><p className="text-sm opacity-70">{item.rating.count ? `★ ${item.rating.average.toFixed(1)} from ${item.rating.count} reviews` : "No reviews yet"}</p></div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {item.status === "sold" ? <button className="btn btn-lg" disabled>Sold</button>
                    : item.status !== "approved" ? null
                    : me?._id === item.sellerId ? <p className="alert">This is your listing.</p>
                    : me?.role === "admin" ? null
                    : <Link href={me ? `/checkout/${id}` : `/login?next=/checkout/${id}`} className="btn btn-primary btn-lg">Buy Now</Link>}
                  {me && me.role !== "admin" && (
                    <button className="btn btn-lg" onClick={() => run(() => api(`/users/me/wishlist/${id}`, { method: "POST" }), reload)}>
                      <Heart size={18} className={saved ? "fill-accent text-accent" : ""} />{saved ? "Saved" : "Save"}
                    </button>
                  )}
                </div>
              </div>
            </div>
            <section className="mt-10">
              <h2 className="mb-4 text-2xl font-bold">Seller reviews</h2>
              {item.reviews.length === 0 ? <p className="opacity-70">This seller has no reviews yet.</p> : (
                <div className="grid gap-4 md:grid-cols-2">{item.reviews.map((r) => <div key={r._id} className="card-surface p-4"><p><span className="text-secondary">{"★".repeat(r.rating)}</span> <strong>{r.reviewer}</strong></p><p>{r.comment}</p></div>)}</div>
              )}
            </section>
          </>
        )}
      </Loaded>
    </div>
  );
}
