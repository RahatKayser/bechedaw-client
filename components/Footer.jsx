"use client";
import Link from "next/link";
import toast from "react-hot-toast";
import { Logo } from "./Navbar";

const XLogo = () => <svg viewBox="0 0 24 24" className="size-5" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>;
const FB = () => <svg viewBox="0 0 24 24" className="size-5" fill="currentColor"><path d="M14 8h3V4h-3a5 5 0 0 0-5 5v2H6v4h3v7h4v-7h3l1-4h-4V9a1 1 0 0 1 1-1z" /></svg>;

export default function Footer() {
  return (
    <footer className="mt-16 bg-neutral text-neutral-content">
      <div className="wrap grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-3">
          <Logo />
          <p className="text-sm opacity-80">A community marketplace for pre-owned goods, with approved sellers and checked listings.</p>
          <div className="flex gap-3">
            <a href="https://x.com" aria-label="Bechedaw on X" className="hover:text-secondary"><XLogo /></a>
            <a href="https://facebook.com" aria-label="Bechedaw on Facebook" className="hover:text-secondary"><FB /></a>
          </div>
        </div>
        <nav className="flex flex-col gap-2 text-sm">
          <h3 className="font-semibold">Quick links</h3>
          {[["/listings", "Browse listings"], ["/categories", "Categories"], ["/become-seller", "Become a seller"], ["/about", "About Us"], ["/contact", "Contact"], ["/terms", "Terms"]].map(([h, l]) => <Link key={h} href={h} className="hover:text-secondary">{l}</Link>)}
        </nav>
        <address className="space-y-2 text-sm not-italic">
          <h3 className="font-semibold">Contact</h3>
          <p>support@bechedaw.khl</p><p>+880 1700-000000</p><p>Khulna, Bangladesh</p>
        </address>
        <form className="space-y-3" onSubmit={(e) => { e.preventDefault(); e.currentTarget.reset(); toast.success("Thanks for subscribing"); }}>
          <h3 className="font-semibold">Newsletter</h3>
          <input type="email" required aria-label="Email address" placeholder="Your email" className="input input-sm w-full text-base-content" />
          <button className="btn btn-secondary btn-sm">Subscribe</button>
        </form>
      </div>
      <p className="border-t border-white/15 py-4 text-center text-sm opacity-70">© {new Date().getFullYear()} Bechedaw.com. All rights reserved.</p>
    </footer>
  );
}
