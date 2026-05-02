// // // // // // "use client";

// // // // // // import { useEffect, useState } from "react";
// // // // // // import { getUsers, getStats } from "@/services/api";

// // // // // // export default function Dashboard() {
// // // // // //   const [users, setUsers] = useState<any[]>([]);
// // // // // //   const [stats, setStats] = useState<any>({});

// // // // // //   useEffect(() => {
// // // // // //     load();
// // // // // //   }, []);

// // // // // //   const load = async () => {
// // // // // //     const u = await getUsers();
// // // // // //     const s = await getStats();

// // // // // //     setUsers(u);
// // // // // //     setStats(s);
// // // // // //   };

// // // // // //   return (
// // // // // //     <div className="p-10 bg-black text-white min-h-screen">
// // // // // //       <h1 className="text-3xl mb-6">Admin Dashboard</h1>

// // // // // //       <div className="grid grid-cols-3 gap-4 mb-10">
// // // // // //         <div>Users: {stats.users}</div>
// // // // // //         <div>Books: {stats.books}</div>
// // // // // //         <div>Status: Live</div>
// // // // // //       </div>

// // // // // //       <table className="w-full border">
// // // // // //         <thead>
// // // // // //           <tr>
// // // // // //             <th>Name</th>
// // // // // //             <th>Email</th>
// // // // // //             <th>Role</th>
// // // // // //           </tr>
// // // // // //         </thead>

// // // // // //         <tbody>
// // // // // //           {users.map((u) => (
// // // // // //             <tr key={u.id}>
// // // // // //               <td>{u.name}</td>
// // // // // //               <td>{u.email}</td>
// // // // // //               <td>{u.role}</td>
// // // // // //             </tr>
// // // // // //           ))}
// // // // // //         </tbody>
// // // // // //       </table>
// // // // // //     </div>
// // // // // //   );
// // // // // // }


// // // // // "use client";

// // // // // import { useEffect, useState } from "react";
// // // // // import Link from "next/link";
// // // // // import { getUsers, getStats } from "@/services/api";
// // // // // import { useAuth } from "@/hooks/useAuth";

// // // // // export default function Dashboard() {
// // // // //   const { user, loading } = useAuth();

// // // // //   const [users, setUsers] = useState<any[]>([]);
// // // // //   const [stats, setStats] = useState<any>({});

// // // // //   useEffect(() => {
// // // // //     if (user) load();
// // // // //   }, [user]);

// // // // //   const load = async () => {
// // // // //     const u = await getUsers();
// // // // //     const s = await getStats();

// // // // //     if (!u.error) setUsers(u);
// // // // //     if (!s.error) setStats(s);
// // // // //   };

// // // // //   // 🔒 PROTECT ROUTE
// // // // //   if (loading) return <p className="text-white p-10">Loading...</p>;

// // // // //   if (!user) {
// // // // //     return <p className="text-white p-10">Access Denied</p>;
// // // // //   }

// // // // //   return (
// // // // //     <div className="min-h-screen bg-[#02040A] text-white p-10">

// // // // //       {/* HEADER */}
// // // // //       <div className="flex justify-between items-center mb-10">
// // // // //         <h1 className="text-3xl font-bold">Admin Dashboard</h1>

// // // // //         <div className="space-x-4">
// // // // //           <Link
// // // // //             href="/pages/new"
// // // // //             className="bg-green-500 px-4 py-2 rounded"
// // // // //           >
// // // // //             + Create Page
// // // // //           </Link>

// // // // //           <button
// // // // //             onClick={() => {
// // // // //               localStorage.clear();
// // // // //               location.reload();
// // // // //             }}
// // // // //             className="bg-red-500 px-4 py-2 rounded"
// // // // //           >
// // // // //             Logout
// // // // //           </button>
// // // // //         </div>
// // // // //       </div>

// // // // //       {/* STATS */}
// // // // //       <div className="grid grid-cols-3 gap-6 mb-12">
// // // // //         <div className="bg-white/5 p-6 rounded-xl text-center">
// // // // //           <h2 className="text-3xl">{stats.users || 0}</h2>
// // // // //           <p>Users</p>
// // // // //         </div>

// // // // //         <div className="bg-white/5 p-6 rounded-xl text-center">
// // // // //           <h2 className="text-3xl">{stats.books || 0}</h2>
// // // // //           <p>Books</p>
// // // // //         </div>

// // // // //         <div className="bg-white/5 p-6 rounded-xl text-center">
// // // // //           <h2 className="text-3xl text-green-400">Live</h2>
// // // // //           <p>Status</p>
// // // // //         </div>
// // // // //       </div>

// // // // //       {/* USERS TABLE */}
// // // // //       <h2 className="text-2xl mb-4">Users</h2>

// // // // //       <div className="overflow-x-auto mb-10">
// // // // //         <table className="w-full border border-white/10">
// // // // //           <thead className="bg-white/10">
// // // // //             <tr>
// // // // //               <th className="p-3">Name</th>
// // // // //               <th>Email</th>
// // // // //               <th>Role</th>
// // // // //             </tr>
// // // // //           </thead>

