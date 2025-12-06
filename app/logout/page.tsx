
/*
// app/logout/page.tsx
'use client'

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { apiFetch } from "../_utils/apiFetch";
import { useAuth } from "@/providers/authprovider/page";


export default function LogoutPage() {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const router = useRouter();
  const { refreshUser } = useAuth();
  const [done, setDone] = useState(false);

  useEffect(() => {
    (async () => {
      await apiFetch("/auth/logout", { method: "POST" });
      await refreshUser();
      setDone(true);
      // keep user on page, or redirect:
      // router.push("/login");
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="max-w-md mx-auto p-6">
      {done ? (
        <>
          <h2 className="text-xl font-bold">You are logged out</h2>
          <p>Thanks — you have been logged out.</p>
        </>
      ) : (
        <p>Logging out…</p>
      )}
    </div>
  );
} */
