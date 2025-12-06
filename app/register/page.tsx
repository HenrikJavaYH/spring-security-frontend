"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { apiFetch } from "../_utils/apiFetch";

export default function RegisterPage() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);

  const registerUser = async () => {
    setMessage(null);

    const res = await apiFetch("/api/auth/register", {
  method: "POST",
  body: JSON.stringify({
    username,
    password
  }),
});


    if (!res) {
      setMessage("Network error");
      return;
    }

    if (!res.ok) {
      const text = await res.text();
      setMessage(text || "Registration failed");
      return;
    }

    setMessage("Account created! Redirecting to login...");
    setUsername("");
    setPassword("");

  
    setTimeout(() => router.push("/login"), 1200);
  };

  return (
    <div className="max-w-sm mx-auto p-6 flex flex-col gap-4">
      <h1 className="text-xl font-bold">Create Account</h1>

      <input
        type="text"
        placeholder="Username"
        className="border p-2 rounded text-white"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        className="border p-2 rounded text-white"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button
        onClick={registerUser}
        className="bg-green-500 hover:bg-green-600 text-white py-2 rounded"
      >
        Register
      </button>

      <div className="text-sm">
        Har du redan ett konto?
        <button
          onClick={() => router.push("/login")}
          className="text-blue-500 underline ml-1"
        >
          Logga in
        </button>
      </div>

      {message && <p className="text-blue-600">{message}</p>}
    </div>
  );
}