// // // // //           <tbody>
// // // // //             {users.map((u) => (
// // // // //               <tr key={u.id} className="border-t border-white/10">
// // // // //                 <td className="p-3">{u.name}</td>
// // // // //                 <td>{u.email}</td>
// // // // //                 <td>{u.role}</td>
// // // // //               </tr>
// // // // //             ))}
// // // // //           </tbody>
// // // // //         </table>
// // // // //       </div>

// // // // //       {/* CMS SECTION */}
// // // // //       <h2 className="text-2xl mb-4">CMS Pages</h2>

// // // // //       <div className="flex gap-4">
// // // // //         <Link
// // // // //           href="/pages/new"
// // // // //           className="bg-blue-500 px-6 py-3 rounded-xl"
// // // // //         >
// // // // //           Create New Page
// // // // //         </Link>

// // // // //         <Link
// // // // //           href="/pages"
// // // // //           className="border px-6 py-3 rounded-xl"
// // // // //         >
// // // // //           View Pages
// // // // //         </Link>
// // // // //       </div>
// // // // //     </div>
// // // // //   );
// // // // // }


// // // // "use client";

// // // // import { useEffect, useState } from "react";
// // // // import Link from "next/link";
// // // // import {
// // // //   getUsers,
// // // //   getStats,
// // // //   getPages,
// // // // } from "@/services/api";
// // // // import { useAuth } from "@/hooks/useAuth";

// // // // export default function Dashboard() {
// // // //   const { user, loading } = useAuth();

// // // //   const [users, setUsers] = useState<any[]>([]);
// // // //   const [pages, setPages] = useState<any[]>([]);
// // // //   const [stats, setStats] = useState<any>({});

// // // //   useEffect(() => {
// // // //     if (user) load();
// // // //   }, [user]);

// // // //   const load = async () => {
// // // //     const u = await getUsers();
// // // //     const s = await getStats();
// // // //     const p = await getPages();

// // // //     if (!u.error) setUsers(u);
// // // //     if (!s.error) setStats(s);
// // // //     if (!p.error) setPages(p.slice(0, 5)); // recent pages
// // // //   };

// // // //   // 🔒 AUTH
// // // //   if (loading) return <p className="text-white p-10">Loading...</p>;
// // // //   if (!user) return <p className="text-white p-10">Access Denied</p>;

// // // //   return (
// // // //     <div className="min-h-screen bg-[#02040A] text-white p-10 space-y-10">

// // // //       {/* ================= HEADER ================= */}
// // // //       <div className="flex justify-between items-center">
// // // //         <div>
// // // //           <h1 className="text-3xl font-bold">Dashboard</h1>
// // // //           <p className="text-zinc-400 text-sm">
// // // //             Welcome back, {user.name}
// // // //           </p>
// // // //         </div>

// // // //         <div className="flex gap-3">
// // // //           <Link
// // // //             href="/pages/new"
// // // //             className="bg-green-500 px-4 py-2 rounded hover:bg-green-600"
// // // //           >
// // // //             + New Page
// // // //           </Link>

// // // //           <button
// // // //             onClick={() => {
// // // //               localStorage.clear();
// // // //               location.reload();
// // // //             }}
// // // //             className="bg-red-500 px-4 py-2 rounded hover:bg-red-600"
// // // //           >
// // // //             Logout
// // // //           </button>
// // // //         </div>
// // // //       </div>

// // // //       {/* ================= STATS ================= */}
// // // //       <div className="grid md:grid-cols-4 gap-6">

// // // //         <div className="bg-white/5 p-6 rounded-xl">
// // // //           <p className="text-zinc-400 text-sm">Users</p>
// // // //           <h2 className="text-3xl font-bold">{stats.users || 0}</h2>
// // // //         </div>

// // // //         <div className="bg-white/5 p-6 rounded-xl">
// // // //           <p className="text-zinc-400 text-sm">Pages</p>
// // // //           <h2 className="text-3xl font-bold">{stats.pages || 0}</h2>
// // // //         </div>

// // // //         <div className="bg-white/5 p-6 rounded-xl">
// // // //           <p className="text-zinc-400 text-sm">Media</p>
// // // //           <h2 className="text-3xl font-bold">{stats.media || 0}</h2>
// // // //         </div>

// // // //         <div className="bg-white/5 p-6 rounded-xl">
// // // //           <p className="text-zinc-400 text-sm">Status</p>
// // // //           <h2 className="text-2xl text-green-400">Live</h2>
// // // //         </div>

// // // //       </div>

// // // //       {/* ================= QUICK ACTIONS ================= */}
// // // //       <div className="grid md:grid-cols-3 gap-6">

// // // //         <Link
// // // //           href="/pages/new"
// // // //           className="bg-blue-500 p-6 rounded-xl hover:bg-blue-600 transition"
// // // //         >
// // // //           ➕ Create Page
// // // //         </Link>

// // // //         <Link
// // // //           href="/pages"
// // // //           className="bg-purple-500 p-6 rounded-xl hover:bg-purple-600 transition"
// // // //         >
// // // //           📄 Manage Pages
// // // //         </Link>

