"use client";
import { useState } from "react";
import Filters from "./Filters";
import UserDetails from "./UserDetails";
import { Loaded, Table, Status, Pager, Confirm, run } from "./ui";
import { useApi, api, query } from "@/lib/api";

export default function UserTable({ sellers, onChange }) {
  const [filters, setFilters] = useState({});
  const [view, setView] = useState(null);
  const state = useApi(`/admin/users?${query({ ...filters, ...(sellers && { role: "seller" }) })}`);
  const patch = (path, body) => run(() => api(path, { method: "PATCH", body }), () => { state.reload(); onChange?.(); });
  return (
    <>
      <Filters onApply={setFilters} search="Name or email" selects={[sellers ? ["sellerStatus", "Any seller status", ["pending", "approved", "rejected"]] : ["role", "Any role", ["user", "seller", "admin"]]]} />
      <Loaded state={state}>{(d) => <>
        <Table empty="No accounts match" head={["Name", "Email", "Role", "Status", "Actions"]} rows={d.items.map((u) => ({ key: u._id, cells: [
          u.name, u.email, u.role, u.isBanned ? <Status value="banned" /> : u.sellerStatus ? <Status value={u.sellerStatus} /> : "Active",
          <div className="flex gap-1">
            <button className="btn btn-sm" onClick={() => setView(u._id)}>View</button>
            {u.role !== "admin" && <>
              <Confirm label={u.isBanned ? "Unban" : "Ban"} title={`${u.isBanned ? "Unban" : "Ban"} ${u.name}?`} onConfirm={() => patch(`/admin/users/${u._id}/ban`, { isBanned: !u.isBanned })} />
              {u.sellerStatus === "approved" ? <Confirm label="Suspend seller" title={`Suspend ${u.name} from selling?`} onConfirm={() => patch(`/admin/users/${u._id}/seller`, { sellerStatus: "rejected" })} />
                : <Confirm label="Make seller" title={`Give ${u.name} approved seller access?`} onConfirm={() => patch(`/admin/users/${u._id}/seller`, { sellerStatus: "approved" })} />}
            </>}
          </div>,
        ] }))} />
        <Pager page={d.page} pages={d.pages} onChange={(page) => setFilters({ ...filters, page })} />
      </>}</Loaded>
      {view && <UserDetails id={view} onClose={() => setView(null)} />}
    </>
  );
}
