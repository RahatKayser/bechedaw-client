"use client";
import { useData, Status } from "../lib";
export default function Categories() {
  const c = useData("/categories");
  return (<><h1 className="mb-4 text-3xl font-bold">Categories</h1>{c.data?.length ? <div className="grid3">{c.data.filter((x) => x.isActive).map((x) => <a key={x._id} href={`/listings?category=${x._id}`} className="card hover:shadow-md">{x.image && <img src={x.image} alt={x.name} className="h-32 w-full rounded-lg object-cover" />}<h2 className="font-bold">{x.name}</h2><p>{x.description}</p></a>)}</div> : <Status {...c} empty="No categories yet" />}</>);
}