// // // //         <Link
// // // //           href="/media"
// // // //           className="bg-pink-500 p-6 rounded-xl hover:bg-pink-600 transition"
// // // //         >
// // // //           🖼 Media Library
// // // //         </Link>

// // // //       </div>

// // // //       {/* ================= RECENT PAGES ================= */}
// // // //       <div className="bg-white/5 p-6 rounded-xl">
// // // //         <div className="flex justify-between mb-4">
// // // //           <h2 className="text-xl font-semibold">Recent Pages</h2>
// // // //           <Link href="/pages" className="text-blue-400 text-sm">
// // // //             View All
// // // //           </Link>
// // // //         </div>

// // // //         {pages.length === 0 ? (
// // // //           <p className="text-zinc-400">No pages yet</p>
// // // //         ) : (
// // // //           <div className="space-y-3">
// // // //             {pages.map((p) => (
// // // //               <div
// // // //                 key={p._id}
// // // //                 className="flex justify-between border-b border-white/10 pb-2"
// // // //               >
// // // //                 <div>
// // // //                   <p>{p.title}</p>
// // // //                   <span className="text-xs text-zinc-400">
// // // //                     /{p.slug}
// // // //                   </span>
// // // //                 </div>

// // // //                 <div className="flex gap-3 text-sm">
// // // //                   <a
// // // //                     href={`/${p.slug}`}
// // // //                     target="_blank"
// // // //                     className="text-blue-400"
// // // //                   >
// // // //                     View
// // // //                   </a>
// // // //                   <Link
// // // //                     href={`/pages/${p._id}`}
// // // //                     className="text-yellow-400"
// // // //                   >
// // // //                     Edit
// // // //                   </Link>
// // // //                 </div>
// // // //               </div>
// // // //             ))}
// // // //           </div>
// // // //         )}
// // // //       </div>

// // // //       {/* ================= USERS TABLE ================= */}
// // // //       <div className="bg-white/5 p-6 rounded-xl">
// // // //         <h2 className="text-xl mb-4">Users</h2>

// // // //         <div className="overflow-x-auto">
// // // //           <table className="w-full text-sm">
// // // //             <thead className="bg-white/10">
// // // //               <tr>
// // // //                 <th className="p-3 text-left">Name</th>
// // // //                 <th>Email</th>
// // // //                 <th>Role</th>
// // // //               </tr>
// // // //             </thead>

// // // //             <tbody>
// // // //               {users.map((u) => (
// // // //                 <tr key={u._id} className="border-t border-white/10">
// // // //                   <td className="p-3">{u.name}</td>
// // // //                   <td>{u.email}</td>
// // // //                   <td className="text-zinc-400">{u.role}</td>
// // // //                 </tr>
// // // //               ))}
// // // //             </tbody>
// // // //           </table>
// // // //         </div>
// // // //       </div>

// // // //     </div>
// // // //   );
// // // // }




// // // "use client";

// // // import { useEffect, useState } from "react";
// // // import Link from "next/link";
// // // import { getUsers, getStats, getPages } from "@/services/api";
// // // import { useAuth } from "@/hooks/useAuth";

// // // export default function Dashboard() {
// // //   const { user, loading } = useAuth();

// // //   const [users, setUsers] = useState<any[]>([]);
// // //   const [pages, setPages] = useState<any[]>([]);
// // //   const [stats, setStats] = useState<any>({});
// // //   const [dataLoading, setDataLoading] = useState(true);

// // //   useEffect(() => {
// // //     if (user) load();
// // //   }, [user]);

// // //   const load = async () => {
// // //     setDataLoading(true);

// // //     try {
// // //       const [u, s, p] = await Promise.all([
// // //         getUsers(),
// // //         getStats(),
// // //         getPages(),
// // //       ]);

// // //       if (!u.error) setUsers(u || []);
// // //       if (!s.error) setStats(s || {});
// // //       if (!p.error) setPages((p || []).slice(0, 5));
// // //     } catch (err) {
// // //       console.error("Dashboard load error:", err);
// // //     }

// // //     setDataLoading(false);
// // //   };

// // //   // 🔒 AUTH STATES
// // //   if (loading) {
// // //     return (
// // //       <div className="text-white p-10 text-sm text-zinc-400">
// // //         Loading authentication...
// // //       </div>
// // //     );
// // //   }

// // //   if (!user) {
// // //     return (
// // //       <div className="text-white p-10 text-red-400">
// // //         Access Denied
// // //       </div>
// // //     );
// // //   }

// // //   return (
// // //     <div className="min-h-screen bg-gradient-to-br from-[#05070F] via-[#060A14] to-[#02040A] text-white p-10 space-y-10">

// // //       {/* ================= HEADER ================= */}
// // //       <div className="flex justify-between items-start">
// // //         <div>
// // //           <h1 className="text-3xl font-bold tracking-tight">
// // //             Dashboard
// // //           </h1>

// // //           <p className="text-zinc-400 text-sm mt-1">
// // //             Welcome back,{" "}
// // //             <span className="text-white font-medium">{user.name}</span>
// // //           </p>
// // //         </div>

