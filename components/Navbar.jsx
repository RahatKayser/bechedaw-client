"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, Search, X } from "lucide-react";
import { useMe } from "./Providers";
import { Img } from "./ui";
import { authClient } from "@/lib/auth-client";
import { clearToken } from "@/lib/api";

export const Logo = () => (
  <Link href="/" className="flex items-center gap-1 sm:gap-2 font-[family-name:var(--font-display)] text-base sm:text-xl font-extrabold">
    <img src="/icon.svg" alt="" className="size-7 sm:size-8" /> Bechedaw.com
  </Link>
);
const LINKS = [["/", "Home"], ["/listings", "Browse Listings"], ["/categories", "Categories"], ["/about", "About Us"], ["/contact", "Contact"]];

export async function logout() {
  await authClient.signOut();
  clearToken();
  window.location.assign("/");
}

export default function Navbar() {
  const { me, loading } = useMe();
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const path = usePathname();
  const router = useRouter();
  const base = me && `/dashboard/${me.role}`;

  const search = (e) => {
    e.preventDefault();
    const q = new FormData(e.currentTarget).get("q").trim();
    setOpen(false);
    router.push(`/listings?q=${encodeURIComponent(q)}`);
  };
  const searchForm = (cls) => (
    <form onSubmit={search} className={cls} role="search">
      <label className="input input-sm w-full"><Search size={16} /><input name="q" type="search" placeholder="Search products" aria-label="Search products" /></label>
    </form>
  );
  const links = LINKS.map(([href, label]) => (
    <Link key={href} href={href} onClick={() => setOpen(false)} className={`rounded-md px-2 py-1 hover:text-primary ${path === href ? "font-semibold text-primary" : ""}`}>{label}</Link>
  ));
  const userLinks = me && [
    [base, "Dashboard"],
    me.role === "seller" && [`${base}/listings`, "My Listings"],
    me.role !== "admin" && [me.role === "seller" ? `${base}/purchases` : `${base}/orders`, "My Orders"],
    [`${base}/profile`, "Profile Settings"],
  ].filter(Boolean);

  return (
    <header className="sticky top-0 z-30 border-b border-base-300 bg-base-100">
      <div className="wrap flex h-16 items-center gap-1 sm:gap-3">
        <button className="btn btn-ghost btn-sm xl:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        <Logo />
        <nav className="ml-4 hidden gap-2 xl:flex">{links}</nav>
        {searchForm("ml-auto hidden w-56 md:block")}
        <div className="ml-auto flex items-center gap-1 sm:gap-2 md:ml-2">
          {loading ? <span className="skeleton size-9 rounded-full" /> : me ? (
            <div className="relative">
              <button onClick={() => setMenu(!menu)} aria-label="Account menu" aria-expanded={menu} className="block">
                <Img src={me.image} alt={me.name} className="size-9 rounded-full border-2 border-primary" />
              </button>
              {menu && (
                <ul className="menu absolute right-0 mt-2 w-52 card-surface shadow-lg" onClick={() => setMenu(false)}>
                  <li className="menu-title truncate">{me.name}</li>
                  {userLinks.map(([href, label]) => <li key={label}><Link href={href}>{label}</Link></li>)}
                  <li><button onClick={logout}>Logout</button></li>
                </ul>
              )}
            </div>
          ) : (
            <>
              <Link href="/login" className="btn btn-ghost btn-sm">Login</Link>
              <Link href="/register" className="btn btn-primary btn-sm">Register</Link>
            </>
          )}
        </div>
      </div>
      {open && <div className="wrap flex flex-col gap-1 pb-4 xl:hidden">{searchForm("mb-2 md:hidden")}{links}</div>}
    </header>
  );
}
