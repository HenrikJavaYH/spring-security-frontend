"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "../_utils/apiFetch";
import ProtectedLayout from "@/(protected)/layout/layout";

interface User {
  id: string;
  username: string;
  roles: string[];
}

function AdminContent() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function loadUsers() {
    setLoading(true);
    setError(null);

    const res = await apiFetch("/api/admin/users");
    if (!res) {
      setError("Network error");
      setLoading(false);
      return;
    }

    if (res.status === 401) {
      setError("Not logged in");
      setLoading(false);
      return;
    }

    if (res.status === 403) {
      setError("Du har inte behörighet att besöka denna sida.");
      setLoading(false);
      return;
    }

    try {
      const data = await res.json();
      setUsers(data);
    } catch {
      setError("Failed to parse users");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadUsers();
  }, []);

  async function deleteUser(id: string, username: string) {
    if (!confirm(`Vill du verkligen ta bort användaren ${username}?`)) return;

    const res = await apiFetch(`/api/admin/users/${id}`, { method: "DELETE" });

    if (!res || !res.ok) {
      alert("Fel vid borttagning (kan inte ta bort dig själv)");
      return;
    }

    alert("User deleted");
    loadUsers();
  }

  if (loading) return <p>Loading users...</p>;

  return (
    <div className="max-w-xl mx-auto p-4 flex flex-col gap-6">
      <h1 className="text-2xl font-bold">Admin – User Management</h1>

      {error && <p className="text-red-600">{error}</p>}

      <ul className="flex flex-col gap-3">
        {users.map((u) => (
          <li key={u.id} className="border p-4 bg-black rounded shadow text-white flex justify-between">
            <div>
              <p className="font-semibold">{u.username}</p>
              <p className="text-sm text-gray-300">Roles: {u.roles.join(", ")}</p>
            </div>

            <button
              onClick={() => deleteUser(u.id, u.username)}
              className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function AdminPage() {
  return (
    <ProtectedLayout>
      <AdminContent />
    </ProtectedLayout>
  );
}
