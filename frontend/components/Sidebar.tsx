"use client";

import Link from "next/link";

export default function Sidebar() {
  return (
    <div className="w-64 bg-zinc-900 p-6 space-y-4">
      <h1 className="text-xl font-bold">⚡ CMS</h1>

      <nav className="flex flex-col gap-3">
        <Link href="/dashboard">Dashboard</Link>
        <Link href="/dashboard/pages">Pages</Link>
        <Link href="/pages/new">Create Page</Link>
      </nav>
    </div>
  );
}