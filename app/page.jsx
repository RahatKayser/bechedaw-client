"use client";
import Link from "next/link";
import { motion } from "motion/react";
import { UserPlus, Search, ShieldCheck, Star, BadgeCheck, ClipboardCheck, CreditCard, MessagesSquare, Sparkles } from "lucide-react";
import ListingCard from "@/components/ListingCard";
import { CardSkeletons, Empty, ErrorBox, Img } from "@/components/ui";
import { useApi, money } from "@/lib/api";

const STEPS = [
  [UserPlus, "Create your account", "Join as a buyer or a seller."],
  [Search, "List or browse", "Post your item, or search for what you need."],
  [ShieldCheck, "Pay securely", "Checkout through Stripe."],
  [Star, "Receive and review", "Confirm delivery and rate the seller."],
];
const WHY = [
  [BadgeCheck, "Verified sellers", "An admin approves every seller before they can list."],
  [ClipboardCheck, "Moderated listings", "Each item is reviewed before it goes public."],
  [CreditCard, "Secure payments", "Every payment is verified on our server."],
  [MessagesSquare, "Community reviews", "Only buyers with delivered orders can rate."],
  [Sparkles, "AI shopping assistant", "Describe your budget and city to get real matches."],
];

export default function Home() {
  const featured = useApi("/listings?featured=true&limit=8");
  const categories = useApi("/categories");
  const reviews = useApi("/reviews/testimonials");
  const hero = featured.data?.items[0];

  return (
    <>
      <section className="bg-primary text-primary-content">
        <div className="wrap grid items-center gap-10 py-14 lg:grid-cols-2 lg:py-20">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            <h1 className="text-4xl font-extrabold leading-tight sm:text-6xl">What you no longer use, someone nearby needs.</h1>
            <p className="max-w-xl text-lg opacity-90">Bechedaw is a moderated marketplace for pre-owned goods. Sell with an approved account, or buy with secure online payment and honest reviews.</p>
            <div className="flex flex-wrap gap-3">
              <Link href="/become-seller" className="btn btn-secondary btn-lg">Start Selling</Link>
              <Link href="/listings" className="btn btn-lg btn-outline border-white text-white hover:bg-white hover:text-primary">Explore Listings</Link>
            </div>
          </motion.div>
          <motion.div initial={{ rotate: 0 }} animate={{ rotate: 2 }} transition={{ delay: 0.3, type: "spring" }} className="relative mx-auto w-full max-w-md rounded-box bg-white p-3 shadow-2xl">
            <Img src="https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=900&q=75" alt="A small shop full of goods" className="aspect-[4/3] w-full rounded-lg" />
            {hero && <Link href={`/listings/${hero._id}`} className="price-tag absolute -left-4 bottom-8 max-w-[90%] text-lg shadow-lg">{money(hero.price)}<span className="ml-2 truncate text-sm font-medium">{hero.title}</span></Link>}
          </motion.div>
        </div>
      </section>

      <section className="wrap py-14">
        <div className="mb-6 flex items-end justify-between"><h2 className="text-3xl font-bold">Featured listings</h2><Link href="/listings" className="link link-primary">See all</Link></div>
        {featured.error ? <ErrorBox message={featured.error} retry={featured.reload} />
          : !featured.data ? <CardSkeletons />
          : featured.data.items.length === 0 ? <Empty title="No featured listings yet" hint="Browse all listings while we pick new ones." href="/listings" action="Browse listings" />
          : <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{featured.data.items.map((item) => <ListingCard key={item._id} item={item} />)}</div>}
      </section>

      <section className="bg-base-100 py-14">
        <div className="wrap">
          <h2 className="mb-8 text-3xl font-bold">How Bechedaw.com works</h2>
          <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map(([Icon, title, text], i) => (
              <li key={title} className="border-t-4 border-primary pt-4">
                <div className="flex items-center gap-2 text-primary"><Icon /><span className="font-bold">Step {i + 1}</span></div>
                <h3 className="mt-2 text-lg font-semibold">{title}</h3><p className="opacity-70">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wrap py-14">
        <h2 className="mb-6 text-3xl font-bold">Popular categories</h2>
        {categories.error ? <ErrorBox message={categories.error} retry={categories.reload} /> : !categories.data ? <CardSkeletons /> : (
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-6">
            {categories.data.items.slice(0, 6).map((c) => (
              <Link key={c._id} href={`/categories/${c._id}`} className="card-surface group overflow-hidden hover:border-primary">
                <Img src={c.image} alt="" className="aspect-square w-full transition group-hover:scale-105" />
                <div className="relative bg-base-100 p-3"><h3 className="truncate font-semibold">{c.name}</h3><p className="text-sm opacity-70">{c.listingCount} items</p></div>
              </Link>
            ))}
          </div>
        )}
      </section>

      <section className="bg-base-100 py-14">
        <div className="wrap">
          <h2 className="mb-8 text-3xl font-bold">Why choose Bechedaw.com?</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {WHY.map(([Icon, title, text]) => <div key={title} className="card-surface bg-base-200 p-5"><Icon className="mb-3 text-primary" /><h3 className="font-semibold">{title}</h3><p className="text-sm opacity-70">{text}</p></div>)}
          </div>
        </div>
      </section>

      {reviews.data?.items.length > 0 && (
        <section className="wrap py-14">
          <h2 className="mb-6 text-3xl font-bold">What buyers say</h2>
          <div className="grid gap-5 md:grid-cols-3">
            {reviews.data.items.map((r) => (
              <figure key={r._id} className="card-surface p-6">
                <p className="text-secondary" aria-label={`${r.rating} out of 5`}>{"★".repeat(r.rating)}</p>
                <blockquote className="my-3">{r.comment}</blockquote>
                <figcaption className="text-sm font-semibold">{r.reviewer}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      <section className="wrap pt-4">
        <div className="rounded-box bg-secondary p-8 text-secondary-content sm:flex sm:items-center sm:justify-between">
          <div><h2 className="text-2xl font-bold">Have things gathering dust?</h2><p>Apply as a seller and post your first listing after approval.</p></div>
          <Link href="/become-seller" className="btn btn-neutral mt-4 sm:mt-0">Start Selling</Link>
        </div>
      </section>
    </>
  );
}
