"use client";
import { auth } from "./lib";
export default function Form({ register }) {
  async function submit(e) {
    e.preventDefault();
    const v = Object.fromEntries(new FormData(e.target));
    const { error } = register ? await auth.signUp.email(v) : await auth.signIn.email(v);
    error ? alert(error.message) : location.assign("/dashboard");
  }
  return (<form onSubmit={submit} className="card mx-auto max-w-sm space-y-3"><h1 className="text-2xl font-bold">{register ? "Register" : "Login"}</h1>
    {register && <><input name="name" required placeholder="Name" /><input name="image" type="url" placeholder="Profile image URL" /><select name="accountType"><option value="buy">I want to Buy</option><option value="sell">I want to Sell</option></select></>}
    <input name="email" type="email" required placeholder="Email" /><input name="password" type="password" required minLength={6} placeholder="Password" /><button className="btn">Submit</button></form>);
}
