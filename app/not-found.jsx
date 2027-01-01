import Link from "next/link";
export default function NotFound() {
  return (
    <div className="wrap grid place-items-center gap-4 py-24 text-center">
      <span className="price-tag text-4xl">404</span>
      <h1 className="text-3xl font-bold">We could not find that page</h1>
      <p>The item may have been sold or the link is wrong.</p>
      <Link href="/" className="btn btn-primary">Go to homepage</Link>
    </div>
  );
}