// // //         <div className="flex gap-3">
// // //           <Link
// // //             href="/pages/new"
// // //             className="bg-gradient-to-r from-green-500 to-emerald-600 px-4 py-2 rounded-lg text-sm hover:opacity-90 transition"
// // //           >
// // //             + New Page
// // //           </Link>

// // //           <button
// // //             onClick={() => {
// // //               localStorage.clear();
// // //               location.href = "/login";
// // //             }}
// // //             className="bg-white/10 px-4 py-2 rounded-lg text-sm hover:bg-white/20 transition"
// // //           >
// // //             Logout
// // //           </button>
// // //         </div>
// // //       </div>

// // //       {/* ================= STATS ================= */}
// // //       <div className="grid md:grid-cols-4 gap-6">

// // //         {[
// // //           { label: "Users", value: stats.users },
// // //           { label: "Pages", value: stats.pages },
// // //           { label: "Media", value: stats.media },
// // //           { label: "Status", value: "Live", color: "text-green-400" },
// // //         ].map((item, i) => (
// // //           <div
// // //             key={i}
// // //             className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:bg-white/10 transition"
// // //           >
// // //             <p className="text-zinc-400 text-sm">{item.label}</p>

// // //             <h2 className={`text-3xl font-bold mt-2 ${item.color || ""}`}>
// // //               {item.value || 0}
// // //             </h2>
// // //           </div>
// // //         ))}

// // //       </div>

// // //       {/* ================= QUICK ACTIONS ================= */}
// // //       <div className="grid md:grid-cols-3 gap-6">

// // //         <Link
// // //           href="/pages/new"
// // //           className="p-6 rounded-2xl bg-blue-500/10 border border-blue-500/20 hover:bg-blue-500/20 transition"
// // //         >
// // //           <h3 className="font-semibold">➕ Create Page</h3>
// // //           <p className="text-sm text-zinc-400 mt-1">
// // //             Add new content instantly
// // //           </p>
// // //         </Link>

// // //         <Link
// // //           href="/pages"
// // //           className="p-6 rounded-2xl bg-purple-500/10 border border-purple-500/20 hover:bg-purple-500/20 transition"
// // //         >
// // //           <h3 className="font-semibold">📄 Manage Pages</h3>
// // //           <p className="text-sm text-zinc-400 mt-1">
// // //             Edit or delete content
// // //           </p>
// // //         </Link>

// // //         <Link
// // //           href="/media"
// // //           className="p-6 rounded-2xl bg-pink-500/10 border border-pink-500/20 hover:bg-pink-500/20 transition"
// // //         >
// // //           <h3 className="font-semibold">🖼 Media Library</h3>
// // //           <p className="text-sm text-zinc-400 mt-1">
// // //             Upload & manage assets
// // //           </p>
// // //         </Link>

// // //       </div>

// // //       {/* ================= RECENT PAGES ================= */}
// // //       <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">

// // //         <div className="flex justify-between mb-5">
// // //           <h2 className="text-lg font-semibold">Recent Pages</h2>

// // //           <Link href="/pages" className="text-blue-400 text-sm hover:underline">
// // //             View All
// // //           </Link>
// // //         </div>

// // //         {dataLoading ? (
// // //           <p className="text-zinc-400 text-sm">Loading pages...</p>
// // //         ) : pages.length === 0 ? (
// // //           <p className="text-zinc-400 text-sm">No pages yet</p>
// // //         ) : (
// // //           <div className="space-y-3">
// // //             {pages.map((p) => (
// // //               <div
// // //                 key={p._id}
// // //                 className="flex justify-between items-center py-2 border-b border-white/10"
// // //               >
// // //                 <div>
// // //                   <p className="font-medium">{p.title}</p>
// // //                   <span className="text-xs text-zinc-500">
// // //                     /{p.slug}
// // //                   </span>
// // //                 </div>

// // //                 <div className="flex gap-4 text-sm">
// // //                   <a
// // //                     href={`/${p.slug}`}
// // //                     target="_blank"
// // //                     className="text-blue-400 hover:underline"
// // //                   >
// // //                     View
// // //                   </a>

// // //                   <Link
// // //                     href={`/pages/${p._id}`}
// // //                     className="text-yellow-400 hover:underline"
// // //                   >
// // //                     Edit
// // //                   </Link>
// // //                 </div>
// // //               </div>
// // //             ))}
// // //           </div>
// // //         )}
// // //       </div>

// // //       {/* ================= USERS ================= */}
// // //       <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">

// // //         <h2 className="text-lg font-semibold mb-4">Users</h2>

// // //         <div className="overflow-x-auto">
// // //           <table className="w-full text-sm">

// // //             <thead className="text-zinc-400 border-b border-white/10">
// // //               <tr>
// // //                 <th className="text-left p-2">Name</th>
// // //                 <th>Email</th>
// // //                 <th>Role</th>
// // //               </tr>
// // //             </thead>

