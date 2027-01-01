import Link from "next/link";
export const metadata = { title: "Unauthorized" };
export default function Unauthorized() {
  return (
    <div className="wrap grid place-items-center gap-4 py-24 text-center">
      <h1 className="text-3xl font-bold">You do not have access to this page</h1>
      <p>Your account role does not allow it. Log in with another account or go back home.</p>
      <div className="flex gap-2"><Link href="/" className="btn btn-primary">Go to homepage</Link><Link href="/dashboard" className="btn">My dashboard</Link></div>
    </div>
  );
}
