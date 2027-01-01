"use client";
import { useEffect, useState } from "react";
import { useData, Card, Status } from "../lib";
export default function Listings() {
  const [f, set] = useState({ page: 1 });
  useEffect(() => { set({ page: 1, ...Object.fromEntries(new URLSearchParams(location.search)) }); }, []);
  const l = useData(`/listings?${new URLSearchParams(f)}`);
  const c = useData("/categories");
  const change = (e) => set({ ...f, [e.target.name]: e.target.value, page: 1 });
  return (<div className="space-y-4">
    <div className="grid3" onChange={change}>
      <input name="q" placeholder="Search" /><input name="location" placeholder="Location" /><input name="min" type="number" placeholder="Min price" /><input name="max" type="number" placeholder="Max price" />
      <select name="category"><option value="">All categories</option>{c.data?.map((x) => <option key={x._id} value={x._id}>{x.name}</option>)}</select>
      <select name="condition"><option value="">Any condition</option>{["new", "like-new", "used", "refurbished"].map((x) => <option key={x}>{x}</option>)}</select>
      <select name="sort"><option value="">Newest</option><option value="price_asc">Price: low to high</option><option value="price_desc">Price: high to low</option><option value="popular">Popular</option></select>
    </div>
    {l.data?.items.length ? <div className="grid3">{l.data.items.map((x) => <Card key={x._id} l={x} />)}</div> : <Status {...l} empty="No listings found" />}
    <div className="flex justify-center gap-3"><button className="btn" disabled={f.page <= 1} onClick={() => set({ ...f, page: f.page - 1 })}>Previous</button><button className="btn" disabled={f.page >= (l.data?.pages || 1)} onClick={() => set({ ...f, page: f.page + 1 })}>Next</button></div>
  </div>);
}
