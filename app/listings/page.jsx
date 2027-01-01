"use client";
import { Suspense } from "react";
import ListingBrowser from "@/components/ListingBrowser";
import { Spinner, PageHead } from "@/components/ui";
export default function Listings() {
  return <div className="wrap py-8"><PageHead title="Browse listings" /><Suspense fallback={<Spinner />}><ListingBrowser /></Suspense></div>;
}
