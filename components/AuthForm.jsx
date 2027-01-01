"use client";
import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import { api, clearToken, setSignedIn } from "@/lib/api";

export async function upload(file) {
  if (file.size > 2 * 1024 * 1024) throw new Error("Image must be 2 MB or smaller");
  const form = new FormData();
  form.append("image", file);
  return (await api("/uploads", { method: "POST", form })).url;
}
// only same-site paths, so a crafted link cannot send users elsewhere
const safe = (next) => (next && next.startsWith("/") && !next.startsWith("//") && !next.includes("\\") ? next : "/dashboard");

export default function AuthForm({ register }) {
  const next = safe(useSearchParams().get("next"));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const email = data.get("email").trim();
    const password = data.get("password");
    setError("");
    if (register && !/^(?=.*[a-z])(?=.*[A-Z]).{6,}$/.test(password)) return setError("Password needs 6+ characters with an uppercase and a lowercase letter");
    setBusy(true);
    const result = register
      ? await authClient.signUp.email({ email, password, name: data.get("name").trim(), accountType: data.get("accountType") })
      : await authClient.signIn.email({ email, password });
    if (result.error) {
      setBusy(false);
      return setError(result.error.message || "Could not sign you in");
    }
    clearToken();
    setSignedIn(true);
    const file = register && data.get("photo");
    const link = register && data.get("imageUrl").trim();
    if (file?.size || link) {
      try {
        const image = file?.size ? await upload(file) : link;
        await api("/users/me", { method: "PATCH", body: { name: data.get("name").trim(), image } });
      } catch (err) {
        toast.error(`Account created, but the photo was not saved: ${err.message}`);
      }
    }
    toast.success(register ? "Account created" : "Welcome back");
    setTimeout(() => window.location.assign(next), 700);
  }

  return (
    <div className="wrap max-w-md py-12">
      <form onSubmit={submit} className="card-surface grid gap-4 p-6">
        <h1 className="text-2xl font-bold">{register ? "Create your account" : "Log in"}</h1>
        {error && <p role="alert" className="alert alert-error alert-soft">{error}</p>}
        {register && <label className="field">Full name<input name="name" required minLength={2} maxLength={60} className="input" /></label>}
        <label className="field">Email<input name="email" type="email" required autoComplete="email" className="input" /></label>
        <label className="field">Password<input name="password" type="password" required minLength={6} autoComplete={register ? "new-password" : "current-password"} className="input" /></label>
        {register && (
          <>
            <label className="field">Profile image (under 2 MB)<input name="photo" type="file" accept="image/png,image/jpeg,image/webp" className="file-input" /></label>
            <label className="field">Or a profile image URL<input name="imageUrl" type="url" className="input" /></label>
            <fieldset className="grid grid-cols-2 gap-2">
              <legend className="mb-1 font-medium">I want to</legend>
              {[["buy", "Buy"], ["sell", "Sell"]].map(([v, l]) => (
                <label key={v} className="card-surface flex cursor-pointer items-center gap-2 p-3"><input type="radio" name="accountType" value={v} defaultChecked={v === "buy"} className="radio radio-primary radio-sm" />I want to {l}</label>
              ))}
            </fieldset>
          </>
        )}
        <button className="btn btn-primary" disabled={busy}>{busy ? <span className="loading loading-spinner" /> : register ? "Register" : "Log in"}</button>
        {process.env.NEXT_PUBLIC_GOOGLE_ENABLED === "true" && <button type="button" className="btn" onClick={() => authClient.signIn.social({ provider: "google", callbackURL: next })}>Continue with Google</button>}
        <p className="text-center text-sm">{register ? <>Already registered? <Link href="/login" className="link link-primary">Log in</Link></> : <>New here? <Link href="/register" className="link link-primary">Create an account</Link></>}</p>
      </form>
    </div>
  );
}
