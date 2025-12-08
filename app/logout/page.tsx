

"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/_utils/apiFetch";

export default function LogoutPage() {
  const [message, setMessage] = useState("Logging out…");

  useEffect(() => {
    async function doLogout() {
      const res = await apiFetch("/api/logout", { method: "POST" });
      if (res?.ok) {
        const data = await res.json();
        setMessage(data.message);
      } else {
        setMessage("Could not log out, try again.");
      }
    }

    doLogout();
  }, []);

  return (
    <div className="max-w-md mx-auto p-6 text-center">
      <h1 className="text-xl font-bold">{message}</h1>
      <p>Du kan nu stänga fönstret eller logga in igen.</p>
    </div>
  );
}
