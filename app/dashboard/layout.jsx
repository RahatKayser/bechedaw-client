"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Bell } from "lucide-react";
import Guard from "@/components/Guard";
import { useMe } from "@/components/Providers";
import { logout } from "@/components/Navbar";
import { Img, Spinner, Status } from "@/components/ui";
import { useApi, api } from "@/lib/api";

const NAV = {
  user: [["", "Overview"], ["/orders", "My Orders"], ["/wishlist", "Wishlist"], ["/reviews", "My Reviews"], ["/payments", "Payments"], ["/become-seller", "Become a Seller"], ["/profile", "Profile"]],
  seller: [["", "Overview"], ["/listings", "My Listings"], ["/listings/create", "Create Listing"], ["/sales", "My Sales"], ["/purchases", "My Purchases"], ["/wishlist", "Wishlist"], ["/reviews", "My Reviews"], ["/payments", "Payments"], ["/profile", "Profile"]],
  admin: [["", "Overview"], ["/users", "Users"], ["/sellers", "Sellers"], ["/listings", "Listings"], ["/categories", "Categories"], ["/orders", "Orders"], ["/transactions", "Transactions"], ["/reviews", "Reviews"], ["/profile", "Profile"]],
};

function Bellbox({ base, me }) {
  const state = useApi("/notifications");
  const [open, setOpen] = useState(false);
  const toggle = async () => {
    setOpen(!open);
    if (!open && state.data?.unread) await api("/notifications/read", { method: "PATCH" }).catch(() => {});
    if (open) state.reload();
  };
  const href = (link) => `${base}/${me.role === "seller" && link.startsWith("orders/") ? link.replace("orders", "purchases") : link}`;
  return (
    <div className="relative">
      <button className="btn btn-ghost btn-sm indicator" onClick={toggle} aria-label="Notifications">
        <Bell size={18} />{state.data?.unread > 0 && <span className="badge badge-accent badge-xs indicator-item">{state.data.unread}</span>}
      </button>
      {open && (
        <ul className="card-surface absolute right-0 z-20 mt-2 max-h-96 w-72 overflow-y-auto shadow-lg">
          {!state.data?.items.length && <li className="p-4 text-sm">No notifications yet</li>}
          {state.data?.items.map((n) => (
            <li key={n._id} className="border-b border-base-300 p-3 text-sm">
              {n.link ? <Link href={href(n.link)} onClick={() => setOpen(false)} className="font-semibold link">{n.title}</Link> : <strong>{n.title}</strong>}
              <p>{n.message}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Shell({ children }) {
  const { me } = useMe();
  const path = usePathname();
  const router = useRouter();
  const area = path.split("/")[2];
  const approved = me.role === "seller" && me.sellerStatus === "approved";
  // buyers, plus sellers who are not approved yet, may use the buyer area
  const wrong = area && (area === "user" ? me.role === "admin" || approved : area !== me.role);
  useEffect(() => {
    if (!area || !NAV[area]) return;
    if (wrong) router.replace(area === "user" && approved ? path.replace("/user", "/seller").replace("/seller/orders", "/seller/purchases").replace("/seller/become-seller", "/seller") : "/unauthorized");
  }, [wrong, area, approved, path, router]);
  if (!area || !NAV[area]) return children;
  if (wrong) return <Spinner />;
  const base = `/dashboard/${area}`;
  const pending = area === "seller" && !approved;

  return (
    <div className="flex flex-col lg:flex-row">
      <aside className="border-b border-base-300 bg-base-100 lg:min-h-[calc(100vh-4rem)] lg:w-56 lg:shrink-0 lg:border-b-0 lg:border-r">
        <nav className="flex gap-1 overflow-x-auto whitespace-nowrap p-3 lg:flex-col" aria-label="Dashboard">
          {!pending && NAV[area].map(([p, label]) => <Link key={p} href={base + p} className={`btn btn-sm justify-start ${path === base + p ? "btn-primary" : "btn-ghost"}`}>{label}</Link>)}
          <button onClick={logout} className="btn btn-sm btn-ghost justify-start">Logout</button>
        </nav>
      </aside>
      <div className="min-w-0 flex-1">
        <header className="flex items-center justify-end gap-3 border-b border-base-300 bg-base-100 px-4 py-2">
          <Bellbox base={base} me={me} />
          <Img src={me.image} alt="" className="size-8 rounded-full" />
          <div className="text-sm leading-tight"><p className="font-semibold">{me.name}</p><p className="capitalize opacity-70">{area === "user" ? "Buyer" : me.role}</p></div>
        </header>
        <div className="p-4 lg:p-6">
          {pending ? (
            <div className="card-surface mx-auto max-w-lg space-y-3 p-8 text-center">
              <h1 className="text-2xl font-bold">Seller account <Status value={me.sellerStatus} /></h1>
              <p>{me.sellerStatus === "rejected" ? "Your application was not approved. You can send a new one with better details." : "An admin is reviewing your application. Add your business details and ID to speed it up."}</p>
              <div className="flex flex-wrap justify-center gap-2"><Link href="/dashboard/user/become-seller" className="btn btn-primary">Application details</Link><Link href="/dashboard/user" className="btn">Buyer dashboard</Link></div>
            </div>
          ) : children}
        </div>
      </div>
    </div>
  );
}

export default function DashboardLayout({ children }) {
  return <Guard><Shell>{children}</Shell></Guard>;
}
