"use client";

import { ReactNode, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { apiFetch } from "@/_utils/apiFetch";
import NavBar from "@/_components/navbar.component";

export default function ProtectedLayout({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    async function verifyUser() {
      const res = await apiFetch("/me"); // FIX HERE

      if (!res || !res.ok) {
        router.push("/login");
        return;
      }

      setLoading(false);
    }

    verifyUser();
  }, [router]);

  if (loading) return <p>Loading...</p>;

  return (
    <>
      <NavBar />
      <main>{children}</main>
    </>
  );
}
