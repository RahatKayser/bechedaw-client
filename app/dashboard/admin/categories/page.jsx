"use client";
import { useState } from "react";
import { Loaded, PageHead, Table, Img, Confirm, run } from "@/components/ui";
import { useApi, api } from "@/lib/api";
export default function Categories() {
  const state = useApi("/categories");
  const [edit, setEdit] = useState(null);
  async function save(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const body = { name: data.get("name"), description: data.get("description"), image: data.get("image"), isActive: data.has("isActive") };
    await run(() => api(edit._id ? `/categories/${edit._id}` : "/categories", { method: edit._id ? "PATCH" : "POST", body }), () => { setEdit(null); state.reload(); });
  }
  return (
    <>
      <PageHead title="Categories"><button className="btn btn-primary" onClick={() => setEdit({ isActive: true })}>Add category</button></PageHead>
      <Loaded state={state}>{(d) => <Table empty="No categories yet" head={["Image", "Name", "Active", "Listings", "Actions"]} rows={d.items.map((c) => ({ key: c._id, cells: [
        <Img src={c.image} alt="" className="size-12 rounded-md" />, c.name, c.isActive ? "Yes" : "No", c.listingCount,
        <div className="flex gap-1"><button className="btn btn-sm" onClick={() => setEdit(c)}>Edit</button><Confirm label="Delete" title={`Delete ${c.name}?`} onConfirm={() => run(() => api(`/categories/${c._id}`, { method: "DELETE" }), state.reload)} /></div>,
      ] }))} />}</Loaded>
      {edit && (
        <div className="modal modal-open" role="dialog" aria-modal="true">
          <form key={edit._id || "new"} onSubmit={save} className="modal-box grid gap-3">
            <label className="field">Name<input name="name" required minLength={2} defaultValue={edit.name} className="input" /></label>
            <label className="field">Description<textarea name="description" required minLength={5} defaultValue={edit.description} className="textarea" /></label>
            <label className="field">Image URL<input name="image" type="url" required defaultValue={edit.image} className="input" /></label>
            <label className="flex gap-2"><input type="checkbox" name="isActive" defaultChecked={edit.isActive} className="checkbox" />Active</label>
            <div className="modal-action"><button type="button" className="btn" onClick={() => setEdit(null)}>Cancel</button><button className="btn btn-primary">Save category</button></div>
          </form>
        </div>
      )}
    </>
  );
}
