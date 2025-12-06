/*
// app/components/Navbar.tsx
'use client'

import { useAuth } from "@/providers/authprovider/page";
import Link from "next/link";
import { useRouter } from "next/navigation";


export default function Navbar() {
  const { user, loading, logout } = useAuth();
  const router = useRouter();

  const onLogout = async () => {
    await logout();
    router.push("/logout");
  };

  return (
    <nav className="w-full bg-slate-100 p-3 shadow flex justify-between items-center">
      <div className="flex items-center gap-4">
        <Link href="/todos" className="font-semibold">Todos</Link>
        <Link href="/profile">Profile</Link>
        <Link href="/register">Register</Link>
      </div>

      <div className="flex items-center gap-4">
        {!loading && user ? (
          <>
            <span className="text-sm">Logged in as <strong>{user.username}</strong></span>
            <button onClick={onLogout} className="bg-red-500 text-white px-3 py-1 rounded">Logout</button>
          </>
        ) : (
          <Link href="/login" className="bg-blue-500 text-white px-3 py-1 rounded">Login</Link>
        )}
      </div>
    </nav>
  );
}*/
