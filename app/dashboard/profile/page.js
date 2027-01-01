"use client";
import { auth, Status } from "../../lib";
export default function Profile() {
  const { data, isPending } = auth.useSession();
  if (!data) return <Status loading={isPending} empty="Please log in first" />;
  const u = data.user;
  async function save(e) {
    e.preventDefault();
    const { error } = await auth.updateUser(Object.fromEntries(new FormData(e.target)));
    alert(error ? error.message : "Profile updated");
  }
  return (<form onSubmit={save} className="card mx-auto max-w-md space-y-3"><h1 className="text-2xl font-bold">Profile</h1><p>{u.email} · {u.role}</p>
    {["name", "image", "phone", "address"].map((n) => <label key={n} className="block capitalize">{n}<input name={n} defaultValue={u[n] || ""} required={n === "name"} /></label>)}<button className="btn">Save</button></form>);
}