// // //             <tbody>
// // //               {users.map((u) => (
// // //                 <tr key={u._id} className="border-b border-white/5 hover:bg-white/5">
// // //                   <td className="p-2">{u.name}</td>
// // //                   <td>{u.email}</td>
// // //                   <td className="text-zinc-400">{u.role}</td>
// // //                 </tr>
// // //               ))}
// // //             </tbody>

// // //           </table>
// // //         </div>

// // //       </div>

// // //     </div>
// // //   );
// // // }



// // "use client";

// // import { useEffect, useState } from "react";
// // import Link from "next/link";
// // import { getUsers, getStats, getPages } from "@/services/api";
// // import { useAuth } from "@/hooks/useAuth";

// // export default function Dashboard() {
// //   const { user, loading } = useAuth();

// //   const [users, setUsers] = useState<any[]>([]);
// //   const [pages, setPages] = useState<any[]>([]);
// //   const [stats, setStats] = useState<any>({});
// //   const [dataLoading, setDataLoading] = useState(true);

// //   useEffect(() => {
// //     if (user) load();
// //   }, [user]);

// //   const load = async () => {
// //     setDataLoading(true);

// //     try {
// //       // 🔥 ALWAYS AVAILABLE
// //       const p = await getPages();
// //       if (!p.error) setPages((p || []).slice(0, 5));

// //       // 🔥 ADMIN ONLY
// //       if (user.role === "admin") {
// //         const [u, s] = await Promise.all([
// //           getUsers(),
// //           getStats(),
// //         ]);

// //         if (!u.error) setUsers(u || []);
// //         if (!s.error) setStats(s || {});
// //       }

// //     } catch (err) {
// //       console.error("Dashboard load error:", err);
// //     }

// //     setDataLoading(false);
// //   };

// //   // 🔒 AUTH STATES
// //   if (loading) {
// //     return <div className="text-white p-10">Loading...</div>;
// //   }

// //   if (!user) {
// //     return <div className="text-red-400 p-10">Access Denied</div>;
// //   }

// //   return (
// //     <div className="min-h-screen bg-[#02040A] text-white p-10 space-y-10">

// //       {/* ================= HEADER ================= */}
// //       <div className="flex justify-between items-start">
// //         <div>
// //           <h1 className="text-3xl font-bold">Dashboard</h1>
// //           <p className="text-zinc-400 text-sm mt-1">
// //             Welcome, <span className="text-white">{user.name}</span>
// //           </p>

// //           {/* 🔥 ROLE BADGE */}
// //           <span className="inline-block mt-2 px-3 py-1 text-xs rounded-full bg-white/10">
// //             Role: {user.role}
// //           </span>
// //         </div>

// //         <div className="flex gap-3">
// //           {(user.role === "admin" || user.role === "editor") && (
// //             <Link
// //               href="/pages/new"
// //               className="bg-green-500 px-4 py-2 rounded-lg text-sm"
// //             >
// //               + New Page
// //             </Link>
// //           )}

// //           <button
// //             onClick={() => {
// //               localStorage.clear();
// //               location.href = "/login";
// //             }}
// //             className="bg-white/10 px-4 py-2 rounded-lg text-sm"
// //           >
// //             Logout
// //           </button>
// //         </div>
// //       </div>

// //       {/* ================= ADMIN STATS ================= */}
// //       {user.role === "admin" && (
// //         <div className="grid md:grid-cols-4 gap-6">
// //           <div className="bg-white/5 p-6 rounded-xl">
// //             <p className="text-zinc-400 text-sm">Users</p>
// //             <h2 className="text-3xl">{stats.users || 0}</h2>
// //           </div>

// //           <div className="bg-white/5 p-6 rounded-xl">
// //             <p className="text-zinc-400 text-sm">Pages</p>
// //             <h2 className="text-3xl">{stats.pages || 0}</h2>
// //           </div>

// //           <div className="bg-white/5 p-6 rounded-xl">
// //             <p className="text-zinc-400 text-sm">Status</p>
// //             <h2 className="text-3xl text-green-400">Live</h2>
// //           </div>
// //         </div>
// //       )}

// //       {/* ================= QUICK ACTIONS ================= */}
// //       {(user.role === "admin" || user.role === "editor") && (
// //         <div className="grid md:grid-cols-3 gap-6">
// //           <Link href="/pages/new" className="p-6 bg-blue-500/10 rounded-xl">
// //             ➕ Create Page
// //           </Link>

// //           <Link href="/pages" className="p-6 bg-purple-500/10 rounded-xl">
// //             📄 Manage Pages
// //           </Link>

// //           <Link href="/media" className="p-6 bg-pink-500/10 rounded-xl">
// //             🖼 Media
// //           </Link>
// //         </div>
// //       )}

// //       {/* ================= READER VIEW ================= */}
// //       {user.role === "reader" && (
// //         <div className="bg-white/5 p-6 rounded-xl">
// //           <h2 className="text-xl mb-2">Reader Panel</h2>
// //           <p className="text-zinc-400 mb-4">
// //             You can explore published content.
// //           </p>

// //           <Link href="/pages" className="bg-blue-500 px-4 py-2 rounded">
// //             Browse Pages
// //           </Link>
// //         </div>
// //       )}

