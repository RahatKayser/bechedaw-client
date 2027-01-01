"use client";
import { useState } from "react";
import UserTable from "@/components/UserTable";
import { Loaded, PageHead, Table, run } from "@/components/ui";
import { useApi, api, date } from "@/lib/api";
export default function Sellers() {
  const state = useApi("/seller-applications?status=pending");
  const [version, setVersion] = useState(0);
  const [doc, setDoc] = useState("");
  const review = (id, status) => run(() => api(`/seller-applications/${id}`, { method: "PATCH", body: { status } }), () => { state.reload(); setVersion((v) => v + 1); });
  return (
    <div className="space-y-6">
      <section>
        <PageHead title="Pending applications" />
        <Loaded state={state}>{(d) => <Table empty="No applications waiting" head={["Applicant", "Business", "About", "Sent", "Actions"]} rows={d.items.map((a) => ({ key: a._id, cells: [
          <div>{a.user?.name}<br /><span className="text-xs">{a.user?.email}</span></div>, a.businessName, <p className="w-60 whitespace-normal">{a.businessDescription}</p>, date(a.createdAt),
          <div className="flex gap-1">
            {a.hasDocument && <button className="btn btn-sm" onClick={() => run(() => api(`/seller-applications/${a._id}/document`), (r) => setDoc(r.document))}>Document</button>}
            <button className="btn btn-sm btn-primary" onClick={() => review(a._id, "approved")}>Approve</button>
            <button className="btn btn-sm" onClick={() => review(a._id, "rejected")}>Reject</button>
          </div>,
        ] }))} />}</Loaded>
      </section>
      <section><PageHead title="All sellers" /><UserTable key={version} sellers onChange={state.reload} /></section>
      {doc && (
        <div className="modal modal-open"><div className="modal-box max-w-2xl">
          {!doc.startsWith("data:") ? <p className="break-all">{/^https?:/.test(doc) ? <a className="link" href={doc} target="_blank" rel="noreferrer">{doc}</a> : doc}</p> : doc.startsWith("data:image") ? <img src={doc} alt="Seller document" className="w-full" /> : <a href={doc} download="seller-document.pdf" className="btn btn-primary">Download PDF</a>}
          <div className="modal-action"><button className="btn" onClick={() => setDoc("")}>Close</button></div>
        </div></div>
      )}
    </div>
  );
}
