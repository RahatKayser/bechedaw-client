import Link from "next/link";
import { MapPin } from "lucide-react";
import { Img } from "./ui";
import { money } from "@/lib/api";

export default function ListingCard({ item }) {
  return (
    <article className="card-surface flex h-full flex-col overflow-hidden transition hover:-translate-y-1 hover:shadow-lg">
      <Img src={item.images?.[0]} alt={item.title} className="aspect-[4/3] w-full" />
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-center justify-between gap-2 text-sm">
          <span className="opacity-70">{item.category?.name}</span>
          <span className="badge badge-soft badge-primary capitalize">{item.condition}</span>
        </div>
        <h3 className="line-clamp-1 text-lg font-semibold">{item.title}</h3>
        <p className="line-clamp-2 text-sm opacity-70">{item.description}</p>
        <p className="flex items-center gap-1 text-sm"><MapPin size={14} />{item.location}</p>
        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="price-tag">{money(item.price)}</span>
          <Link href={`/listings/${item._id}`} className="btn btn-primary btn-sm">View details</Link>
        </div>
      </div>
    </article>
  );
}
