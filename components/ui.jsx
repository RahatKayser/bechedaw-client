"use client";
import { useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";

export function Img({ src, alt, className = "" }) {
  const [broken, setBroken] = useState(false);
  return <img src={broken || !src ? "/placeholder.svg" : src} alt={alt} loading="lazy" onError={() => setBroken(true)} className={`object-cover ${className}`} />;
}

export const Spinner = ({ label = "Loading" }) => (
  <div className="grid min-h-60 place-items-center" role="status">
    <span className="loading loading-spinner loading-lg text-primary" />
    <span className="sr-only">{label}</span>
  </div>
);

export const CardSkeletons = ({ count = 4 }) => (
  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
    {Array.from({ length: count }, (_, i) => <div key={i} className="skeleton h-96" />)}
  </div>
);

export const Empty = ({ title, hint, href, action }) => (
  <div className="card-surface grid place-items-center gap-2 p-10 text-center">
    <h3 className="text-lg font-semibold">{title}</h3>
    {hint && <p className="max-w-md opacity-70">{hint}</p>}
    {href && <Link href={href} className="btn btn-primary mt-2">{action}</Link>}
  </div>
);

export const ErrorBox = ({ message, retry }) => (
  <div role="alert" className="alert alert-error alert-soft flex-wrap">
    <span>{message}</span>
    {retry && <button className="btn btn-sm" onClick={retry}>Try again</button>}
    <Link href="/" className="btn btn-sm btn-ghost">Go to homepage</Link>
  </div>
);

/** Renders loading, error and empty states for a useApi() result. */
export function Loaded({ state, children }) {
  if (state.error) return <ErrorBox message={state.error} retry={state.reload} />;
  if (!state.data) return <Spinner />;
  return children(state.data);
}

const TONES = {
  approved: "badge-success", paid: "badge-success", delivered: "badge-success", sold: "badge-neutral",
  pending: "badge-warning", unpaid: "badge-warning", confirmed: "badge-info", shipped: "badge-info",
  rejected: "badge-error", failed: "badge-error", cancelled: "badge-error", refunded: "badge-neutral", banned: "badge-error",
};
export const Status = ({ value }) => <span className={`badge badge-soft capitalize ${TONES[value] || ""}`}>{value === "approved" ? "active" : value}</span>;

export async function run(task, after) {
  try {
    const result = await task();
    if (result?.message) toast.success(result.message);
    after?.(result);
  } catch (error) {
    toast.error(error.message);
  }
}

/** Button that asks for confirmation before running an action. */
export function Confirm({ label, title, className = "btn btn-sm", onConfirm }) {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  return (
    <>
      <button type="button" className={className} onClick={() => setOpen(true)}>{label}</button>
      {open && (
        <div className="modal modal-open whitespace-normal" role="dialog" aria-modal="true">
          <div className="modal-box max-w-sm text-left">
            <h3 className="text-lg font-semibold">{title}</h3>
            <div className="modal-action">
              <button type="button" className="btn" onClick={() => setOpen(false)}>Keep as is</button>
              <button type="button" className="btn btn-primary" disabled={busy}
                onClick={async () => { setBusy(true); await onConfirm(); setBusy(false); setOpen(false); }}>
                {label}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export const Table = ({ head, rows, empty = "Nothing here yet" }) =>
  rows.length === 0 ? <Empty title={empty} /> : (
    <div className="card-surface overflow-x-auto">
      <table className="table">
        <thead><tr>{head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
        <tbody className="whitespace-nowrap">
          {rows.map((row) => <tr key={row.key}>{row.cells.map((cell, i) => <td key={i}>{cell}</td>)}</tr>)}
        </tbody>
      </table>
    </div>
  );

export const Pager = ({ page, pages, onChange }) =>
  pages > 1 && (
    <nav className="join justify-center mt-6 flex" aria-label="Pagination">
      <button className="btn join-item" disabled={page <= 1} onClick={() => onChange(page - 1)}>Previous</button>
      <span className="btn join-item pointer-events-none">Page {page} of {pages}</span>
      <button className="btn join-item" disabled={page >= pages} onClick={() => onChange(page + 1)}>Next</button>
    </nav>
  );

export const PageHead = ({ title, children }) => (
  <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
    <h1 className="text-2xl font-bold sm:text-3xl">{title}</h1>
    {children}
  </div>
);
