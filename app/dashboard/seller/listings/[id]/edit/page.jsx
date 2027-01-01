"use client";
import { useParams } from "next/navigation";
import ListingForm from "@/components/ListingForm";
import { Loaded } from "@/components/ui";
import { useApi } from "@/lib/api";
export default function Page() {
  const state = useApi(`/listings/${useParams().id}`);
  return <Loaded state={state}>{(item) => <ListingForm item={item} />}</Loaded>;
}