// //       {/* ================= RECENT PAGES ================= */}
// //       <div className="bg-white/5 p-6 rounded-xl">
// //         <h2 className="mb-4">Recent Pages</h2>

// //         {dataLoading ? (
// //           <p className="text-zinc-400">Loading...</p>
// //         ) : pages.length === 0 ? (
// //           <p className="text-zinc-400">No pages</p>
// //         ) : (
// //           pages.map((p) => (
// //             <div key={p._id} className="flex justify-between py-2">
// //               <div>
// //                 <p>{p.title}</p>
// //                 <span className="text-xs text-zinc-500">/{p.slug}</span>
// //               </div>

// //               <div className="flex gap-4 text-sm">
// //                 <a href={`/${p.slug}`} target="_blank">View</a>

// //                 {(user.role === "admin" || user.role === "editor") && (
// //                   <Link href={`/pages/${p._id}`}>Edit</Link>
// //                 )}
// //               </div>
// //             </div>
// //           ))
// //         )}
// //       </div>

// //       {/* ================= USERS (ADMIN ONLY) ================= */}
// //       {user.role === "admin" && (
// //         <div className="bg-white/5 p-6 rounded-xl">
// //           <h2 className="mb-4">Users</h2>

// //           <table className="w-full text-sm">
// //             <thead>
// //               <tr className="text-zinc-400">
// //                 <th>Name</th>
// //                 <th>Email</th>
// //                 <th>Role</th>
// //               </tr>
// //             </thead>

// //             <tbody>
// //               {users.map((u) => (
// //                 <tr key={u.id}>
// //                   <td>{u.name}</td>
// //                   <td>{u.email}</td>
// //                   <td>{u.role}</td>
// //                 </tr>
// //               ))}
// //             </tbody>
// //           </table>
// //         </div>
// //       )}

// //     </div>
// //   );
// // }




// "use client";

// import { useEffect, useState } from "react";
// import Link from "next/link";
// import {
//   getUsers,
//   getStats,
//   getPages,
//   updateUserRole,
// } from "@/services/api";
// import { useAuth } from "@/hooks/useAuth";

// export default function Dashboard() {
//   const { user, loading } = useAuth();

//   const [users, setUsers] = useState<any[]>([]);
//   const [pages, setPages] = useState<any[]>([]);
//   const [stats, setStats] = useState<any>({});
//   const [dataLoading, setDataLoading] = useState(true);

//   const [darkMode, setDarkMode] = useState(true);
//   const [notifications, setNotifications] = useState<string[]>([]);

//   // ================= LOAD DATA =================
//   useEffect(() => {
//     if (user) load();
//   }, [user]);

//   const load = async () => {
//     setDataLoading(true);

//     try {
//       const p = await getPages();
//       if (!p.error) setPages((p || []).slice(0, 5));

//       if (user.role === "admin") {
//         const [u, s] = await Promise.all([
//           getUsers(),
//           getStats(),
//         ]);

//         if (!u.error) setUsers(u || []);
//         if (!s.error) setStats(s || {});
//       }
//     } catch (err) {
//       console.error(err);
//     }

//     setDataLoading(false);
//   };

//   // ================= ROLE CHANGE =================
//   const handleRoleChange = async (id: string, role: string) => {
//     const res = await updateUserRole(id, role);

//     if (!res.error) {
//       setNotifications((prev) => [
//         "User role updated successfully",
//         ...prev,
//       ]);
//       load();
//     }
//   };

//   // ================= AUTH =================
//   if (loading) return <div className="p-10">Loading...</div>;
//   if (!user) return <div className="p-10 text-red-500">Access Denied</div>;

//   // ================= UI =================
//   return (
//     <div
//       className={`min-h-screen p-10 transition ${
//         darkMode
//           ? "bg-[#02040A] text-white"
//           : "bg-white text-black"
//       }`}
//     >
//       {/* ================= HEADER ================= */}
//       <div className="flex justify-between items-center mb-10">
//         <div>
//           <h1 className="text-3xl font-bold">Dashboard</h1>
//           <p className="text-sm opacity-70">
//             Welcome, {user.name}
//           </p>

//           <span className="mt-2 inline-block px-3 py-1 text-xs bg-blue-500/20 rounded">
//             {user.role.toUpperCase()}
//           </span>
//         </div>

//         <div className="flex gap-3">
//           {/* DARK MODE */}
//           <button
//             onClick={() => setDarkMode(!darkMode)}
//             className="px-3 py-2 bg-white/10 rounded"
//           >
//             {darkMode ? "🌙" : "☀️"}
//           </button>

//           <button
//             onClick={() => {
//               localStorage.clear();
//               location.href = "/login";
//             }}
//             className="px-4 py-2 bg-red-500 rounded"
//           >
//             Logout
//           </button>
//         </div>
//       </div>

//       {/* ================= NOTIFICATIONS ================= */}
//       {notifications.length > 0 && (
//         <div className="mb-6 space-y-2">
//           {notifications.map((n, i) => (
//             <div
//               key={i}
//               className="bg-green-500/10 border border-green-500/20 p-2 rounded text-sm"
//             >
//               {n}
//             </div>
//           ))}
//         </div>
//       )}

