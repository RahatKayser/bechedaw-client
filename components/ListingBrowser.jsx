"use client";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import ListingCard from "./ListingCard";
import { CardSkeletons, Empty, ErrorBox, Pager } from "./ui";
import { useApi, query } from "@/lib/api";

/** Search, filter, sort and paginate. All work happens in the API; state lives in the URL. */
export default function ListingBrowser({ category }) {
  const router = useRouter();
  const path = usePathname();
  const params = useSearchParams();
  const values = Object.fromEntries(params);
  const categories = useApi("/categories");
  const state = useApi(`/listings?${query({ ...values, ...(category && { category }) })}`);
  const go = (next) => router.push(`${path}?${query(next)}`, { scroll: false });
  const submit = (e) => { e.preventDefault(); go(Object.fromEntries(new FormData(e.currentTarget))); };

  return (
    <div className="grid gap-6 lg:grid-cols-[16rem_1fr]">
      <form key={params.toString() + (categories.data ? "1" : "0")} onSubmit={submit} className="card-surface grid h-fit gap-3 p-4 sm:grid-cols-2 lg:grid-cols-1">
        <label className="field">Search<input name="q" defaultValue={values.q} placeholder="Title or description" className="input" /></label>
        {!category && (
          <label className="field">Category
            <select name="category" defaultValue={values.category || ""} className="select">
              <option value="">All categories</option>
              {categories.data?.items.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
            </select>
          </label>
        )}
        <label className="field">Condition
          <select name="condition" defaultValue={values.condition || ""} className="select">
            <option value="">Any</option>{["new", "like-new", "used", "refurbished"].map((c) => <option key={c}>{c}</option>)}
          </select>
        </label>
        <label className="field">Location<input name="location" defaultValue={values.location} placeholder="City" className="input" /></label>
        <div className="grid grid-cols-2 gap-2">
          <label className="field">Min ৳<input name="min" type="number" min="0" defaultValue={values.min} className="input" /></label>
          <label className="field">Max ৳<input name="max" type="number" min="0" defaultValue={values.max} className="input" /></label>
        </div>
        <label className="field">Sort by
          <select name="sort" defaultValue={values.sort || "newest"} className="select">
            <option value="newest">Newest</option><option value="price_asc">Price: low to high</option>
            <option value="price_desc">Price: high to low</option><option value="popular">Most viewed</option>
          </select>
        </label>
        <button className="btn btn-primary">Apply filters</button>
        <button type="button" className="btn btn-ghost" onClick={() => router.push(path)}>Clear</button>
      </form>
      <div>
        {state.error ? <ErrorBox message={state.error} retry={state.reload} /> : state.loading || !state.data ? <CardSkeletons count={6} /> : (
          <>
            <p className="mb-3 text-sm opacity-70">{state.data.total} items found</p>
            {state.data.items.length === 0 ? <Empty title="No items match these filters" hint="Widen the price range or clear a filter." /> : (
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{state.data.items.map((i) => <ListingCard key={i._id} item={i} />)}</div>
            )}
            <Pager page={state.data.page} pages={state.data.pages} onChange={(page) => go({ ...values, page })} />
          </>
        )}
      </div>
    </div>
  );
}
