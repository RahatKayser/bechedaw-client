"use client";
import { Suspense } from "react";
import { useParams } from "next/navigation";
import ListingBrowser from "@/components/ListingBrowser";
import { Spinner, PageHead } from "@/components/ui";
import { useApi } from "@/lib/api";
export default function Category() {
  const { id } = useParams();
  const categories = useApi("/categories");
  const current = categories.data?.items.find((c) => c._id === id);
  return (
    <div className="wrap py-8">
      <PageHead title={current?.name || "Category"}><p className="opacity-70">{current?.description}</p></PageHead>
      <Suspense fallback={<Spinner />}><ListingBrowser category={id} /></Suspense>
    </div>
  );
}
