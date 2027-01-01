"use client";
import { createContext, useContext } from "react";
import { Toaster } from "react-hot-toast";
import { MotionConfig } from "motion/react";
import { authClient } from "@/lib/auth-client";
import { useApi, setSignedIn } from "@/lib/api";

const Me = createContext({ me: null, loading: true, reload: () => {} });
export const useMe = () => useContext(Me);

export default function Providers({ children }) {
  const { data: session, isPending } = authClient.useSession();
  setSignedIn(Boolean(session));
  const profile = useApi(session ? "/users/me" : null);
  const me = session ? profile.data : null;
  const loading = isPending || Boolean(session && !profile.data && !profile.error);
  return (
    <Me.Provider value={{ me, loading, error: profile.error, reload: profile.reload }}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
      <Toaster position="top-center" />
    </Me.Provider>
  );
}
