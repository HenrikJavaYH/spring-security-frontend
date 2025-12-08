"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { apiFetch } from "@/_utils/apiFetch";
import { useRouter } from "next/navigation";

type UserInfo = {
  username: string;
  roles: { authority: string }[];
};

export default function NavBar() {
  const [user, setUser] = useState<UserInfo | null>(null);
  const router = useRouter();

  useEffect(() => {
    async function loadUser() {
      const res = await apiFetch("/api/auth/me");
      if (res?.ok) {
        const data = await res.json();
        setUser(data);
      } else {
        setUser(null);
      }
    }
    loadUser();
  }, []);

  const logout = async () => {
    const res = await apiFetch("/api/logout", { method: "POST" });
    if (res && res.ok) {
      router.push("/logout"); // redirect till logout-page med meddelande
    }
  };

  const isAdmin = user?.roles?.some(r => r.authority === "ROLE_ADMIN");

  return (
    <nav className="flex justify-between p-4 bg-gray-200 mb-4">
      <div className="flex gap-4">
        <Link href="/todos">Todos</Link>
        {isAdmin && <Link href="/admin">Admin</Link>}
      </div>

      <div>
        {!user ? (
          <Link href="/login" className="text-blue-600 underline">Login</Link>
        ) : (
          <button
            onClick={logout}
            className="text-red-600 underline"
          >
            Logout ({user.username})
          </button>
        )}
      </div>
    </nav>
  );
}
