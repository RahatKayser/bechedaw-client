"use client";
import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useMe } from "./Providers";
import { Spinner, ErrorBox } from "./ui";

/** Waits for the session before deciding, so a refresh never bounces a logged-in user to login. */
export default function Guard({ roles, children }) {
  const { me, loading, error, reload } = useMe();
  const router = useRouter();
  const path = usePathname();
  const allowed = me && (!roles || roles.includes(me.role));
  useEffect(() => {
    if (loading || error) return;
    if (!me) router.replace(`/login?next=${encodeURIComponent(path)}`);
    else if (!allowed) router.replace("/unauthorized");
  }, [loading, error, me, allowed, path, router]);
  if (error) return <div className="wrap py-10"><ErrorBox message={error} retry={reload} /></div>;
  if (loading || !allowed) return <Spinner label="Checking your session" />;
  return children;
}
