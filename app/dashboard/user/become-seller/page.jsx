"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { useMe } from "@/components/Providers";
import { Loaded, Status, run } from "@/components/ui";
import { useApi, api, date } from "@/lib/api";

const read = (file) => new Promise((resolve, reject) => { const r = new FileReader(); r.onload = () => resolve(r.result); r.onerror = reject; r.readAsDataURL(file); });

export default function BecomeSeller() {
  const { me, reload } = useMe();
  const router = useRouter();
  const state = useApi("/seller-applications/mine");
  const [busy, setBusy] = useState(false);
  useEffect(() => { if (me.sellerStatus === "approved") router.replace("/dashboard/seller"); }, [me, router]);

  async function submit(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const file = data.get("document");
    if (file.size > 1024 * 1024) return toast.error("Document must be under 1 MB");
    setBusy(true);
    const body = { businessName: data.get("businessName"), businessDescription: data.get("businessDescription"), nidOrDocument: await read(file) };
    await run(() => api("/seller-applications", { method: "POST", body }), () => { state.reload(); reload(); });
    setBusy(false);
  }

  return (
    <Loaded state={state}>
      {({ application }) => {
        const waiting = application?.status === "pending" && application.businessDescription !== "Registered as a seller during sign-up";
        return (
          <div className="max-w-2xl space-y-4">
            <h1 className="text-2xl font-bold">Become a seller</h1>
            {application && <div className="card-surface p-4"><p>Application status: <Status value={application.status} /></p><p className="text-sm opacity-70">{application.businessName}, sent {date(application.createdAt)}</p></div>}
            {!waiting && (
              <form onSubmit={submit} className="card-surface grid gap-4 p-6">
                <label className="field">Business name<input name="businessName" required minLength={2} maxLength={80} className="input" /></label>
                <label className="field">What will you sell?<textarea name="businessDescription" required minLength={20} maxLength={600} rows={4} className="textarea" /></label>
                <label className="field">NID or document (JPG, PNG or PDF, under 1 MB)<input name="document" type="file" required accept="image/png,image/jpeg,image/webp,application/pdf" className="file-input" /></label>
                <button className="btn btn-primary" disabled={busy}>{busy ? "Sending…" : "Submit application"}</button>
              </form>
            )}
          </div>
        );
      }}
    </Loaded>
  );
}
