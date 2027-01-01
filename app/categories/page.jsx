"use client";
import Link from "next/link";
import { Img, Loaded, PageHead, Empty } from "@/components/ui";
import { useApi } from "@/lib/api";
export default function Categories() {
  const state = useApi("/categories");
  return (
    <div className="wrap py-8">
      <PageHead title="Categories" />
      <Loaded state={state}>
        {({ items }) => items.length === 0 ? <Empty title="No categories yet" /> : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((c) => (
              <Link key={c._id} href={`/categories/${c._id}`} className="card-surface group overflow-hidden hover:border-primary">
                <Img src={c.image} alt="" className="aspect-video w-full" />
                <div className="relative bg-base-100 p-4"><h2 className="text-xl font-semibold group-hover:text-primary">{c.name}</h2><p className="opacity-70">{c.description}</p><p className="mt-2 text-sm font-medium">{c.listingCount} items</p></div>
              </Link>
            ))}
          </div>
        )}
      </Loaded>
    </div>
  );
}
