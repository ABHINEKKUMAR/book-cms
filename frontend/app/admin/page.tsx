"use client";

import { useAuth } from "@/hooks/useAuth";
import { useProtected } from "@/hooks/useProtected";

export default function AdminPage() {
  const { user, loading } = useAuth();

  useProtected(user, loading);

  if (loading) return null;

  if (user?.role !== "admin") {
    return (
      <div className="text-red-400 text-center mt-20">
        Access Denied
      </div>
    );
  }

  return (
    <div className="p-10 text-white">
      <h1 className="text-3xl font-bold">Admin Panel</h1>

      <p className="text-zinc-400 mt-2">
        Manage users, roles, system data
      </p>
    </div>
  );
}