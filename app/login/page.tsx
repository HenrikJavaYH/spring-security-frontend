"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { apiFetch } from "../_utils/apiFetch";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const login = async () => {
    setError(null);

    const res = await apiFetch("/login", {
      method: "POST",
      body: JSON.stringify({ username, password }),
    });

    if (!res) {
      setError("Network error");
      return;
    }

    if (!res.ok) {
      const text = await res.text();
      setError(text || "Login failed");
      return;
    }

    // Login lyckades → redirect till /todos
    router.push("/todos");
  };

  return (
    <div className="max-w-sm mx-auto p-6 flex flex-col gap-4">
      <h1 className="text-xl font-bold">Login</h1>

      <input
        type="text"
        placeholder="Username"
        className="border p-2 rounded"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        className="border p-2 rounded"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button
        onClick={login}
        className="bg-blue-500 hover:bg-blue-600 text-white py-2 rounded"
      >
        Login
      </button>

      <div className="text-sm">
  Har du inget konto?
  <Link href="/register" className="text-blue-500 underline ml-1">
    Skapa konto
  </Link>
</div>


      {error && <p className="text-red-500">{error}</p>}
    </div>
  );
}