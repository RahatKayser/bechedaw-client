"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { upload } from "./AuthForm";
import { Img, run } from "./ui";
import { useApi, api } from "@/lib/api";

export default function ListingForm({ item }) {
  const router = useRouter();
  const categories = useApi("/categories");
  const [images, setImages] = useState(item?.images || []);
  const [url, setUrl] = useState("");
  const [busy, setBusy] = useState(false);

  async function addFiles(e) {
    const files = [...e.target.files].slice(0, 5 - images.length);
    setBusy(true);
    try {
      for (const file of files) { const u = await upload(file); setImages((list) => [...list, u]); }
    } catch (err) { toast.error(err.message); }
    setBusy(false);
    e.target.value = "";
  }
  const addUrl = () => {
    if (!/^https?:\/\/\S+$/.test(url)) return toast.error("Enter a full image URL");
    if (images.length >= 5) return toast.error("Five images is the limit");
    setImages([...images, url]);
    setUrl("");
  };
  async function submit(e) {
    e.preventDefault();
    const body = { ...Object.fromEntries(new FormData(e.currentTarget)), images };
    delete body.files;
    if (!images.length) return toast.error("Add at least one image");
    setBusy(true);
    await run(() => api(item ? `/listings/${item._id}` : "/listings", { method: item ? "PATCH" : "POST", body }), () => router.push("/dashboard/seller/listings"));
    setBusy(false);
  }

  return (
    <form onSubmit={submit} className="card-surface grid max-w-2xl gap-4 p-6">
      <h1 className="text-2xl font-bold">{item ? "Edit listing" : "Create listing"}</h1>
      <label className="field">Title<input name="title" required minLength={5} maxLength={100} defaultValue={item?.title} className="input" /></label>
      <label className="field">Description<textarea name="description" required minLength={20} maxLength={2000} rows={5} defaultValue={item?.description} className="textarea" /></label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="field">Category
          <select key={categories.data ? 1 : 0} name="categoryId" required defaultValue={item?.categoryId || ""} className="select">
            <option value="" disabled>Choose one</option>
            {categories.data?.items.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
          </select>
        </label>
        <label className="field">Condition<select name="condition" defaultValue={item?.condition || "used"} className="select">{["new", "like-new", "used", "refurbished"].map((c) => <option key={c}>{c}</option>)}</select></label>
        <label className="field">Price (৳)<input name="price" type="number" required min={100} max={900000} step={1} defaultValue={item?.price} className="input" /></label>
        <label className="field">Location<input name="location" required minLength={2} defaultValue={item?.location} className="input" /></label>
      </div>
      <label className="field">Images (up to 5, each under 2 MB)<input name="files" type="file" multiple accept="image/png,image/jpeg,image/webp" onChange={addFiles} className="file-input" /></label>
      <div className="join"><input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="Or paste an image URL" aria-label="Image URL" className="input join-item flex-1" /><button type="button" className="btn join-item" onClick={addUrl}>Add</button></div>
      <div className="flex flex-wrap gap-2">
        {images.map((src, i) => (
          <div key={src + i} className="relative"><Img src={src} alt="" className="size-24 rounded-lg border border-base-300" /><button type="button" aria-label="Remove image" className="btn btn-circle btn-xs absolute -right-2 -top-2" onClick={() => setImages(images.filter((_, n) => n !== i))}>✕</button></div>
        ))}
      </div>
      <button className="btn btn-primary" disabled={busy}>{busy ? <span className="loading loading-spinner" /> : item ? "Save and resubmit" : "Submit for approval"}</button>
    </form>
  );
}
