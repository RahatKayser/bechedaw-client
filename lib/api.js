"use client";
import { useCallback, useEffect, useState } from "react";

let cached = { token: null, until: 0 };
let signedIn = false;
/** Anonymous visitors never ask for a token, so public pages load without 401 noise. */
export const setSignedIn = (value) => (signedIn = value);
export const clearToken = () => (cached = { token: null, until: 0 });

async function token() {
  if (!signedIn) return null;
  if (cached.until > Date.now()) return cached.token;
  const res = await fetch("/api/auth/token", { credentials: "include" });
  const data = res.ok ? await res.json() : {};
  cached = { token: data.token || null, until: data.token ? Date.now() + 10 * 60_000 : 0 };
  return cached.token;
}

export async function api(path, { method = "GET", body, form } = {}) {
  const jwt = await token();
  const res = await fetch(`/api${path}`, {
    method,
    headers: { ...(jwt && { Authorization: `Bearer ${jwt}` }), ...(body && { "Content-Type": "application/json" }) },
    body: form || (body ? JSON.stringify(body) : undefined),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "The request failed. Please try again.");
  return data;
}

/** GET a resource; returns { data, error, loading, reload }. Pass null to skip. */
export function useApi(path) {
  const [state, setState] = useState({ data: null, error: "", loading: Boolean(path) });
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (!path) return;
    let live = true;
    setState((s) => ({ ...s, loading: true, error: "" }));
    api(path)
      .then((data) => live && setState({ data, error: "", loading: false }))
      .catch((e) => live && setState({ data: null, error: e.message, loading: false }));
    return () => { live = false; };
  }, [path, tick]);
  return { ...state, reload: useCallback(() => setTick((t) => t + 1), []) };
}

export const money = (n) => `৳${Number(n || 0).toLocaleString("en-IN")}`;
export const date = (d) => (d ? new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "");
export const query = (params) => new URLSearchParams(Object.entries(params).filter(([, v]) => v !== "" && v != null)).toString();