//       {/* ================= STATS ================= */}
//       {user.role === "admin" && (
//         <div className="grid md:grid-cols-3 gap-6 mb-10">
//           <div className="p-6 bg-white/5 rounded-xl">
//             <p className="text-sm opacity-70">Users</p>
//             <h2 className="text-3xl">{stats.users || 0}</h2>
//           </div>

//           <div className="p-6 bg-white/5 rounded-xl">
//             <p className="text-sm opacity-70">Pages</p>
//             <h2 className="text-3xl">{stats.pages || 0}</h2>
//           </div>

//           <div className="p-6 bg-white/5 rounded-xl">
//             <p className="text-sm opacity-70">Status</p>
//             <h2 className="text-3xl text-green-400">Live</h2>
//           </div>
//         </div>
//       )}

//       {/* ================= ANALYTICS ================= */}
//       <div className="mb-10 bg-white/5 p-6 rounded-xl">
//         <h2 className="mb-4 font-semibold">Analytics</h2>

//         <div className="flex gap-4">
//           <div className="flex-1 h-24 bg-blue-500/20 rounded"></div>
//           <div className="flex-1 h-24 bg-purple-500/20 rounded"></div>
//           <div className="flex-1 h-24 bg-pink-500/20 rounded"></div>
//         </div>
//       </div>

//       {/* ================= QUICK ACTIONS ================= */}
//       {(user.role === "admin" || user.role === "editor") && (
//         <div className="grid md:grid-cols-3 gap-6 mb-10">
//           <Link href="/pages/new" className="p-6 bg-blue-500/20 rounded">
//             ➕ Create Page
//           </Link>

//           <Link href="/pages" className="p-6 bg-purple-500/20 rounded">
//             📄 Manage Pages
//           </Link>

//           <Link href="/media" className="p-6 bg-pink-500/20 rounded">
//             🖼 Media
//           </Link>
//         </div>
//       )}

//       {/* ================= RECENT PAGES ================= */}
//       <div className="mb-10 bg-white/5 p-6 rounded-xl">
//         <h2 className="mb-4">Recent Pages</h2>

//         {dataLoading ? (
//           <p>Loading...</p>
//         ) : (
//           pages.map((p) => (
//             <div key={p.id} className="flex justify-between py-2">
//               <div>
//                 <p>{p.title}</p>
//                 <span className="text-xs opacity-50">
//                   /{p.slug}
//                 </span>
//               </div>

//               <div className="flex gap-4">
//                 <a href={`/${p.slug}`} target="_blank">
//                   View
//                 </a>

//                 {(user.role === "admin" ||
//                   user.role === "editor") && (
//                   <Link href={`/pages/${p.id}`}>Edit</Link>
//                 )}
//               </div>
//             </div>
//           ))
//         )}
//       </div>

//       {/* ================= USERS ================= */}
//       {user.role === "admin" && (
//         <div className="bg-white/5 p-6 rounded-xl">
//           <h2 className="mb-4">Users</h2>

//           <table className="w-full text-sm">
//             <thead>
//               <tr className="opacity-70">
//                 <th>Name</th>
//                 <th>Email</th>
//                 <th>Role</th>
//               </tr>
//             </thead>

//             <tbody>
//               {users.map((u) => (
//                 <tr key={u.id}>
//                   <td>{u.name}</td>
//                   <td>{u.email}</td>

//                   <td>
//                     <select
//                       value={u.role}
//                       onChange={(e) =>
//                         handleRoleChange(u.id, e.target.value)
//                       }
//                       className="bg-black/40 px-2 py-1 rounded"
//                     >
//                       <option value="admin">Admin</option>
//                       <option value="editor">Editor</option>
//                       <option value="reader">Reader</option>
//                     </select>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}

//       {/* ================= ACTIVITY ================= */}
//       <div className="mt-10 bg-white/5 p-6 rounded-xl">
//         <h2 className="mb-4">Activity</h2>

//         <ul className="text-sm space-y-2 opacity-70">
//           <li>• User logged in</li>
//           <li>• Page created</li>
//           <li>• Media uploaded</li>
//         </ul>
//       </div>
//     </div>
//   );
// }



