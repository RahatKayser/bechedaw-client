"use client";
import { useState } from "react";
import toast from "react-hot-toast";
import { useMe } from "./Providers";
import { Img, Status, run } from "./ui";
import { upload } from "./AuthForm";
import { api } from "@/lib/api";

export default function ProfileForm() {
  const { me, reload } = useMe();
  const [image, setImage] = useState(me.image || "");
  const [busy, setBusy] = useState(false);
  async function pick(e) {
    const file = e.target.files[0];
    if (!file) return;
    setBusy(true);
    try { setImage(await upload(file)); toast.success("Photo uploaded. Save to keep it."); } catch (err) { toast.error(err.message); }
    setBusy(false);
  }
  async function submit(e) {
    e.preventDefault();
    const body = { ...Object.fromEntries(new FormData(e.currentTarget)), image };
    delete body.photo;
    setBusy(true);
    await run(() => api("/users/me", { method: "PATCH", body }), reload);
    setBusy(false);
  }
  return (
    <form onSubmit={submit} className="card-surface grid max-w-2xl gap-4 p-6">
      <h1 className="text-2xl font-bold">Profile</h1>
      <div className="flex items-center gap-4"><Img key={image} src={image} alt="" className="size-20 rounded-full" /><div><p className="font-semibold">{me.email}</p><p className="capitalize">{me.role} {me.sellerStatus && <Status value={me.sellerStatus} />}</p></div></div>
      <label className="field">Profile image<input name="photo" type="file" accept="image/png,image/jpeg,image/webp" onChange={pick} className="file-input" /></label>
      <label className="field">Name<input name="name" required minLength={2} defaultValue={me.name} className="input" /></label>
      <label className="field">Phone<input name="phone" defaultValue={me.phone} className="input" /></label>
      <label className="field">Address<textarea name="address" maxLength={200} defaultValue={me.address} className="textarea" /></label>
      {me.role === "seller" && <>
        <label className="field">Business name<input name="businessName" defaultValue={me.businessName} className="input" /></label>
        <label className="field">Business description<textarea name="businessDescription" maxLength={600} defaultValue={me.businessDescription} className="textarea" /></label>
      </>}
      <button className="btn btn-primary" disabled={busy}>{busy ? "Please wait…" : "Save changes"}</button>
    </form>
  );
}
