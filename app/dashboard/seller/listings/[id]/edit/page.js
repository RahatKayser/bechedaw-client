"use client";
import { useParams } from "next/navigation";
import { useData, api, Status } from "../../../../../lib";
export default function Edit() {
  const { id } = useParams(), s = useData("/my/listings"), l = s.data?.find((x) => x._id === id);
  if (!l) return <Status {...s} empty="Listing not found" />;
  async function save(e) {
    e.preventDefault();
    const v = Object.fromEntries(new FormData(e.target));
    try { await api(`/listings/${id}`, "PATCH", { ...v, images: [v.image, ...l.images.slice(1)], categoryId: l.categoryId }); alert("Saved. Waiting for approval."); location.assign("/dashboard/seller/listings"); } catch (x) { alert(x.message); }
  }
  return (<form onSubmit={save} className="card space-y-3">{["title", "description", "price", "location"].map((n) => <input key={n} name={n} defaultValue={l[n]} required placeholder={n} />)}<input name="image" type="url" defaultValue={l.images[0]} required />
    <select name="condition" defaultValue={l.condition}>{["new", "like-new", "used", "refurbished"].map((c) => <option key={c}>{c}</option>)}</select><button className="btn">Save</button></form>);
}