"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  getUsers,
  getStats,
  getPages,
  updateUserRole,
} from "@/services/api";
import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const { user, loading, logout } = useAuth();
  const router = useRouter();

  const [users, setUsers] = useState<any[]>([]);
  const [pages, setPages] = useState<any[]>([]);
  const [stats, setStats] = useState<any>({});
  const [dataLoading, setDataLoading] = useState(true);

  const [darkMode, setDarkMode] = useState(true);
  const [toast, setToast] = useState("");

  // ================= PROTECT ROUTE =================
  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading]);

  // ================= LOAD DATA =================
  useEffect(() => {
    if (user) load();
  }, [user]);

  const load = async () => {
    setDataLoading(true);

    try {
      const p = await getPages();
      if (!p.error) setPages((p || []).slice(0, 5));

      if (user.role === "admin") {
        const [u, s] = await Promise.all([
          getUsers(),
          getStats(),
        ]);

        if (!u.error) setUsers(u || []);
        if (!s.error) setStats(s || {});
      }
    } catch (err) {
      console.error(err);
    }

    setDataLoading(false);
  };

  // ================= TOAST =================
  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2000);
  };

  // ================= ROLE CHANGE =================
  const handleRoleChange = async (id: string, role: string) => {
    const res = await updateUserRole(id, role);

    if (!res.error) {
      showToast("User role updated");
      load();
    } else {
      showToast(res.error);
    }
  };

  // ================= LOADING =================
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        Loading dashboard...
      </div>
    );
  }

  if (!user) return null;

  // ================= UI =================
  return (
    <div
      className={`min-h-screen transition ${
        darkMode
          ? "bg-[#02040A] text-white"
          : "bg-white text-black"
      }`}
    >
      {/* ================= TOAST ================= */}
      {toast && (
        <div className="fixed top-5 right-5 bg-blue-500 px-4 py-2 rounded shadow-lg text-sm">
          {toast}
        </div>
      )}

      {/* ================= HEADER ================= */}
      <div className="flex justify-between items-center px-10 py-6 border-b border-white/10">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-sm opacity-60">
            Welcome, {user.name}
          </p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="px-3 py-2 bg-white/10 rounded-lg"
          >
            {darkMode ? "🌙" : "☀️"}
          </button>

          <button
            onClick={logout}
            className="px-4 py-2 bg-red-500 rounded-lg"
          >
            Logout
          </button>
        </div>
      </div>

      <div className="p-10 space-y-10">

        {/* ================= STATS ================= */}
        {user.role === "admin" && (
          <div className="grid md:grid-cols-3 gap-6">
            <StatCard title="Users" value={stats.users || 0} />
            <StatCard title="Pages" value={stats.pages || 0} />
            <StatCard title="Status" value="Live" />
          </div>
        )}

        {/* ================= QUICK ACTIONS ================= */}
        {(user.role === "admin" || user.role === "editor") && (
          <div className="grid md:grid-cols-3 gap-6">
            <QuickCard href="/pages/new" title="Create Page" />
            <QuickCard href="/pages" title="Manage Pages" />
            <QuickCard href="/media" title="Media" />
          </div>
        )}

        {/* ================= RECENT PAGES ================= */}
        <div className="bg-white/5 p-6 rounded-xl">
          <h2 className="mb-4 font-semibold">Recent Pages</h2>

          {dataLoading ? (
            <SkeletonList />
          ) : pages.length === 0 ? (
            <EmptyState text="No pages found" />
          ) : (
            pages.map((p) => (
              <div
                key={p.id}
                className="flex justify-between py-2 border-b border-white/5"
              >
                <div>
                  <p>{p.title}</p>
                  <span className="text-xs opacity-50">
                    /{p.slug}
                  </span>
                </div>

                <div className="flex gap-4 text-sm">
                  <a href={`/${p.slug}`} target="_blank">
                    View
                  </a>

                  {(user.role === "admin" ||
                    user.role === "editor") && (
                    <Link href={`/pages/${p.id}`}>
                      Edit
                    </Link>
                  )}
                </div>
              </div>
            ))
          )}
        </div>

        {/* ================= USERS ================= */}
        {user.role === "admin" && (
          <div className="bg-white/5 p-6 rounded-xl">
            <h2 className="mb-4 font-semibold">Users</h2>

            {users.length === 0 ? (
              <EmptyState text="No users found" />
            ) : (
              <table className="w-full text-sm">
                <thead className="opacity-60">
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                  </tr>
                </thead>

                <tbody>
                  {users.map((u) => (
                    <tr key={u.id}>
                      <td>{u.name}</td>
                      <td>{u.email}</td>
                      <td>
                        <select
                          value={u.role}
                          onChange={(e) =>
                            handleRoleChange(
                              u.id,
                              e.target.value
                            )
                          }
                          className="bg-black/40 px-2 py-1 rounded"
                        >
                          <option value="admin">Admin</option>
                          <option value="editor">Editor</option>
                          <option value="reader">Reader</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

/* ================= COMPONENTS ================= */

function StatCard({ title, value }: any) {
  return (
    <div className="p-6 bg-white/5 rounded-xl">
      <p className="text-sm opacity-60">{title}</p>
      <h2 className="text-3xl mt-1">{value}</h2>
    </div>
  );
}

function QuickCard({ href, title }: any) {
  return (
    <Link
      href={href}
      className="p-6 bg-white/5 hover:bg-white/10 transition rounded-xl"
    >
      {title}
    </Link>
  );
}

function SkeletonList() {
  return (
    <div className="space-y-3">
      {[...Array(4)].map((_, i) => (
        <div
          key={i}
          className="h-6 bg-white/10 rounded animate-pulse"
        ></div>
      ))}
    </div>
  );
}

function EmptyState({ text }: any) {
  return (
    <div className="text-center text-zinc-400 py-10">
      {text}
    </div>
  );
}