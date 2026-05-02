// // // // // // // // // // // // import Image from "next/image";

// // // // // // // // // // // // export default function Home() {
// // // // // // // // // // // //   return (
// // // // // // // // // // // //     <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
// // // // // // // // // // // //       <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
// // // // // // // // // // // //         <Image
// // // // // // // // // // // //           className="dark:invert"
// // // // // // // // // // // //           src="/next.svg"
// // // // // // // // // // // //           alt="Next.js logo"
// // // // // // // // // // // //           width={100}
// // // // // // // // // // // //           height={20}
// // // // // // // // // // // //           priority
// // // // // // // // // // // //         />
// // // // // // // // // // // //         <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
// // // // // // // // // // // //           <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
// // // // // // // // // // // //             To get started, edit the page.tsx file.
// // // // // // // // // // // //           </h1>
// // // // // // // // // // // //           <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
// // // // // // // // // // // //             Looking for a starting point or more instructions? Head over to{" "}
// // // // // // // // // // // //             <a
// // // // // // // // // // // //               href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
// // // // // // // // // // // //               className="font-medium text-zinc-950 dark:text-zinc-50"
// // // // // // // // // // // //             >
// // // // // // // // // // // //               Templates
// // // // // // // // // // // //             </a>{" "}
// // // // // // // // // // // //             or the{" "}
// // // // // // // // // // // //             <a
// // // // // // // // // // // //               href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
// // // // // // // // // // // //               className="font-medium text-zinc-950 dark:text-zinc-50"
// // // // // // // // // // // //             >
// // // // // // // // // // // //               Learning
// // // // // // // // // // // //             </a>{" "}
// // // // // // // // // // // //             center.
// // // // // // // // // // // //           </p>
// // // // // // // // // // // //         </div>
// // // // // // // // // // // //         <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
// // // // // // // // // // // //           <a
// // // // // // // // // // // //             className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
// // // // // // // // // // // //             href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
// // // // // // // // // // // //             target="_blank"
// // // // // // // // // // // //             rel="noopener noreferrer"
// // // // // // // // // // // //           >
// // // // // // // // // // // //             <Image
// // // // // // // // // // // //               className="dark:invert"
// // // // // // // // // // // //               src="/vercel.svg"
// // // // // // // // // // // //               alt="Vercel logomark"
// // // // // // // // // // // //               width={16}
// // // // // // // // // // // //               height={16}
// // // // // // // // // // // //             />
// // // // // // // // // // // //             Deploy Now
// // // // // // // // // // // //           </a>
// // // // // // // // // // // //           <a
// // // // // // // // // // // //             className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
// // // // // // // // // // // //             href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
// // // // // // // // // // // //             target="_blank"
// // // // // // // // // // // //             rel="noopener noreferrer"
// // // // // // // // // // // //           >
// // // // // // // // // // // //             Documentation
// // // // // // // // // // // //           </a>
// // // // // // // // // // // //         </div>
// // // // // // // // // // // //       </main>
// // // // // // // // // // // //     </div>
// // // // // // // // // // // //   );
// // // // // // // // // // // // }



// // // // // // // // // // // "use client";

// // // // // // // // // // // import Link from "next/link";
// // // // // // // // // // // import { useEffect, useState } from "react";

// // // // // // // // // // // export default function Home() {
// // // // // // // // // // //   const [mounted, setMounted] = useState(false);

// // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // //     setMounted(true);
// // // // // // // // // // //   }, []);

// // // // // // // // // // //   return (
// // // // // // // // // // //     <div className="min-h-screen bg-gradient-to-br from-black via-zinc-900 to-black text-white overflow-hidden">
      
// // // // // // // // // // //       {/* 🔥 BACKGROUND GLOW */}
// // // // // // // // // // //       <div className="absolute w-[500px] h-[500px] bg-purple-600/30 blur-[120px] top-[-100px] left-[-100px] rounded-full"></div>
// // // // // // // // // // //       <div className="absolute w-[500px] h-[500px] bg-blue-600/30 blur-[120px] bottom-[-100px] right-[-100px] rounded-full"></div>

// // // // // // // // // // //       {/* NAVBAR */}
// // // // // // // // // // //       <div className="flex justify-between items-center p-6 relative z-10">
// // // // // // // // // // //         <h1 className="text-xl font-bold tracking-wide">⚡ CMS Pro</h1>

// // // // // // // // // // //         <div className="space-x-4">
// // // // // // // // // // //           <Link href="/login" className="hover:text-blue-400">
// // // // // // // // // // //             Login
// // // // // // // // // // //           </Link>
// // // // // // // // // // //           <Link
// // // // // // // // // // //             href="/dashboard"
// // // // // // // // // // //             className="bg-blue-500 px-4 py-2 rounded-lg hover:bg-blue-600"
// // // // // // // // // // //           >
// // // // // // // // // // //             Dashboard
// // // // // // // // // // //           </Link>
// // // // // // // // // // //         </div>
// // // // // // // // // // //       </div>

// // // // // // // // // // //       {/* HERO */}
// // // // // // // // // // //       <div className="flex flex-col items-center justify-center text-center mt-20 px-6 relative z-10">
// // // // // // // // // // //         <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
// // // // // // // // // // //           Build & Manage Content <br />
// // // // // // // // // // //           <span className="text-blue-500">Like a Pro CMS</span>
// // // // // // // // // // //         </h1>

// // // // // // // // // // //         <p className="text-zinc-400 max-w-xl mb-8">
// // // // // // // // // // //           Powerful Node.js based CMS with role-based access, dynamic pages,
// // // // // // // // // // //           and full control over your content.
// // // // // // // // // // //         </p>

// // // // // // // // // // //         <div className="flex gap-4">
// // // // // // // // // // //           <Link
// // // // // // // // // // //             href="/login"
// // // // // // // // // // //             className="bg-blue-500 px-6 py-3 rounded-xl hover:bg-blue-600 transition"
// // // // // // // // // // //           >
// // // // // // // // // // //             Get Started
// // // // // // // // // // //           </Link>

// // // // // // // // // // //           <Link
// // // // // // // // // // //             href="/dashboard"
// // // // // // // // // // //             className="border border-white/20 px-6 py-3 rounded-xl hover:bg-white/10 transition"
// // // // // // // // // // //           >
// // // // // // // // // // //             View Dashboard
// // // // // // // // // // //           </Link>
// // // // // // // // // // //         </div>
// // // // // // // // // // //       </div>

// // // // // // // // // // //       {/* 💎 3D STYLE CARDS */}
// // // // // // // // // // //       <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-24 px-10 relative z-10">
        
// // // // // // // // // // //         {/* CARD 1 */}
// // // // // // // // // // //         <div className="bg-white/5 backdrop-blur-xl p-6 rounded-2xl shadow-2xl transform hover:scale-105 hover:-translate-y-2 transition">
// // // // // // // // // // //           <h2 className="text-xl font-semibold mb-2">🔐 Secure Auth</h2>
// // // // // // // // // // //           <p className="text-zinc-400">
// // // // // // // // // // //             JWT-based login system with role-based access control.
// // // // // // // // // // //           </p>
// // // // // // // // // // //         </div>

// // // // // // // // // // //         {/* CARD 2 */}
// // // // // // // // // // //         <div className="bg-white/5 backdrop-blur-xl p-6 rounded-2xl shadow-2xl transform hover:scale-105 hover:-translate-y-2 transition">
// // // // // // // // // // //           <h2 className="text-xl font-semibold mb-2">📝 Page Builder</h2>
// // // // // // // // // // //           <p className="text-zinc-400">
// // // // // // // // // // //             Create and manage dynamic pages with ease.
// // // // // // // // // // //           </p>
// // // // // // // // // // //         </div>

// // // // // // // // // // //         {/* CARD 3 */}
// // // // // // // // // // //         <div className="bg-white/5 backdrop-blur-xl p-6 rounded-2xl shadow-2xl transform hover:scale-105 hover:-translate-y-2 transition">
// // // // // // // // // // //           <h2 className="text-xl font-semibold mb-2">⚡ Fast Backend</h2>
// // // // // // // // // // //           <p className="text-zinc-400">
// // // // // // // // // // //             Built with Node.js, Express & SQLite for performance.
// // // // // // // // // // //           </p>
// // // // // // // // // // //         </div>
// // // // // // // // // // //       </div>

// // // // // // // // // // //       {/* 🚀 FOOTER */}
// // // // // // // // // // //       <div className="text-center text-zinc-500 mt-20 pb-10 relative z-10">
// // // // // // // // // // //         © 2026 CMS Pro — Built for production
// // // // // // // // // // //       </div>
// // // // // // // // // // //     </div>
// // // // // // // // // // //   );
// // // // // // // // // // // }



// // // // // // // // // // "use client";

// // // // // // // // // // import Link from "next/link";
// // // // // // // // // // import { useEffect, useState } from "react";

// // // // // // // // // // export default function Home() {
// // // // // // // // // //   const [user, setUser] = useState<any>(null);

// // // // // // // // // //   useEffect(() => {
// // // // // // // // // //     const u = localStorage.getItem("user");
// // // // // // // // // //     if (u) setUser(JSON.parse(u));
// // // // // // // // // //   }, []);

// // // // // // // // // //   return (
// // // // // // // // // //     <div className="min-h-screen bg-[#02040A] text-white overflow-hidden">

// // // // // // // // // //       {/* 🌌 BACKGROUND */}
// // // // // // // // // //       <div className="absolute w-[600px] h-[600px] bg-purple-600/20 blur-[140px] top-[-150px] left-[-150px] rounded-full"></div>
// // // // // // // // // //       <div className="absolute w-[600px] h-[600px] bg-blue-600/20 blur-[140px] bottom-[-150px] right-[-150px] rounded-full"></div>

// // // // // // // // // //       {/* NAVBAR */}
// // // // // // // // // //       <header className="flex justify-between items-center px-8 py-6 relative z-10">
// // // // // // // // // //         <h1 className="text-xl font-bold tracking-wide">
// // // // // // // // // //           ⚡ CMS Pro
// // // // // // // // // //         </h1>

// // // // // // // // // //         <nav className="flex items-center gap-6 text-sm">
// // // // // // // // // //           <Link href="/" className="hover:text-blue-400">Home</Link>
// // // // // // // // // //           <Link href="/pages" className="hover:text-blue-400">Pages</Link>

// // // // // // // // // //           {!user ? (
// // // // // // // // // //             <>
// // // // // // // // // //               <Link href="/login" className="hover:text-blue-400">
// // // // // // // // // //                 Login
// // // // // // // // // //               </Link>
// // // // // // // // // //               <Link
// // // // // // // // // //                 href="/login"
// // // // // // // // // //                 className="bg-blue-500 px-4 py-2 rounded-lg hover:bg-blue-600 transition"
// // // // // // // // // //               >
// // // // // // // // // //                 Get Started
// // // // // // // // // //               </Link>
// // // // // // // // // //             </>
// // // // // // // // // //           ) : (
// // // // // // // // // //             <>
// // // // // // // // // //               <Link
// // // // // // // // // //                 href="/dashboard"
// // // // // // // // // //                 className="bg-blue-500 px-4 py-2 rounded-lg hover:bg-blue-600"
// // // // // // // // // //               >
// // // // // // // // // //                 Dashboard
// // // // // // // // // //               </Link>
// // // // // // // // // //               <button
// // // // // // // // // //                 onClick={() => {
// // // // // // // // // //                   localStorage.clear();
// // // // // // // // // //                   location.reload();
// // // // // // // // // //                 }}
// // // // // // // // // //                 className="text-red-400"
// // // // // // // // // //               >
// // // // // // // // // //                 Logout
// // // // // // // // // //               </button>
// // // // // // // // // //             </>
// // // // // // // // // //           )}
// // // // // // // // // //         </nav>
// // // // // // // // // //       </header>

// // // // // // // // // //       {/* HERO */}
// // // // // // // // // //       <section className="text-center mt-20 px-6 relative z-10">
// // // // // // // // // //         <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
// // // // // // // // // //           Modern CMS Platform <br />
// // // // // // // // // //           <span className="text-blue-500">Built for Scale</span>
// // // // // // // // // //         </h1>

// // // // // // // // // //         <p className="text-zinc-400 max-w-xl mx-auto mb-10">
// // // // // // // // // //           Manage users, pages, and content with a powerful Node.js CMS.
// // // // // // // // // //           Designed for developers and businesses.
// // // // // // // // // //         </p>

// // // // // // // // // //         <div className="flex justify-center gap-4">
// // // // // // // // // //           <Link
// // // // // // // // // //             href="/dashboard"
// // // // // // // // // //             className="bg-blue-500 px-6 py-3 rounded-xl hover:bg-blue-600 transition"
// // // // // // // // // //           >
// // // // // // // // // //             Go to Dashboard
// // // // // // // // // //           </Link>

// // // // // // // // // //           <Link
// // // // // // // // // //             href="/pages"
// // // // // // // // // //             className="border border-white/20 px-6 py-3 rounded-xl hover:bg-white/10 transition"
// // // // // // // // // //           >
// // // // // // // // // //             Explore Pages
// // // // // // // // // //           </Link>
// // // // // // // // // //         </div>
// // // // // // // // // //       </section>

// // // // // // // // // //       {/* FEATURES */}
// // // // // // // // // //       <section className="grid md:grid-cols-3 gap-8 mt-28 px-10 relative z-10">

// // // // // // // // // //         {[
// // // // // // // // // //           {
// // // // // // // // // //             title: "Secure Authentication",
// // // // // // // // // //             desc: "JWT-based login with protected routes and role system",
// // // // // // // // // //           },
// // // // // // // // // //           {
// // // // // // // // // //             title: "Dynamic Page Builder",
// // // // // // // // // //             desc: "Create, edit, and publish pages instantly",
// // // // // // // // // //           },
// // // // // // // // // //           {
// // // // // // // // // //             title: "High Performance",
// // // // // // // // // //             desc: "Node.js + SQLite backend optimized for speed",
// // // // // // // // // //           },
// // // // // // // // // //         ].map((item, i) => (
// // // // // // // // // //           <div
// // // // // // // // // //             key={i}
// // // // // // // // // //             className="bg-white/5 backdrop-blur-xl p-6 rounded-2xl shadow-xl hover:scale-105 hover:-translate-y-2 transition duration-300"
// // // // // // // // // //           >
// // // // // // // // // //             <h2 className="text-xl font-semibold mb-2">
// // // // // // // // // //               {item.title}
// // // // // // // // // //             </h2>
// // // // // // // // // //             <p className="text-zinc-400">{item.desc}</p>
// // // // // // // // // //           </div>
// // // // // // // // // //         ))}
// // // // // // // // // //       </section>

// // // // // // // // // //       {/* CMS PREVIEW */}
// // // // // // // // // //       <section className="mt-28 px-10 text-center relative z-10">
// // // // // // // // // //         <h2 className="text-3xl font-bold mb-6">
// // // // // // // // // //           Built for Real CMS Workflows
// // // // // // // // // //         </h2>

// // // // // // // // // //         <p className="text-zinc-400 max-w-2xl mx-auto mb-10">
// // // // // // // // // //           Admin dashboard, role management, dynamic routing, and content system —
// // // // // // // // // //           everything you need to launch a full CMS product.
// // // // // // // // // //         </p>

// // // // // // // // // //         <div className="flex justify-center gap-6">
// // // // // // // // // //           <Link
// // // // // // // // // //             href="/dashboard"
// // // // // // // // // //             className="bg-green-500 px-6 py-3 rounded-xl"
// // // // // // // // // //           >
// // // // // // // // // //             Open Admin Panel
// // // // // // // // // //           </Link>

// // // // // // // // // //           <Link
// // // // // // // // // //             href="/pages/new"
// // // // // // // // // //             className="bg-purple-500 px-6 py-3 rounded-xl"
// // // // // // // // // //           >
// // // // // // // // // //             Create Page
// // // // // // // // // //           </Link>
// // // // // // // // // //         </div>
// // // // // // // // // //       </section>

// // // // // // // // // //       {/* FOOTER */}
// // // // // // // // // //       <footer className="text-center text-zinc-500 mt-32 pb-10 relative z-10">
// // // // // // // // // //         © 2026 CMS Pro — Production Ready CMS System
// // // // // // // // // //       </footer>
// // // // // // // // // //     </div>
// // // // // // // // // //   );
// // // // // // // // // // }

// // // // // // // // // "use client";

// // // // // // // // // import Link from "next/link";
// // // // // // // // // import { useEffect, useState } from "react";

// // // // // // // // // export default function Home() {
// // // // // // // // //   const [user, setUser] = useState<any>(null);

// // // // // // // // //   useEffect(() => {
// // // // // // // // //     const u = localStorage.getItem("user");
// // // // // // // // //     if (u) setUser(JSON.parse(u));
// // // // // // // // //   }, []);

// // // // // // // // //   return (
// // // // // // // // //     <div className="min-h-screen bg-[#02040A] text-white overflow-hidden">

// // // // // // // // //       {/* 🌌 BACKGROUND */}
// // // // // // // // //       <div className="absolute w-[600px] h-[600px] bg-purple-600/20 blur-[140px] top-[-150px] left-[-150px] rounded-full"></div>
// // // // // // // // //       <div className="absolute w-[600px] h-[600px] bg-blue-600/20 blur-[140px] bottom-[-150px] right-[-150px] rounded-full"></div>

// // // // // // // // //       {/* ================= NAVBAR ================= */}
// // // // // // // // //       <header className="flex justify-between items-center px-10 py-6 relative z-10">
// // // // // // // // //         <h1 className="text-2xl font-bold tracking-wide">
// // // // // // // // //           ⚡ CMS Pro
// // // // // // // // //         </h1>

// // // // // // // // //         <nav className="flex items-center gap-6 text-sm">
// // // // // // // // //           <Link href="/" className="hover:text-blue-400">Home</Link>
// // // // // // // // //           <Link href="/pages" className="hover:text-blue-400">Pages</Link>
// // // // // // // // //           <Link href="/media" className="hover:text-blue-400">Media</Link>

// // // // // // // // //           {!user ? (
// // // // // // // // //             <>
// // // // // // // // //               <Link href="/login" className="hover:text-blue-400">
// // // // // // // // //                 Login
// // // // // // // // //               </Link>
// // // // // // // // //               <Link
// // // // // // // // //                 href="/login"
// // // // // // // // //                 className="bg-blue-500 px-4 py-2 rounded-lg hover:bg-blue-600 transition"
// // // // // // // // //               >
// // // // // // // // //                 Get Started
// // // // // // // // //               </Link>
// // // // // // // // //             </>
// // // // // // // // //           ) : (
// // // // // // // // //             <>
// // // // // // // // //               <Link
// // // // // // // // //                 href="/dashboard"
// // // // // // // // //                 className="bg-blue-500 px-4 py-2 rounded-lg hover:bg-blue-600"
// // // // // // // // //               >
// // // // // // // // //                 Dashboard
// // // // // // // // //               </Link>
// // // // // // // // //               <button
// // // // // // // // //                 onClick={() => {
// // // // // // // // //                   localStorage.clear();
// // // // // // // // //                   location.reload();
// // // // // // // // //                 }}
// // // // // // // // //                 className="text-red-400 hover:text-red-500"
// // // // // // // // //               >
// // // // // // // // //                 Logout
// // // // // // // // //               </button>
// // // // // // // // //             </>
// // // // // // // // //           )}
// // // // // // // // //         </nav>
// // // // // // // // //       </header>

// // // // // // // // //       {/* ================= HERO ================= */}
// // // // // // // // //       <section className="text-center mt-28 px-6 relative z-10">
// // // // // // // // //         <h1 className="text-6xl font-bold leading-tight mb-6">
// // // // // // // // //           Build Your Own <br />
// // // // // // // // //           <span className="text-blue-500">Headless CMS</span>
// // // // // // // // //         </h1>

// // // // // // // // //         <p className="text-zinc-400 max-w-2xl mx-auto mb-10 text-lg">
// // // // // // // // //           A powerful, self-hosted CMS platform built with Node.js.
// // // // // // // // //           Create pages, manage media, and scale your content — without relying on third-party services.
// // // // // // // // //         </p>

// // // // // // // // //         <div className="flex justify-center gap-4 flex-wrap">
// // // // // // // // //           <Link
// // // // // // // // //             href="/dashboard"
// // // // // // // // //             className="bg-blue-500 px-8 py-4 rounded-xl hover:bg-blue-600 transition"
// // // // // // // // //           >
// // // // // // // // //             🚀 Open Dashboard
// // // // // // // // //           </Link>

// // // // // // // // //           <Link
// // // // // // // // //             href="/pages"
// // // // // // // // //             className="border border-white/20 px-8 py-4 rounded-xl hover:bg-white/10 transition"
// // // // // // // // //           >
// // // // // // // // //             📄 View Pages
// // // // // // // // //           </Link>
// // // // // // // // //         </div>
// // // // // // // // //       </section>

// // // // // // // // //       {/* ================= TRUST ================= */}
// // // // // // // // //       <section className="mt-16 text-center text-zinc-500 text-sm">
// // // // // // // // //         Built for developers • Self-hosted • Production ready
// // // // // // // // //       </section>

// // // // // // // // //       {/* ================= FEATURES ================= */}
// // // // // // // // //       <section className="grid md:grid-cols-3 gap-8 mt-24 px-10 relative z-10">
// // // // // // // // //         {[
// // // // // // // // //           {
// // // // // // // // //             title: "🔐 Authentication System",
// // // // // // // // //             desc: "Secure JWT login with protected routes",
// // // // // // // // //           },
// // // // // // // // //           {
// // // // // // // // //             title: "📝 Page Management",
// // // // // // // // //             desc: "Create, edit, publish dynamic pages instantly",
// // // // // // // // //           },
// // // // // // // // //           {
// // // // // // // // //             title: "🖼 Media Manager",
// // // // // // // // //             desc: "Upload, manage, and reuse images easily",
// // // // // // // // //           },
// // // // // // // // //         ].map((item, i) => (
// // // // // // // // //           <div
// // // // // // // // //             key={i}
// // // // // // // // //             className="bg-white/5 backdrop-blur-xl p-6 rounded-2xl hover:scale-105 transition"
// // // // // // // // //           >
// // // // // // // // //             <h2 className="text-xl font-semibold mb-2">{item.title}</h2>
// // // // // // // // //             <p className="text-zinc-400">{item.desc}</p>
// // // // // // // // //           </div>
// // // // // // // // //         ))}
// // // // // // // // //       </section>

// // // // // // // // //       {/* ================= HOW IT WORKS ================= */}
// // // // // // // // //       <section className="mt-28 px-10 text-center relative z-10">
// // // // // // // // //         <h2 className="text-3xl font-bold mb-10">How It Works</h2>

// // // // // // // // //         <div className="grid md:grid-cols-3 gap-6">
// // // // // // // // //           {[
// // // // // // // // //             "Login to Admin Panel",
// // // // // // // // //             "Create & Manage Content",
// // // // // // // // //             "Publish & Share Pages",
// // // // // // // // //           ].map((step, i) => (
// // // // // // // // //             <div key={i} className="bg-white/5 p-6 rounded-xl">
// // // // // // // // //               {step}
// // // // // // // // //             </div>
// // // // // // // // //           ))}
// // // // // // // // //         </div>
// // // // // // // // //       </section>

// // // // // // // // //       {/* ================= LIVE PREVIEW ================= */}
// // // // // // // // //       <section className="mt-28 px-10 text-center relative z-10">
// // // // // // // // //         <h2 className="text-3xl font-bold mb-6">Live CMS Preview</h2>

// // // // // // // // //         <div className="bg-black border border-white/10 rounded-xl p-6 max-w-4xl mx-auto">
// // // // // // // // //           <h3 className="text-xl mb-2">Sample Page</h3>

// // // // // // // // //           <div className="mt-4 p-4 bg-white/5 rounded text-left">
// // // // // // // // //             <h4 className="text-lg font-semibold">Welcome to CMS Pro</h4>
// // // // // // // // //             <p className="text-zinc-400 mt-2">
// // // // // // // // //               This is how your dynamic content will appear.
// // // // // // // // //             </p>
// // // // // // // // //           </div>
// // // // // // // // //         </div>
// // // // // // // // //       </section>

// // // // // // // // //       {/* ================= CTA ================= */}
// // // // // // // // //       <section className="mt-28 text-center relative z-10">
// // // // // // // // //         <h2 className="text-3xl font-bold mb-6">
// // // // // // // // //           Start Building Your CMS Today
// // // // // // // // //         </h2>

// // // // // // // // //         <Link
// // // // // // // // //           href="/dashboard"
// // // // // // // // //           className="bg-green-500 px-10 py-4 rounded-xl text-lg hover:bg-green-600 transition"
// // // // // // // // //         >
// // // // // // // // //           Launch Dashboard 🚀
// // // // // // // // //         </Link>
// // // // // // // // //       </section>

// // // // // // // // //       {/* ================= FOOTER ================= */}
// // // // // // // // //       <footer className="text-center text-zinc-500 mt-32 pb-10 relative z-10">
// // // // // // // // //         © 2026 CMS Pro — Self Hosted CMS Platform
// // // // // // // // //       </footer>
// // // // // // // // //     </div>
// // // // // // // // //   );
// // // // // // // // // }


// // // // // // // // // // "use client";

// // // // // // // // // // import Link from "next/link";
// // // // // // // // // // import { useEffect, useState } from "react";

// // // // // // // // // // export default function Home() {
// // // // // // // // // //   const [user, setUser] = useState<any>(null);

// // // // // // // // // //   useEffect(() => {
// // // // // // // // // //     const u = localStorage.getItem("user");
// // // // // // // // // //     if (u) setUser(JSON.parse(u));
// // // // // // // // // //   }, []);

// // // // // // // // // //   return (
// // // // // // // // // //     <div className="min-h-screen bg-[#02040A] text-white overflow-hidden">

// // // // // // // // // //       {/* 🌌 BACKGROUND */}
// // // // // // // // // //       <div className="absolute w-[600px] h-[600px] bg-purple-600/20 blur-[140px] top-[-150px] left-[-150px] rounded-full"></div>
// // // // // // // // // //       <div className="absolute w-[600px] h-[600px] bg-blue-600/20 blur-[140px] bottom-[-150px] right-[-150px] rounded-full"></div>

// // // // // // // // // //       {/* ================= NAVBAR ================= */}
// // // // // // // // // //       <header className="flex justify-between items-center px-8 py-6 relative z-10">
// // // // // // // // // //         <h1 className="text-xl font-bold tracking-wide">
// // // // // // // // // //           ⚡ CMS Pro
// // // // // // // // // //         </h1>

// // // // // // // // // //         <nav className="flex items-center gap-6 text-sm">
// // // // // // // // // //           <Link href="/" className="hover:text-blue-400">Home</Link>
// // // // // // // // // //           <Link href="/pages" className="hover:text-blue-400">Pages</Link>

// // // // // // // // // //           {!user ? (
// // // // // // // // // //             <>
// // // // // // // // // //               <Link href="/login" className="hover:text-blue-400">
// // // // // // // // // //                 Login
// // // // // // // // // //               </Link>
// // // // // // // // // //               <Link
// // // // // // // // // //                 href="/login"
// // // // // // // // // //                 className="bg-blue-500 px-4 py-2 rounded-lg hover:bg-blue-600 transition"
// // // // // // // // // //               >
// // // // // // // // // //                 Get Started
// // // // // // // // // //               </Link>
// // // // // // // // // //             </>
// // // // // // // // // //           ) : (
// // // // // // // // // //             <>
// // // // // // // // // //               <Link
// // // // // // // // // //                 href="/dashboard"
// // // // // // // // // //                 className="bg-blue-500 px-4 py-2 rounded-lg hover:bg-blue-600"
// // // // // // // // // //               >
// // // // // // // // // //                 Dashboard
// // // // // // // // // //               </Link>
// // // // // // // // // //               <button
// // // // // // // // // //                 onClick={() => {
// // // // // // // // // //                   localStorage.clear();
// // // // // // // // // //                   location.reload();
// // // // // // // // // //                 }}
// // // // // // // // // //                 className="text-red-400 hover:text-red-500"
// // // // // // // // // //               >
// // // // // // // // // //                 Logout
// // // // // // // // // //               </button>
// // // // // // // // // //             </>
// // // // // // // // // //           )}
// // // // // // // // // //         </nav>
// // // // // // // // // //       </header>

// // // // // // // // // //       {/* ================= HERO ================= */}
// // // // // // // // // //       <section className="text-center mt-24 px-6 relative z-10">
// // // // // // // // // //         <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
// // // // // // // // // //           Build Powerful CMS <br />
// // // // // // // // // //           <span className="text-blue-500">Without Complexity</span>
// // // // // // // // // //         </h1>

// // // // // // // // // //         <p className="text-zinc-400 max-w-xl mx-auto mb-10">
// // // // // // // // // //           A modern, developer-friendly CMS built with Node.js. 
// // // // // // // // // //           Create, manage, and scale content effortlessly.
// // // // // // // // // //         </p>

// // // // // // // // // //         <div className="flex justify-center gap-4 flex-wrap">
// // // // // // // // // //           <Link
// // // // // // // // // //             href="/dashboard"
// // // // // // // // // //             className="bg-blue-500 px-6 py-3 rounded-xl hover:bg-blue-600 transition"
// // // // // // // // // //           >
// // // // // // // // // //             Start Building
// // // // // // // // // //           </Link>

// // // // // // // // // //           <Link
// // // // // // // // // //             href="/pages"
// // // // // // // // // //             className="border border-white/20 px-6 py-3 rounded-xl hover:bg-white/10 transition"
// // // // // // // // // //           >
// // // // // // // // // //             View Demo Pages
// // // // // // // // // //           </Link>
// // // // // // // // // //         </div>
// // // // // // // // // //       </section>

// // // // // // // // // //       {/* ================= TRUST BAR ================= */}
// // // // // // // // // //       <section className="mt-16 text-center text-zinc-500 text-sm">
// // // // // // // // // //         Trusted by developers building modern web platforms
// // // // // // // // // //       </section>

// // // // // // // // // //       {/* ================= FEATURES ================= */}
// // // // // // // // // //       <section className="grid md:grid-cols-3 gap-8 mt-24 px-10 relative z-10">

// // // // // // // // // //         {[
// // // // // // // // // //           {
// // // // // // // // // //             title: "🔐 Secure Authentication",
// // // // // // // // // //             desc: "JWT-based auth with protected routes and roles",
// // // // // // // // // //           },
// // // // // // // // // //           {
// // // // // // // // // //             title: "📝 Dynamic Page Builder",
// // // // // // // // // //             desc: "Create, edit, publish pages with live preview",
// // // // // // // // // //           },
// // // // // // // // // //           {
// // // // // // // // // //             title: "⚡ High Performance",
// // // // // // // // // //             desc: "Optimized Node.js backend with fast responses",
// // // // // // // // // //           },
// // // // // // // // // //         ].map((item, i) => (
// // // // // // // // // //           <div
// // // // // // // // // //             key={i}
// // // // // // // // // //             className="bg-white/5 backdrop-blur-xl p-6 rounded-2xl shadow-xl hover:scale-105 hover:-translate-y-2 transition duration-300"
// // // // // // // // // //           >
// // // // // // // // // //             <h2 className="text-xl font-semibold mb-2">
// // // // // // // // // //               {item.title}
// // // // // // // // // //             </h2>
// // // // // // // // // //             <p className="text-zinc-400">{item.desc}</p>
// // // // // // // // // //           </div>
// // // // // // // // // //         ))}
// // // // // // // // // //       </section>

// // // // // // // // // //       {/* ================= HOW IT WORKS ================= */}
// // // // // // // // // //       <section className="mt-28 px-10 text-center relative z-10">
// // // // // // // // // //         <h2 className="text-3xl font-bold mb-6">
// // // // // // // // // //           How It Works
// // // // // // // // // //         </h2>

// // // // // // // // // //         <div className="grid md:grid-cols-3 gap-6 mt-10">
// // // // // // // // // //           {[
// // // // // // // // // //             "1. Login to Dashboard",
// // // // // // // // // //             "2. Create & Manage Pages",
// // // // // // // // // //             "3. Publish & Share Content",
// // // // // // // // // //           ].map((step, i) => (
// // // // // // // // // //             <div key={i} className="bg-white/5 p-6 rounded-xl">
// // // // // // // // // //               {step}
// // // // // // // // // //             </div>
// // // // // // // // // //           ))}
// // // // // // // // // //         </div>
// // // // // // // // // //       </section>

// // // // // // // // // //       {/* ================= PREVIEW ================= */}
// // // // // // // // // //       <section className="mt-28 px-10 text-center relative z-10">
// // // // // // // // // //         <h2 className="text-3xl font-bold mb-6">
// // // // // // // // // //           Live CMS Experience
// // // // // // // // // //         </h2>

// // // // // // // // // //         <div className="bg-black border border-white/10 rounded-xl p-6 max-w-4xl mx-auto">
// // // // // // // // // //           <h3 className="text-xl mb-2">Sample Page Preview</h3>
// // // // // // // // // //           <p className="text-zinc-400">
// // // // // // // // // //             This is how your content will appear when published.
// // // // // // // // // //           </p>

// // // // // // // // // //           <div className="mt-6 p-4 bg-white/5 rounded text-left">
// // // // // // // // // //             <h4 className="text-lg font-semibold">Welcome to CMS Pro</h4>
// // // // // // // // // //             <p className="text-zinc-400 mt-2">
// // // // // // // // // //               You can build and manage dynamic pages easily.
// // // // // // // // // //             </p>
// // // // // // // // // //           </div>
// // // // // // // // // //         </div>
// // // // // // // // // //       </section>

// // // // // // // // // //       {/* ================= CTA ================= */}
// // // // // // // // // //       <section className="mt-28 text-center relative z-10">
// // // // // // // // // //         <h2 className="text-3xl font-bold mb-6">
// // // // // // // // // //           Ready to Build Your CMS?
// // // // // // // // // //         </h2>

// // // // // // // // // //         <Link
// // // // // // // // // //           href="/dashboard"
// // // // // // // // // //           className="bg-green-500 px-8 py-4 rounded-xl text-lg hover:bg-green-600 transition"
// // // // // // // // // //         >
// // // // // // // // // //           Launch Dashboard 🚀
// // // // // // // // // //         </Link>
// // // // // // // // // //       </section>

// // // // // // // // // //       {/* ================= FOOTER ================= */}
// // // // // // // // // //       <footer className="text-center text-zinc-500 mt-32 pb-10 relative z-10">
// // // // // // // // // //         © 2026 CMS Pro — Built for Developers & Businesses
// // // // // // // // // //       </footer>
// // // // // // // // // //     </div>
// // // // // // // // // //   );
// // // // // // // // // // }


// // // // // // // // // ///sliding 
// // // // // // // // // // "use client";

// // // // // // // // // // import Link from "next/link";
// // // // // // // // // // import { useEffect, useState } from "react";

// // // // // // // // // // export default function Home() {
// // // // // // // // // //   const [user, setUser] = useState<any>(null);

// // // // // // // // // //   useEffect(() => {
// // // // // // // // // //     const u = localStorage.getItem("user");
// // // // // // // // // //     if (u) setUser(JSON.parse(u));
// // // // // // // // // //   }, []);

// // // // // // // // // //   return (
// // // // // // // // // //     <div className="min-h-screen bg-[#02040A] text-white flex">

// // // // // // // // // //       {/* ================= SIDEBAR ================= */}
// // // // // // // // // //       <aside className="w-64 hidden md:flex flex-col border-r border-white/10 bg-black/60 backdrop-blur-xl p-6">
// // // // // // // // // //         <h1 className="text-xl font-bold mb-8">⚡ CMS Pro</h1>

// // // // // // // // // //         <nav className="space-y-4 text-sm">
// // // // // // // // // //           <Link href="/" className="block hover:text-blue-400">Home</Link>
// // // // // // // // // //           <Link href="/pages" className="block hover:text-blue-400">Pages</Link>
// // // // // // // // // //           <Link href="/dashboard" className="block hover:text-blue-400">Dashboard</Link>
// // // // // // // // // //           <Link href="/media" className="block hover:text-blue-400">Media</Link>
// // // // // // // // // //         </nav>

// // // // // // // // // //         <div className="mt-auto text-xs text-zinc-500">
// // // // // // // // // //           © 2026 CMS Pro
// // // // // // // // // //         </div>
// // // // // // // // // //       </aside>

// // // // // // // // // //       {/* ================= MAIN ================= */}
// // // // // // // // // //       <div className="flex-1 overflow-hidden">

// // // // // // // // // //         {/* TOP NAV */}
// // // // // // // // // //         <header className="flex justify-between items-center px-8 py-5 border-b border-white/10 backdrop-blur-xl bg-black/40">
// // // // // // // // // //           <h1 className="text-lg font-semibold">Modern CMS Platform</h1>

// // // // // // // // // //           <div className="flex items-center gap-4">
// // // // // // // // // //             {!user ? (
// // // // // // // // // //               <>
// // // // // // // // // //                 <Link href="/login" className="text-sm hover:text-blue-400">
// // // // // // // // // //                   Login
// // // // // // // // // //                 </Link>
// // // // // // // // // //                 <Link
// // // // // // // // // //                   href="/login"
// // // // // // // // // //                   className="bg-blue-500 px-4 py-2 rounded-lg hover:bg-blue-600"
// // // // // // // // // //                 >
// // // // // // // // // //                   Get Started
// // // // // // // // // //                 </Link>
// // // // // // // // // //               </>
// // // // // // // // // //             ) : (
// // // // // // // // // //               <>
// // // // // // // // // //                 <Link
// // // // // // // // // //                   href="/dashboard"
// // // // // // // // // //                   className="bg-blue-500 px-4 py-2 rounded-lg"
// // // // // // // // // //                 >
// // // // // // // // // //                   Dashboard
// // // // // // // // // //                 </Link>
// // // // // // // // // //                 <button
// // // // // // // // // //                   onClick={() => {
// // // // // // // // // //                     localStorage.clear();
// // // // // // // // // //                     location.reload();
// // // // // // // // // //                   }}
// // // // // // // // // //                   className="text-red-400"
// // // // // // // // // //                 >
// // // // // // // // // //                   Logout
// // // // // // // // // //                 </button>
// // // // // // // // // //               </>
// // // // // // // // // //             )}
// // // // // // // // // //           </div>
// // // // // // // // // //         </header>

// // // // // // // // // //         {/* ================= HERO ================= */}
// // // // // // // // // //         <section className="relative px-10 pt-20 pb-16 text-center">

// // // // // // // // // //           {/* Glow */}
// // // // // // // // // //           <div className="absolute w-[500px] h-[500px] bg-blue-600/20 blur-[120px] top-[-150px] left-[20%] rounded-full"></div>

// // // // // // // // // //           <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
// // // // // // // // // //             Build Your Own CMS <br />
// // // // // // // // // //             <span className="text-blue-500">Sell It. Scale It.</span>
// // // // // // // // // //           </h1>

// // // // // // // // // //           <p className="text-zinc-400 max-w-2xl mx-auto mb-10">
// // // // // // // // // //             A complete self-hosted CMS platform with page builder,
// // // // // // // // // //             media manager, authentication, and admin dashboard.
// // // // // // // // // //           </p>

// // // // // // // // // //           <div className="flex justify-center gap-4 flex-wrap">
// // // // // // // // // //             <Link
// // // // // // // // // //               href="/dashboard"
// // // // // // // // // //               className="bg-blue-500 px-6 py-3 rounded-xl hover:bg-blue-600 transition"
// // // // // // // // // //             >
// // // // // // // // // //               Start Building
// // // // // // // // // //             </Link>

// // // // // // // // // //             <Link
// // // // // // // // // //               href="/pages"
// // // // // // // // // //               className="border border-white/20 px-6 py-3 rounded-xl hover:bg-white/10"
// // // // // // // // // //             >
// // // // // // // // // //               Explore Pages
// // // // // // // // // //             </Link>
// // // // // // // // // //           </div>
// // // // // // // // // //         </section>

// // // // // // // // // //         {/* ================= FEATURES ================= */}
// // // // // // // // // //         <section className="px-10 pb-20 grid md:grid-cols-3 gap-8">

// // // // // // // // // //           {[
// // // // // // // // // //             {
// // // // // // // // // //               title: "🧠 Smart CMS Engine",
// // // // // // // // // //               desc: "Dynamic page builder with SEO + slug system",
// // // // // // // // // //             },
// // // // // // // // // //             {
// // // // // // // // // //               title: "🖼 Media Manager",
// // // // // // // // // //               desc: "Upload, reuse and manage images like pro CMS",
// // // // // // // // // //             },
// // // // // // // // // //             {
// // // // // // // // // //               title: "🔐 Secure System",
// // // // // // // // // //               desc: "JWT auth + protected admin routes",
// // // // // // // // // //             },
// // // // // // // // // //           ].map((f, i) => (
// // // // // // // // // //             <div
// // // // // // // // // //               key={i}
// // // // // // // // // //               className="bg-white/5 p-6 rounded-2xl backdrop-blur-xl hover:scale-105 transition"
// // // // // // // // // //             >
// // // // // // // // // //               <h3 className="text-lg font-semibold mb-2">{f.title}</h3>
// // // // // // // // // //               <p className="text-zinc-400 text-sm">{f.desc}</p>
// // // // // // // // // //             </div>
// // // // // // // // // //           ))}
// // // // // // // // // //         </section>

// // // // // // // // // //         {/* ================= PRODUCT PREVIEW ================= */}
// // // // // // // // // //         <section className="px-10 pb-24">
// // // // // // // // // //           <div className="bg-black border border-white/10 rounded-2xl p-8">

// // // // // // // // // //             <h2 className="text-2xl font-bold mb-4">
// // // // // // // // // //               Real CMS Experience
// // // // // // // // // //             </h2>

// // // // // // // // // //             <p className="text-zinc-400 mb-6">
// // // // // // // // // //               Create pages, manage media, and publish content instantly.
// // // // // // // // // //             </p>

// // // // // // // // // //             <div className="grid md:grid-cols-2 gap-6">

// // // // // // // // // //               {/* Left */}
// // // // // // // // // //               <div className="bg-white/5 p-4 rounded-xl">
// // // // // // // // // //                 <h3 className="mb-2 font-semibold">Page Builder</h3>
// // // // // // // // // //                 <p className="text-sm text-zinc-400">
// // // // // // // // // //                   Rich editor with preview + SEO settings
// // // // // // // // // //                 </p>
// // // // // // // // // //               </div>

// // // // // // // // // //               {/* Right */}
// // // // // // // // // //               <div className="bg-white/5 p-4 rounded-xl">
// // // // // // // // // //                 <h3 className="mb-2 font-semibold">Media Library</h3>
// // // // // // // // // //                 <p className="text-sm text-zinc-400">
// // // // // // // // // //                   Upload and reuse images across pages
// // // // // // // // // //                 </p>
// // // // // // // // // //               </div>

// // // // // // // // // //             </div>
// // // // // // // // // //           </div>
// // // // // // // // // //         </section>

// // // // // // // // // //         {/* ================= CTA ================= */}
// // // // // // // // // //         <section className="text-center pb-24">
// // // // // // // // // //           <h2 className="text-3xl font-bold mb-6">
// // // // // // // // // //             Ready to Launch Your CMS?
// // // // // // // // // //           </h2>

// // // // // // // // // //           <Link
// // // // // // // // // //             href="/dashboard"
// // // // // // // // // //             className="bg-green-500 px-8 py-4 rounded-xl text-lg hover:bg-green-600"
// // // // // // // // // //           >
// // // // // // // // // //             Launch Dashboard 🚀
// // // // // // // // // //           </Link>
// // // // // // // // // //         </section>

// // // // // // // // // //       </div>
// // // // // // // // // //     </div>
// // // // // // // // // //   );
// // // // // // // // // // }



// // // // // // // // "use client";

// // // // // // // // import Link from "next/link";
// // // // // // // // import { useEffect, useState } from "react";

// // // // // // // // export default function Home() {
// // // // // // // //   const [user, setUser] = useState<any>(null);

// // // // // // // //   useEffect(() => {
// // // // // // // //     const u = localStorage.getItem("user");
// // // // // // // //     if (u) setUser(JSON.parse(u));
// // // // // // // //   }, []);

// // // // // // // //   return (
// // // // // // // //     <div className="min-h-screen bg-[#02040A] text-white overflow-hidden">

// // // // // // // //       {/* 🌌 BACKGROUND */}
// // // // // // // //       <div className="absolute w-[600px] h-[600px] bg-purple-600/20 blur-[140px] top-[-150px] left-[-150px] rounded-full"></div>
// // // // // // // //       <div className="absolute w-[600px] h-[600px] bg-blue-600/20 blur-[140px] bottom-[-150px] right-[-150px] rounded-full"></div>

// // // // // // // //       {/* ================= NAVBAR ================= */}
// // // // // // // //       <header className="flex justify-between items-center px-10 py-6 relative z-10">
// // // // // // // //         <h1 className="text-2xl font-bold tracking-wide">
// // // // // // // //           ⚡ CMS Pro
// // // // // // // //         </h1>

// // // // // // // //         <nav className="flex items-center gap-6 text-sm">
// // // // // // // //           <Link href="/" className="hover:text-blue-400">Home</Link>
// // // // // // // //           <Link href="/pages" className="hover:text-blue-400">Pages</Link>
// // // // // // // //           <Link href="/media" className="hover:text-blue-400">Media</Link>

// // // // // // // //           {!user ? (
// // // // // // // //             <>
// // // // // // // //               <Link href="/login" className="hover:text-blue-400">
// // // // // // // //                 Login
// // // // // // // //               </Link>

// // // // // // // //               <Link
// // // // // // // //                 href="/signup"
// // // // // // // //                 className="bg-green-500 px-4 py-2 rounded-lg hover:bg-green-600 transition"
// // // // // // // //               >
// // // // // // // //                 Sign Up
// // // // // // // //               </Link>
// // // // // // // //             </>
// // // // // // // //           ) : (
// // // // // // // //             <>
// // // // // // // //               <Link
// // // // // // // //                 href="/dashboard"
// // // // // // // //                 className="bg-blue-500 px-4 py-2 rounded-lg hover:bg-blue-600"
// // // // // // // //               >
// // // // // // // //                 Dashboard
// // // // // // // //               </Link>

// // // // // // // //               <button
// // // // // // // //                 onClick={() => {
// // // // // // // //                   localStorage.clear();
// // // // // // // //                   location.reload();
// // // // // // // //                 }}
// // // // // // // //                 className="text-red-400 hover:text-red-500"
// // // // // // // //               >
// // // // // // // //                 Logout
// // // // // // // //               </button>
// // // // // // // //             </>
// // // // // // // //           )}
// // // // // // // //         </nav>
// // // // // // // //       </header>

// // // // // // // //       {/* ================= HERO ================= */}
// // // // // // // //       <section className="text-center mt-28 px-6 relative z-10">
// // // // // // // //         <h1 className="text-6xl font-bold leading-tight mb-6">
// // // // // // // //           Build Your Own <br />
// // // // // // // //           <span className="text-blue-500">Headless CMS</span>
// // // // // // // //         </h1>

// // // // // // // //         <p className="text-zinc-400 max-w-2xl mx-auto mb-10 text-lg">
// // // // // // // //           A powerful, self-hosted CMS platform built with Node.js.
// // // // // // // //           Create pages, manage media, and scale your content — without relying on third-party services.
// // // // // // // //         </p>

// // // // // // // //         {/* ✅ CONDITIONAL CTA */}
// // // // // // // //         <div className="flex justify-center gap-4 flex-wrap">
// // // // // // // //           {!user ? (
// // // // // // // //             <>
// // // // // // // //               <Link
// // // // // // // //                 href="/signup"
// // // // // // // //                 className="bg-green-500 px-8 py-4 rounded-xl hover:bg-green-600 transition"
// // // // // // // //               >
// // // // // // // //                 🚀 Get Started Free
// // // // // // // //               </Link>

// // // // // // // //               <Link
// // // // // // // //                 href="/login"
// // // // // // // //                 className="border border-white/20 px-8 py-4 rounded-xl hover:bg-white/10 transition"
// // // // // // // //               >
// // // // // // // //                 Login
// // // // // // // //               </Link>
// // // // // // // //             </>
// // // // // // // //           ) : (
// // // // // // // //             <>
// // // // // // // //               <Link
// // // // // // // //                 href="/dashboard"
// // // // // // // //                 className="bg-blue-500 px-8 py-4 rounded-xl hover:bg-blue-600 transition"
// // // // // // // //               >
// // // // // // // //                 🚀 Open Dashboard
// // // // // // // //               </Link>

// // // // // // // //               <Link
// // // // // // // //                 href="/pages"
// // // // // // // //                 className="border border-white/20 px-8 py-4 rounded-xl hover:bg-white/10 transition"
// // // // // // // //               >
// // // // // // // //                 📄 View Pages
// // // // // // // //               </Link>
// // // // // // // //             </>
// // // // // // // //           )}
// // // // // // // //         </div>
// // // // // // // //       </section>

// // // // // // // //       {/* ================= TRUST ================= */}
// // // // // // // //       <section className="mt-16 text-center text-zinc-500 text-sm">
// // // // // // // //         Built for developers • Self-hosted • Production ready
// // // // // // // //       </section>

// // // // // // // //       {/* ================= FEATURES ================= */}
// // // // // // // //       <section className="grid md:grid-cols-3 gap-8 mt-24 px-10 relative z-10">
// // // // // // // //         {[
// // // // // // // //           {
// // // // // // // //             title: "🔐 Authentication System",
// // // // // // // //             desc: "Secure JWT login with protected routes",
// // // // // // // //           },
// // // // // // // //           {
// // // // // // // //             title: "📝 Page Management",
// // // // // // // //             desc: "Create, edit, publish dynamic pages instantly",
// // // // // // // //           },
// // // // // // // //           {
// // // // // // // //             title: "🖼 Media Manager",
// // // // // // // //             desc: "Upload, manage, and reuse images easily",
// // // // // // // //           },
// // // // // // // //         ].map((item, i) => (
// // // // // // // //           <div
// // // // // // // //             key={i}
// // // // // // // //             className="bg-white/5 backdrop-blur-xl p-6 rounded-2xl hover:scale-105 transition"
// // // // // // // //           >
// // // // // // // //             <h2 className="text-xl font-semibold mb-2">{item.title}</h2>
// // // // // // // //             <p className="text-zinc-400">{item.desc}</p>
// // // // // // // //           </div>
// // // // // // // //         ))}
// // // // // // // //       </section>

// // // // // // // //       {/* ================= HOW IT WORKS ================= */}
// // // // // // // //       <section className="mt-28 px-10 text-center relative z-10">
// // // // // // // //         <h2 className="text-3xl font-bold mb-10">How It Works</h2>

// // // // // // // //         <div className="grid md:grid-cols-3 gap-6">
// // // // // // // //           {[
// // // // // // // //             "1. Signup / Login",
// // // // // // // //             "2. Create & Manage Content",
// // // // // // // //             "3. Publish & Share Pages",
// // // // // // // //           ].map((step, i) => (
// // // // // // // //             <div key={i} className="bg-white/5 p-6 rounded-xl">
// // // // // // // //               {step}
// // // // // // // //             </div>
// // // // // // // //           ))}
// // // // // // // //         </div>
// // // // // // // //       </section>

// // // // // // // //       {/* ================= LIVE PREVIEW ================= */}
// // // // // // // //       <section className="mt-28 px-10 text-center relative z-10">
// // // // // // // //         <h2 className="text-3xl font-bold mb-6">Live CMS Preview</h2>

// // // // // // // //         <div className="bg-black border border-white/10 rounded-xl p-6 max-w-4xl mx-auto">
// // // // // // // //           <h3 className="text-xl mb-2">Sample Page</h3>

// // // // // // // //           <div className="mt-4 p-4 bg-white/5 rounded text-left">
// // // // // // // //             <h4 className="text-lg font-semibold">Welcome to CMS Pro</h4>
// // // // // // // //             <p className="text-zinc-400 mt-2">
// // // // // // // //               This is how your dynamic content will appear when published.
// // // // // // // //             </p>
// // // // // // // //           </div>
// // // // // // // //         </div>
// // // // // // // //       </section>

// // // // // // // //       {/* ================= CTA ================= */}
// // // // // // // //       <section className="mt-28 text-center relative z-10">
// // // // // // // //         <h2 className="text-3xl font-bold mb-6">
// // // // // // // //           Start Building Your CMS Today
// // // // // // // //         </h2>

// // // // // // // //         {!user ? (
// // // // // // // //           <Link
// // // // // // // //             href="/signup"
// // // // // // // //             className="bg-green-500 px-10 py-4 rounded-xl text-lg hover:bg-green-600 transition"
// // // // // // // //           >
// // // // // // // //             Create Free Account 🚀
// // // // // // // //           </Link>
// // // // // // // //         ) : (
// // // // // // // //           <Link
// // // // // // // //             href="/dashboard"
// // // // // // // //             className="bg-blue-500 px-10 py-4 rounded-xl text-lg hover:bg-blue-600 transition"
// // // // // // // //           >
// // // // // // // //             Go to Dashboard 🚀
// // // // // // // //           </Link>
// // // // // // // //         )}
// // // // // // // //       </section>

// // // // // // // //       {/* ================= FOOTER ================= */}
// // // // // // // //       <footer className="text-center text-zinc-500 mt-32 pb-10 relative z-10">
// // // // // // // //         © 2026 CMS Pro — Self Hosted CMS Platform
// // // // // // // //       </footer>
// // // // // // // //     </div>
// // // // // // // //   );
// // // // // // // // }



// // // // // // // "use client";

// // // // // // // import Link from "next/link";
// // // // // // // import { useEffect, useState } from "react";

// // // // // // // export default function Home() {
// // // // // // //   const [user, setUser] = useState<any>(null);

// // // // // // //   useEffect(() => {
// // // // // // //     const u = localStorage.getItem("user");
// // // // // // //     if (u) setUser(JSON.parse(u));
// // // // // // //   }, []);

// // // // // // //   return (
// // // // // // //     <div className="min-h-screen bg-[#02040A] text-white overflow-hidden relative">

// // // // // // //       {/* ================= BACKGROUND GLOW ================= */}
// // // // // // //       <div className="absolute w-[600px] h-[600px] bg-blue-600/20 blur-[160px] top-[-200px] left-[-200px] rounded-full"></div>
// // // // // // //       <div className="absolute w-[600px] h-[600px] bg-purple-600/20 blur-[160px] bottom-[-200px] right-[-200px] rounded-full"></div>

// // // // // // //       {/* ================= NAVBAR ================= */}
// // // // // // //       <header className="sticky top-0 z-20 backdrop-blur-xl bg-black/30 border-b border-white/10">
// // // // // // //         <div className="flex justify-between items-center px-10 py-5 max-w-7xl mx-auto">

// // // // // // //           <h1 className="text-xl font-bold tracking-wide">
// // // // // // //             ⚡ CMS Pro
// // // // // // //           </h1>

// // // // // // //           <nav className="flex items-center gap-6 text-sm text-zinc-300">

// // // // // // //             <Link href="/" className="hover:text-white transition">Home</Link>
// // // // // // //             <Link href="/pages" className="hover:text-white transition">Pages</Link>
// // // // // // //             <Link href="/media" className="hover:text-white transition">Media</Link>

// // // // // // //             {!user ? (
// // // // // // //               <>
// // // // // // //                 <Link href="/login" className="hover:text-white">Login</Link>

// // // // // // //                 <Link
// // // // // // //                   href="/signup"
// // // // // // //                   className="bg-white text-black px-4 py-2 rounded-lg hover:opacity-80 transition"
// // // // // // //                 >
// // // // // // //                   Sign Up
// // // // // // //                 </Link>
// // // // // // //               </>
// // // // // // //             ) : (
// // // // // // //               <>
// // // // // // //                 <Link
// // // // // // //                   href="/dashboard"
// // // // // // //                   className="bg-blue-500 px-4 py-2 rounded-lg hover:bg-blue-600 transition"
// // // // // // //                 >
// // // // // // //                   Dashboard
// // // // // // //                 </Link>

// // // // // // //                 <button
// // // // // // //                   onClick={() => {
// // // // // // //                     localStorage.clear();
// // // // // // //                     location.reload();
// // // // // // //                   }}
// // // // // // //                   className="text-red-400 hover:text-red-500"
// // // // // // //                 >
// // // // // // //                   Logout
// // // // // // //                 </button>
// // // // // // //               </>
// // // // // // //             )}

// // // // // // //           </nav>

// // // // // // //         </div>
// // // // // // //       </header>

// // // // // // //       {/* ================= HERO ================= */}
// // // // // // //       <section className="text-center mt-28 px-6 relative z-10">

// // // // // // //         <h1 className="text-5xl md:text-6xl font-bold leading-tight">
// // // // // // //           Build a <span className="text-blue-500">Headless CMS</span><br />
// // // // // // //           that you fully control
// // // // // // //         </h1>

// // // // // // //         <p className="text-zinc-400 max-w-2xl mx-auto mt-6 text-lg">
// // // // // // //           A production-ready CMS built with Node.js + Next.js.
// // // // // // //           Create, manage, and publish content without any SaaS dependency.
// // // // // // //         </p>

// // // // // // //         {/* CTA */}
// // // // // // //         <div className="flex justify-center gap-4 mt-10 flex-wrap">

// // // // // // //           {!user ? (
// // // // // // //             <>
// // // // // // //               <Link
// // // // // // //                 href="/signup"
// // // // // // //                 className="bg-green-500 px-8 py-4 rounded-xl hover:bg-green-600 transition"
// // // // // // //               >
// // // // // // //                 🚀 Get Started
// // // // // // //               </Link>

// // // // // // //               <Link
// // // // // // //                 href="/login"
// // // // // // //                 className="border border-white/20 px-8 py-4 rounded-xl hover:bg-white/10 transition"
// // // // // // //               >
// // // // // // //                 Login
// // // // // // //               </Link>
// // // // // // //             </>
// // // // // // //           ) : (
// // // // // // //             <>
// // // // // // //               <Link
// // // // // // //                 href="/dashboard"
// // // // // // //                 className="bg-blue-500 px-8 py-4 rounded-xl hover:bg-blue-600 transition"
// // // // // // //               >
// // // // // // //                 Open Dashboard
// // // // // // //               </Link>

// // // // // // //               <Link
// // // // // // //                 href="/pages"
// // // // // // //                 className="border border-white/20 px-8 py-4 rounded-xl hover:bg-white/10 transition"
// // // // // // //               >
// // // // // // //                 Manage Content
// // // // // // //               </Link>
// // // // // // //             </>
// // // // // // //           )}

// // // // // // //         </div>
// // // // // // //       </section>

// // // // // // //       {/* ================= FEATURES ================= */}
// // // // // // //       <section className="mt-28 px-10 max-w-6xl mx-auto">

// // // // // // //         <h2 className="text-center text-3xl font-bold mb-10">
// // // // // // //           Everything you need in one CMS
// // // // // // //         </h2>

// // // // // // //         <div className="grid md:grid-cols-3 gap-6">

// // // // // // //           {[
// // // // // // //             {
// // // // // // //               title: "Authentication",
// // // // // // //               desc: "Secure JWT-based login with role protection",
// // // // // // //             },
// // // // // // //             {
// // // // // // //               title: "Content Engine",
// // // // // // //               desc: "Create, edit, and publish dynamic pages instantly",
// // // // // // //             },
// // // // // // //             {
// // // // // // //               title: "Media System",
// // // // // // //               desc: "Upload, manage, and reuse assets easily",
// // // // // // //             },
// // // // // // //           ].map((item, i) => (
// // // // // // //             <div
// // // // // // //               key={i}
// // // // // // //               className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:border-white/20 transition"
// // // // // // //             >
// // // // // // //               <h3 className="text-lg font-semibold mb-2">
// // // // // // //                 {item.title}
// // // // // // //               </h3>
// // // // // // //               <p className="text-zinc-400 text-sm">
// // // // // // //                 {item.desc}
// // // // // // //               </p>
// // // // // // //             </div>
// // // // // // //           ))}

// // // // // // //         </div>
// // // // // // //       </section>

// // // // // // //       {/* ================= HOW IT WORKS ================= */}
// // // // // // //       <section className="mt-28 px-10 text-center max-w-5xl mx-auto">

// // // // // // //         <h2 className="text-3xl font-bold mb-10">
// // // // // // //           Simple Workflow
// // // // // // //         </h2>

// // // // // // //         <div className="grid md:grid-cols-3 gap-6 text-zinc-300">

// // // // // // //           {[
// // // // // // //             "1. Create account",
// // // // // // //             "2. Build content with editor",
// // // // // // //             "3. Publish instantly",
// // // // // // //           ].map((step, i) => (
// // // // // // //             <div
// // // // // // //               key={i}
// // // // // // //               className="bg-white/5 border border-white/10 p-6 rounded-xl"
// // // // // // //             >
// // // // // // //               {step}
// // // // // // //             </div>
// // // // // // //           ))}

// // // // // // //         </div>

// // // // // // //       </section>

// // // // // // //       {/* ================= FINAL CTA ================= */}
// // // // // // //       <section className="mt-28 text-center px-6">

// // // // // // //         <h2 className="text-3xl font-bold mb-6">
// // // // // // //           Start building your CMS today
// // // // // // //         </h2>

// // // // // // //         <p className="text-zinc-400 mb-8">
// // // // // // //           No SaaS limits. Full control. Own your data.
// // // // // // //         </p>

// // // // // // //         {!user ? (
// // // // // // //           <Link
// // // // // // //             href="/signup"
// // // // // // //             className="bg-green-500 px-10 py-4 rounded-xl text-lg hover:bg-green-600 transition"
// // // // // // //           >
// // // // // // //             Create Free Account
// // // // // // //           </Link>
// // // // // // //         ) : (
// // // // // // //           <Link
// // // // // // //             href="/dashboard"
// // // // // // //             className="bg-blue-500 px-10 py-4 rounded-xl text-lg hover:bg-blue-600 transition"
// // // // // // //           >
// // // // // // //             Go to Dashboard
// // // // // // //           </Link>
// // // // // // //         )}

// // // // // // //       </section>

// // // // // // //       {/* ================= FOOTER ================= */}
// // // // // // //       <footer className="text-center text-zinc-500 mt-32 pb-10 text-sm">
// // // // // // //         © 2026 CMS Pro — Built for developers
// // // // // // //       </footer>

// // // // // // //     </div>
// // // // // // //   );
// // // // // // // }



// // // // // // "use client";

// // // // // // import Link from "next/link";
// // // // // // import { useEffect, useState } from "react";
// // // // // // import { motion } from "framer-motion";

// // // // // // export default function Home() {
// // // // // //   const [user, setUser] = useState<any>(null);

// // // // // //   useEffect(() => {
// // // // // //     const u = localStorage.getItem("user");
// // // // // //     if (u) setUser(JSON.parse(u));
// // // // // //   }, []);

// // // // // //   return (
// // // // // //     <div className="min-h-screen bg-[#02040A] text-white overflow-hidden relative">

// // // // // //       {/* ================= ANIMATED BACKGROUND ================= */}
// // // // // //       <div className="absolute inset-0 -z-10">
// // // // // //         <div className="absolute w-[700px] h-[700px] bg-blue-500/20 blur-[180px] animate-pulse top-[-200px] left-[-200px] rounded-full"></div>
// // // // // //         <div className="absolute w-[700px] h-[700px] bg-purple-500/20 blur-[180px] animate-pulse bottom-[-200px] right-[-200px] rounded-full"></div>

// // // // // //         {/* GRID OVERLAY */}
// // // // // //         <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px]" />
// // // // // //       </div>

// // // // // //       {/* ================= NAVBAR ================= */}
// // // // // //       <header className="sticky top-0 z-20 backdrop-blur-xl bg-black/40 border-b border-white/10">
// // // // // //         <div className="flex justify-between items-center px-10 py-5 max-w-7xl mx-auto">

// // // // // //           <h1 className="text-xl font-bold tracking-wide bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
// // // // // //             ⚡ CMS Pro
// // // // // //           </h1>

// // // // // //           <nav className="flex items-center gap-6 text-sm text-zinc-300">

// // // // // //             <Link href="/" className="hover:text-white transition">Home</Link>
// // // // // //             <Link href="/pages" className="hover:text-white transition">Pages</Link>
// // // // // //             <Link href="/media" className="hover:text-white transition">Media</Link>

// // // // // //             {!user ? (
// // // // // //               <>
// // // // // //                 <Link href="/login" className="hover:text-white">Login</Link>

// // // // // //                 <Link
// // // // // //                   href="/signup"
// // // // // //                   className="bg-white text-black px-4 py-2 rounded-lg hover:scale-105 transition"
// // // // // //                 >
// // // // // //                   Sign Up
// // // // // //                 </Link>
// // // // // //               </>
// // // // // //             ) : (
// // // // // //               <>
// // // // // //                 <Link
// // // // // //                   href="/dashboard"
// // // // // //                   className="bg-blue-500 px-4 py-2 rounded-lg hover:bg-blue-600 transition"
// // // // // //                 >
// // // // // //                   Dashboard
// // // // // //                 </Link>

// // // // // //                 <button
// // // // // //                   onClick={() => {
// // // // // //                     localStorage.clear();
// // // // // //                     location.reload();
// // // // // //                   }}
// // // // // //                   className="text-red-400 hover:text-red-500"
// // // // // //                 >
// // // // // //                   Logout
// // // // // //                 </button>
// // // // // //               </>
// // // // // //             )}
// // // // // //           </nav>
// // // // // //         </div>
// // // // // //       </header>

// // // // // //       {/* ================= HERO ================= */}
// // // // // //       <section className="text-center mt-28 px-6 relative z-10">

// // // // // //         <motion.h1
// // // // // //           initial={{ opacity: 0, y: 40 }}
// // // // // //           animate={{ opacity: 1, y: 0 }}
// // // // // //           transition={{ duration: 0.6 }}
// // // // // //           className="text-5xl md:text-7xl font-bold leading-tight"
// // // // // //         >
// // // // // //           Build your own <br />
// // // // // //           <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
// // // // // //             Headless CMS
// // // // // //           </span>
// // // // // //         </motion.h1>

// // // // // //         <motion.p
// // // // // //           initial={{ opacity: 0, y: 30 }}
// // // // // //           animate={{ opacity: 1, y: 0 }}
// // // // // //           transition={{ delay: 0.2 }}
// // // // // //           className="text-zinc-400 max-w-2xl mx-auto mt-6 text-lg"
// // // // // //         >
// // // // // //           Fully customizable CMS platform. Own your data, control your APIs, and scale without SaaS limitations.
// // // // // //         </motion.p>

// // // // // //         {/* CTA */}
// // // // // //         <motion.div
// // // // // //           initial={{ opacity: 0 }}
// // // // // //           animate={{ opacity: 1 }}
// // // // // //           transition={{ delay: 0.4 }}
// // // // // //           className="flex justify-center gap-4 mt-10 flex-wrap"
// // // // // //         >
// // // // // //           {!user ? (
// // // // // //             <>
// // // // // //               <Link
// // // // // //                 href="/signup"
// // // // // //                 className="bg-green-500 px-8 py-4 rounded-xl hover:scale-105 hover:bg-green-600 transition shadow-lg shadow-green-500/20"
// // // // // //               >
// // // // // //                 🚀 Get Started
// // // // // //               </Link>

// // // // // //               <Link
// // // // // //                 href="/login"
// // // // // //                 className="border border-white/20 px-8 py-4 rounded-xl hover:bg-white/10 transition"
// // // // // //               >
// // // // // //                 Login
// // // // // //               </Link>
// // // // // //             </>
// // // // // //           ) : (
// // // // // //             <>
// // // // // //               <Link
// // // // // //                 href="/dashboard"
// // // // // //                 className="bg-blue-500 px-8 py-4 rounded-xl hover:bg-blue-600 transition"
// // // // // //               >
// // // // // //                 Open Dashboard
// // // // // //               </Link>
// // // // // //             </>
// // // // // //           )}
// // // // // //         </motion.div>
// // // // // //       </section>

// // // // // //       {/* ================= FAKE DASHBOARD PREVIEW ================= */}
// // // // // //       <section className="mt-20 px-6 flex justify-center">

// // // // // //         <motion.div
// // // // // //           initial={{ opacity: 0, scale: 0.9 }}
// // // // // //           animate={{ opacity: 1, scale: 1 }}
// // // // // //           transition={{ delay: 0.5 }}
// // // // // //           className="bg-black/40 border border-white/10 rounded-2xl p-6 backdrop-blur-xl w-full max-w-5xl shadow-2xl"
// // // // // //         >
// // // // // //           <div className="flex gap-2 mb-4">
// // // // // //             <span className="w-3 h-3 bg-red-400 rounded-full"></span>
// // // // // //             <span className="w-3 h-3 bg-yellow-400 rounded-full"></span>
// // // // // //             <span className="w-3 h-3 bg-green-400 rounded-full"></span>
// // // // // //           </div>

// // // // // //           <div className="grid grid-cols-3 gap-4">
// // // // // //             <div className="bg-white/5 p-4 rounded-lg">Pages</div>
// // // // // //             <div className="bg-white/5 p-4 rounded-lg">Media</div>
// // // // // //             <div className="bg-white/5 p-4 rounded-lg">Users</div>
// // // // // //           </div>
// // // // // //         </motion.div>

// // // // // //       </section>

// // // // // //       {/* ================= FEATURES ================= */}
// // // // // //       <section className="mt-28 px-10 max-w-6xl mx-auto">

// // // // // //         <h2 className="text-center text-3xl font-bold mb-10">
// // // // // //           Powerful CMS Features
// // // // // //         </h2>

// // // // // //         <div className="grid md:grid-cols-3 gap-6">

// // // // // //           {[
// // // // // //             "Authentication System",
// // // // // //             "Dynamic Page Builder",
// // // // // //             "Media Manager",
// // // // // //           ].map((title, i) => (
// // // // // //             <motion.div
// // // // // //               key={i}
// // // // // //               whileHover={{ scale: 1.05 }}
// // // // // //               className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-xl hover:border-blue-400/30 transition"
// // // // // //             >
// // // // // //               <h3 className="text-lg font-semibold mb-2">
// // // // // //                 {title}
// // // // // //               </h3>
// // // // // //               <p className="text-zinc-400 text-sm">
// // // // // //                 High performance, scalable, production-ready.
// // // // // //               </p>
// // // // // //             </motion.div>
// // // // // //           ))}

// // // // // //         </div>
// // // // // //       </section>

// // // // // //       {/* ================= CTA ================= */}
// // // // // //       <section className="mt-28 text-center px-6">

// // // // // //         <h2 className="text-3xl font-bold mb-6">
// // // // // //           Build & Sell Your Own CMS 🚀
// // // // // //         </h2>

// // // // // //         <p className="text-zinc-400 mb-8">
// // // // // //           Turn your CMS into a product like Strapi.
// // // // // //         </p>

// // // // // //         <Link
// // // // // //           href="/signup"
// // // // // //           className="bg-gradient-to-r from-blue-500 to-purple-500 px-10 py-4 rounded-xl text-lg hover:scale-105 transition"
// // // // // //         >
// // // // // //           Start Now
// // // // // //         </Link>

// // // // // //       </section>

// // // // // //       {/* ================= FOOTER ================= */}
// // // // // //       <footer className="text-center text-zinc-500 mt-32 pb-10 text-sm">
// // // // // //         © 2026 CMS Pro — Built for scale
// // // // // //       </footer>

// // // // // //     </div>
// // // // // //   );
// // // // // // }




// // // // // "use client";

// // // // // import Link from "next/link";
// // // // // import { motion } from "framer-motion";
// // // // // import { useAuth } from "@/hooks/useAuth";

// // // // // export default function Home() {
// // // // //   const { user, loading, logout } = useAuth();

// // // // //   // 🔄 Prevent flicker
// // // // //   if (loading) return null;

// // // // //   const isAdmin = user?.role === "admin";
// // // // //   const isEditor = user?.role === "editor";

// // // // //   return (
// // // // //     <div className="min-h-screen bg-[#02040A] text-white overflow-hidden relative">

// // // // //       {/* ================= BACKGROUND ================= */}
// // // // //       <div className="absolute inset-0 -z-10">
// // // // //         <div className="absolute w-[700px] h-[700px] bg-blue-500/20 blur-[180px] animate-pulse top-[-200px] left-[-200px] rounded-full"></div>
// // // // //         <div className="absolute w-[700px] h-[700px] bg-purple-500/20 blur-[180px] animate-pulse bottom-[-200px] right-[-200px] rounded-full"></div>

// // // // //         <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px]" />
// // // // //       </div>

// // // // //       {/* ================= NAVBAR ================= */}
// // // // //       <header className="sticky top-0 z-20 backdrop-blur-xl bg-black/40 border-b border-white/10">
// // // // //         <div className="flex justify-between items-center px-10 py-5 max-w-7xl mx-auto">

// // // // //           <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
// // // // //             ⚡ CMS Pro
// // // // //           </h1>

// // // // //           <nav className="flex items-center gap-6 text-sm text-zinc-300">

// // // // //             <Link href="/" className="hover:text-white">Home</Link>
// // // // //             <Link href="/pages" className="hover:text-white">Pages</Link>
// // // // //             <Link href="/media" className="hover:text-white">Media</Link>

// // // // //             {/* 🔥 ROLE BASED NAV */}
// // // // //             {user && (
// // // // //               <>
// // // // //                 {(isAdmin || isEditor) && (
// // // // //                   <Link href="/pages/new" className="hover:text-white">
// // // // //                     Create
// // // // //                   </Link>
// // // // //                 )}

// // // // //                 {isAdmin && (
// // // // //                   <Link href="/admin" className="text-yellow-400">
// // // // //                     Admin
// // // // //                   </Link>
// // // // //                 )}
// // // // //               </>
// // // // //             )}

// // // // //             {!user ? (
// // // // //               <>
// // // // //                 <Link href="/login">Login</Link>

// // // // //                 <Link
// // // // //                   href="/signup"
// // // // //                   className="bg-white text-black px-4 py-2 rounded-lg hover:scale-105 transition"
// // // // //                 >
// // // // //                   Sign Up
// // // // //                 </Link>
// // // // //               </>
// // // // //             ) : (
// // // // //               <>
// // // // //                 <Link
// // // // //                   href="/dashboard"
// // // // //                   className="bg-blue-500 px-4 py-2 rounded-lg hover:bg-blue-600"
// // // // //                 >
// // // // //                   Dashboard
// // // // //                 </Link>

// // // // //                 <button
// // // // //                   onClick={logout}
// // // // //                   className="text-red-400 hover:text-red-500"
// // // // //                 >
// // // // //                   Logout
// // // // //                 </button>
// // // // //               </>
// // // // //             )}
// // // // //           </nav>
// // // // //         </div>
// // // // //       </header>

// // // // //       {/* ================= HERO ================= */}
// // // // //       <section className="text-center mt-28 px-6">

// // // // //         <motion.h1
// // // // //           initial={{ opacity: 0, y: 40 }}
// // // // //           animate={{ opacity: 1, y: 0 }}
// // // // //           className="text-5xl md:text-7xl font-bold"
// // // // //         >
// // // // //           Build your own <br />
// // // // //           <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
// // // // //             Headless CMS
// // // // //           </span>
// // // // //         </motion.h1>

// // // // //         <motion.p
// // // // //           initial={{ opacity: 0, y: 20 }}
// // // // //           animate={{ opacity: 1, y: 0 }}
// // // // //           className="text-zinc-400 max-w-2xl mx-auto mt-6 text-lg"
// // // // //         >
// // // // //           Fully customizable CMS platform with role-based access and team control.
// // // // //         </motion.p>

// // // // //         {/* CTA */}
// // // // //         <div className="flex justify-center gap-4 mt-10 flex-wrap">

// // // // //           {!user && (
// // // // //             <>
// // // // //               <Link
// // // // //                 href="/signup"
// // // // //                 className="bg-green-500 px-8 py-4 rounded-xl hover:bg-green-600"
// // // // //               >
// // // // //                 🚀 Get Started
// // // // //               </Link>

// // // // //               <Link
// // // // //                 href="/login"
// // // // //                 className="border border-white/20 px-8 py-4 rounded-xl hover:bg-white/10"
// // // // //               >
// // // // //                 Login
// // // // //               </Link>
// // // // //             </>
// // // // //           )}

// // // // //           {user && (
// // // // //             <>
// // // // //               <Link
// // // // //                 href="/dashboard"
// // // // //                 className="bg-blue-500 px-8 py-4 rounded-xl"
// // // // //               >
// // // // //                 Open Dashboard
// // // // //               </Link>

// // // // //               {(isAdmin || isEditor) && (
// // // // //                 <Link
// // // // //                   href="/pages/new"
// // // // //                   className="bg-purple-500 px-8 py-4 rounded-xl"
// // // // //                 >
// // // // //                   Create Page
// // // // //                 </Link>
// // // // //               )}
// // // // //             </>
// // // // //           )}
// // // // //         </div>
// // // // //       </section>

// // // // //       {/* ================= ROLE DASHBOARD PREVIEW ================= */}
// // // // //       {user && (
// // // // //         <section className="mt-20 px-6 flex justify-center">
// // // // //           <div className="bg-black/40 border border-white/10 rounded-2xl p-6 w-full max-w-5xl">

// // // // //             <h3 className="text-lg mb-4">
// // // // //               Welcome, <span className="text-blue-400">{user.name}</span> (
// // // // //               <span className="text-yellow-400">{user.role}</span>)
// // // // //             </h3>

// // // // //             <div className="grid grid-cols-3 gap-4">

// // // // //               <div className="bg-white/5 p-4 rounded">
// // // // //                 📄 Pages
// // // // //               </div>

// // // // //               {(isAdmin || isEditor) && (
// // // // //                 <div className="bg-white/5 p-4 rounded">
// // // // //                   ✏️ Editor Access
// // // // //                 </div>
// // // // //               )}

// // // // //               {isAdmin && (
// // // // //                 <div className="bg-white/5 p-4 rounded">
// // // // //                   👥 Manage Users
// // // // //                 </div>
// // // // //               )}

// // // // //             </div>

// // // // //           </div>
// // // // //         </section>
// // // // //       )}

// // // // //       {/* ================= FEATURES ================= */}
// // // // //       <section className="mt-28 px-10 max-w-6xl mx-auto">
// // // // //         <h2 className="text-center text-3xl font-bold mb-10">
// // // // //           Powerful CMS Features
// // // // //         </h2>

// // // // //         <div className="grid md:grid-cols-3 gap-6">

// // // // //           {[
// // // // //             "Role-Based Access Control",
// // // // //             "Dynamic Page Builder",
// // // // //             "Team-based CMS System",
// // // // //           ].map((title, i) => (
// // // // //             <div
// // // // //               key={i}
// // // // //               className="bg-white/5 border border-white/10 p-6 rounded-2xl"
// // // // //             >
// // // // //               <h3 className="text-lg font-semibold">{title}</h3>
// // // // //               <p className="text-zinc-400 text-sm mt-2">
// // // // //                 Secure, scalable, production-ready.
// // // // //               </p>
// // // // //             </div>
// // // // //           ))}

// // // // //         </div>
// // // // //       </section>

// // // // //       {/* ================= FOOTER ================= */}
// // // // //       <footer className="text-center text-zinc-500 mt-32 pb-10 text-sm">
// // // // //         © 2026 CMS Pro — Role Based CMS Platform
// // // // //       </footer>

// // // // //     </div>
// // // // //   );
// // // // // }



// // // // "use client";

// // // // import Link from "next/link";
// // // // import { motion } from "framer-motion";
// // // // import { useAuth } from "@/hooks/useAuth";

// // // // export default function Home() {
// // // //   const { user, loading, logout } = useAuth();

// // // //   if (loading) return null;

// // // //   const isAdmin = user?.role === "admin";
// // // //   const isEditor = user?.role === "editor";

// // // //   return (
// // // //     <div className="min-h-screen bg-[#02040A] text-white relative overflow-hidden">

// // // //       {/* ================= BACKGROUND ================= */}
// // // //       <div className="absolute inset-0 -z-10">
// // // //         <div className="absolute w-[700px] h-[700px] bg-blue-500/20 blur-[160px] top-[-200px] left-[-200px] rounded-full" />
// // // //         <div className="absolute w-[700px] h-[700px] bg-purple-500/20 blur-[160px] bottom-[-200px] right-[-200px] rounded-full" />
// // // //       </div>

// // // //       {/* ================= NAVBAR ================= */}
// // // //       <header className="sticky top-0 z-20 backdrop-blur-xl bg-black/40 border-b border-white/10">
// // // //         <div className="flex justify-between items-center px-10 py-5 max-w-7xl mx-auto">

// // // //           <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
// // // //             ⚡ CMS Pro
// // // //           </h1>

// // // //           <nav className="flex items-center gap-6 text-sm text-zinc-300">

// // // //             <Link href="/">Home</Link>
// // // //             <Link href="/pages">Pages</Link>
// // // //             <Link href="/media">Media</Link>

// // // //             {user ? (
// // // //               <>
// // // //                 <Link
// // // //                   href="/dashboard"
// // // //                   className="bg-blue-500 px-4 py-2 rounded-lg"
// // // //                 >
// // // //                   Dashboard
// // // //                 </Link>

// // // //                 <button
// // // //                   onClick={logout}
// // // //                   className="text-red-400"
// // // //                 >
// // // //                   Logout
// // // //                 </button>
// // // //               </>
// // // //             ) : (
// // // //               <>
// // // //                 <Link href="/login">Login</Link>

// // // //                 <Link
// // // //                   href="/signup"
// // // //                   className="bg-white text-black px-4 py-2 rounded-lg"
// // // //                 >
// // // //                   Sign Up
// // // //                 </Link>
// // // //               </>
// // // //             )}
// // // //           </nav>
// // // //         </div>
// // // //       </header>

// // // //       {/* ================= HERO ================= */}
// // // //       <section className="text-center mt-28 px-6">

// // // //         <motion.h1
// // // //           initial={{ opacity: 0, y: 40 }}
// // // //           animate={{ opacity: 1, y: 0 }}
// // // //           className="text-5xl md:text-7xl font-bold leading-tight"
// // // //         >
// // // //           The Future of <br />
// // // //           <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
// // // //             Headless CMS
// // // //           </span>
// // // //         </motion.h1>

// // // //         <p className="text-zinc-400 max-w-2xl mx-auto mt-6 text-lg">
// // // //           Build, manage, and scale content with a modern CMS platform designed
// // // //           for teams, developers, and creators.
// // // //         </p>

// // // //         {/* CTA */}
// // // //         <div className="flex justify-center gap-4 mt-10 flex-wrap">

// // // //           {!user ? (
// // // //             <>
// // // //               <Link
// // // //                 href="/signup"
// // // //                 className="bg-green-500 px-8 py-4 rounded-xl hover:bg-green-600"
// // // //               >
// // // //                 🚀 Start for Free
// // // //               </Link>

// // // //               <Link
// // // //                 href="/login"
// // // //                 className="border border-white/20 px-8 py-4 rounded-xl hover:bg-white/10"
// // // //               >
// // // //                 Login
// // // //               </Link>
// // // //             </>
// // // //           ) : (
// // // //             <>
// // // //               <Link
// // // //                 href="/dashboard"
// // // //                 className="bg-blue-500 px-8 py-4 rounded-xl"
// // // //               >
// // // //                 Open Dashboard
// // // //               </Link>

// // // //               {(isAdmin || isEditor) && (
// // // //                 <Link
// // // //                   href="/pages/new"
// // // //                   className="bg-purple-500 px-8 py-4 rounded-xl"
// // // //                 >
// // // //                   Create Page
// // // //                 </Link>
// // // //               )}
// // // //             </>
// // // //           )}
// // // //         </div>
// // // //       </section>

// // // //       {/* ================= LIVE PRODUCT PREVIEW ================= */}
// // // //       <section className="mt-24 px-6 flex justify-center">
// // // //         <div className="w-full max-w-6xl bg-black/40 border border-white/10 rounded-2xl p-6">

// // // //           <h3 className="text-lg mb-4 text-zinc-300">
// // // //             Live Dashboard Preview
// // // //           </h3>

// // // //           <div className="grid md:grid-cols-3 gap-4">

// // // //             <div className="bg-white/5 p-6 rounded-xl">
// // // //               📊 Analytics
// // // //             </div>

// // // //             <div className="bg-white/5 p-6 rounded-xl">
// // // //               📄 Pages Manager
// // // //             </div>

// // // //             <div className="bg-white/5 p-6 rounded-xl">
// // // //               👥 User Control
// // // //             </div>

// // // //           </div>
// // // //         </div>
// // // //       </section>

// // // //       {/* ================= FEATURES ================= */}
// // // //       <section className="mt-28 px-10 max-w-6xl mx-auto">
// // // //         <h2 className="text-center text-3xl font-bold mb-12">
// // // //           Why Choose CMS Pro?
// // // //         </h2>

// // // //         <div className="grid md:grid-cols-3 gap-8">

// // // //           {[
// // // //             {
// // // //               title: "Role-Based Access",
// // // //               desc: "Admin, Editor, Reader — fully controlled permissions.",
// // // //             },
// // // //             {
// // // //               title: "Team Collaboration",
// // // //               desc: "Multi-team support with secure isolation.",
// // // //             },
// // // //             {
// // // //               title: "Headless API",
// // // //               desc: "Use your CMS anywhere with powerful APIs.",
// // // //             },
// // // //             {
// // // //               title: "Fast Performance",
// // // //               desc: "Optimized for speed and scalability.",
// // // //             },
// // // //             {
// // // //               title: "Secure Auth",
// // // //               desc: "JWT + refresh tokens + email verification.",
// // // //             },
// // // //             {
// // // //               title: "Media Manager",
// // // //               desc: "Upload and manage assets easily.",
// // // //             },
// // // //           ].map((f, i) => (
// // // //             <div
// // // //               key={i}
// // // //               className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:border-blue-500/40 transition"
// // // //             >
// // // //               <h3 className="text-lg font-semibold">{f.title}</h3>
// // // //               <p className="text-zinc-400 text-sm mt-2">
// // // //                 {f.desc}
// // // //               </p>
// // // //             </div>
// // // //           ))}

// // // //         </div>
// // // //       </section>

// // // //       {/* ================= ROLE SECTION ================= */}
// // // //       {user && (
// // // //         <section className="mt-24 px-6 flex justify-center">
// // // //           <div className="bg-black/40 border border-white/10 rounded-2xl p-8 w-full max-w-4xl">

// // // //             <h3 className="text-xl mb-6">
// // // //               Welcome back,{" "}
// // // //               <span className="text-blue-400">{user.name}</span>
// // // //             </h3>

// // // //             <div className="grid md:grid-cols-3 gap-6">

// // // //               <div className="bg-white/5 p-4 rounded">
// // // //                 📄 Manage Content
// // // //               </div>

// // // //               {(isAdmin || isEditor) && (
// // // //                 <div className="bg-white/5 p-4 rounded">
// // // //                   ✏️ Edit Pages
// // // //                 </div>
// // // //               )}

// // // //               {isAdmin && (
// // // //                 <div className="bg-white/5 p-4 rounded">
// // // //                   👥 Manage Users
// // // //                 </div>
// // // //               )}

// // // //             </div>
// // // //           </div>
// // // //         </section>
// // // //       )}

// // // //       {/* ================= FINAL CTA ================= */}
// // // //       {!user && (
// // // //         <section className="mt-28 text-center px-6">
// // // //           <h2 className="text-3xl font-bold">
// // // //             Ready to build your CMS?
// // // //           </h2>

// // // //           <Link
// // // //             href="/signup"
// // // //             className="inline-block mt-6 bg-blue-500 px-8 py-4 rounded-xl"
// // // //           >
// // // //             Get Started Now
// // // //           </Link>
// // // //         </section>
// // // //       )}

// // // //       {/* ================= FOOTER ================= */}
// // // //       <footer className="text-center text-zinc-500 mt-32 pb-10 text-sm">
// // // //         © 2026 CMS Pro — Built for creators & teams
// // // //       </footer>

// // // //     </div>
// // // //   );
// // // // }



// // // "use client";

// // // import Link from "next/link";
// // // import { motion } from "framer-motion";
// // // import { useAuth } from "@/hooks/useAuth";

// // // export default function Home() {
// // //   const { user, loading } = useAuth();

// // //   if (loading) return null;

// // //   return (
// // //     <div className="min-h-screen bg-black text-white">

// // //       {/* ================= NAVBAR ================= */}
// // //       <header className="border-b border-white/10">
// // //         <div className="max-w-6xl mx-auto px-6 py-5 flex justify-between items-center">

// // //           <h1 className="font-semibold text-lg">CMS Pro</h1>

// // //           <nav className="flex items-center gap-6 text-sm text-zinc-400">
// // //             <Link href="#">Docs</Link>
// // //             <Link href="#">Pricing</Link>
// // //             <Link href="#">Github</Link>

// // //             {user ? (
// // //               <Link
// // //                 href="/dashboard"
// // //                 className="bg-white text-black px-4 py-2 rounded-md"
// // //               >
// // //                 Dashboard
// // //               </Link>
// // //             ) : (
// // //               <Link
// // //                 href="/signup"
// // //                 className="bg-white text-black px-4 py-2 rounded-md"
// // //               >
// // //                 Sign Up
// // //               </Link>
// // //             )}
// // //           </nav>
// // //         </div>
// // //       </header>

// // //       {/* ================= HERO ================= */}
// // //       <section className="text-center px-6 mt-24">

// // //         <motion.h1
// // //           initial={{ opacity: 0, y: 30 }}
// // //           animate={{ opacity: 1, y: 0 }}
// // //           className="text-5xl md:text-7xl font-bold leading-tight tracking-tight"
// // //         >
// // //           The CMS built for <br />
// // //           <span className="text-zinc-400">modern teams</span>
// // //         </motion.h1>

// // //         <p className="text-zinc-500 mt-6 max-w-xl mx-auto text-lg">
// // //           Manage content, teams, and APIs in one place.  
// // //           Built for developers. Designed for speed.
// // //         </p>

// // //         <div className="flex justify-center gap-4 mt-8">
// // //           <Link
// // //             href="/signup"
// // //             className="bg-white text-black px-6 py-3 rounded-md"
// // //           >
// // //             Start Building
// // //           </Link>

// // //           <Link
// // //             href="/docs"
// // //             className="border border-white/20 px-6 py-3 rounded-md"
// // //           >
// // //             Documentation
// // //           </Link>
// // //         </div>
// // //       </section>

// // //       {/* ================= PRODUCT PREVIEW ================= */}
// // //       <section className="mt-20 px-6 flex justify-center">
// // //         <div className="w-full max-w-6xl border border-white/10 rounded-xl overflow-hidden">

// // //           <div className="bg-zinc-900 px-4 py-2 text-xs text-zinc-400 border-b border-white/10">
// // //             dashboard.cmspro.app
// // //           </div>

// // //           <div className="p-6 bg-black grid grid-cols-3 gap-4">

// // //             <div className="bg-zinc-900 p-4 rounded-lg">
// // //               📄 Pages
// // //             </div>

// // //             <div className="bg-zinc-900 p-4 rounded-lg">
// // //               👥 Users
// // //             </div>

// // //             <div className="bg-zinc-900 p-4 rounded-lg">
// // //               ⚙️ Settings
// // //             </div>

// // //           </div>
// // //         </div>
// // //       </section>

// // //       {/* ================= FEATURES ================= */}
// // //       <section className="mt-28 px-6 max-w-6xl mx-auto">

// // //         <div className="grid md:grid-cols-3 gap-10">

// // //           <div>
// // //             <h3 className="font-semibold text-lg">API-first</h3>
// // //             <p className="text-zinc-500 mt-2 text-sm">
// // //               Deliver content anywhere using powerful APIs.
// // //             </p>
// // //           </div>

// // //           <div>
// // //             <h3 className="font-semibold text-lg">Built for teams</h3>
// // //             <p className="text-zinc-500 mt-2 text-sm">
// // //               Role-based access and collaboration tools.
// // //             </p>
// // //           </div>

// // //           <div>
// // //             <h3 className="font-semibold text-lg">Lightning fast</h3>
// // //             <p className="text-zinc-500 mt-2 text-sm">
// // //               Optimized for performance and scalability.
// // //             </p>
// // //           </div>

// // //         </div>
// // //       </section>

// // //       {/* ================= CODE SECTION ================= */}
// // //       <section className="mt-32 px-6 max-w-6xl mx-auto">

// // //         <div className="grid md:grid-cols-2 gap-10 items-center">

// // //           <div>
// // //             <h2 className="text-3xl font-bold">
// // //               Simple API. Powerful control.
// // //             </h2>

// // //             <p className="text-zinc-500 mt-4">
// // //               Fetch your content anywhere with a clean API.
// // //             </p>
// // //           </div>

// // //           <div className="bg-zinc-900 p-6 rounded-xl text-sm text-zinc-300 font-mono">
// // //             GET /api/pages <br />
// // //             Authorization: Bearer token <br /><br />

// // //             {`{
// // //   "title": "Hello World",
// // //   "content": "This is your CMS"
// // // }`}
// // //           </div>

// // //         </div>
// // //       </section>

// // //       {/* ================= CTA ================= */}
// // //       <section className="mt-32 text-center px-6">

// // //         <h2 className="text-3xl font-bold">
// // //           Start building today
// // //         </h2>

// // //         <p className="text-zinc-500 mt-4">
// // //           Free to get started. Scale when you grow.
// // //         </p>

// // //         <Link
// // //           href="/signup"
// // //           className="inline-block mt-6 bg-white text-black px-6 py-3 rounded-md"
// // //         >
// // //           Get Started
// // //         </Link>
// // //       </section>

// // //       {/* ================= FOOTER ================= */}
// // //       <footer className="mt-32 border-t border-white/10 py-10 text-center text-zinc-500 text-sm">
// // //         © 2026 CMS Pro
// // //       </footer>

// // //     </div>
// // //   );
// // // }



// // "use client";

// // import Link from "next/link";
// // import { motion } from "framer-motion";
// // import { useAuth } from "@/hooks/useAuth";

// // export default function Home() {
// //   const { user, loading } = useAuth();

// //   if (loading) return null;

// //   return (
// //     <div className="min-h-screen bg-[#02040A] text-white">

// //       {/* ================= NAV ================= */}
// //       <header className="border-b border-white/10">
// //         <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
// //           <h1 className="text-lg font-semibold tracking-wide">
// //             CMS<span className="text-blue-400">.CORE</span>
// //           </h1>

// //           <div className="flex items-center gap-6 text-sm text-zinc-400">
// //             <Link href="/pages">Content</Link>
// //             <Link href="/media">Media</Link>

// //             {user ? (
// //               <Link
// //                 href="/dashboard"
// //                 className="bg-white text-black px-4 py-2 rounded"
// //               >
// //                 Dashboard
// //               </Link>
// //             ) : (
// //               <Link
// //                 href="/signup"
// //                 className="bg-white text-black px-4 py-2 rounded"
// //               >
// //                 Start
// //               </Link>
// //             )}
// //           </div>
// //         </div>
// //       </header>

// //       {/* ================= HERO ================= */}
// //       <section className="px-6 mt-28 max-w-6xl mx-auto">

// //         <motion.h1
// //           initial={{ opacity: 0, y: 40 }}
// //           animate={{ opacity: 1, y: 0 }}
// //           className="text-5xl md:text-7xl font-bold leading-tight"
// //         >
// //           Control your <br />
// //           <span className="text-blue-400">content system</span>
// //         </motion.h1>

// //         <p className="text-zinc-400 mt-6 max-w-xl text-lg">
// //           Not just a CMS. A structured engine to manage pages, teams,
// //           and data across your entire platform.
// //         </p>

// //         <div className="flex gap-4 mt-8">
// //           <Link
// //             href="/signup"
// //             className="bg-blue-500 px-6 py-3 rounded"
// //           >
// //             Build Now
// //           </Link>

// //           <Link
// //             href="/dashboard"
// //             className="border border-white/20 px-6 py-3 rounded"
// //           >
// //             Live Demo
// //           </Link>
// //         </div>
// //       </section>

// //       {/* ================= SYSTEM VISUAL ================= */}
// //       <section className="mt-24 px-6 max-w-6xl mx-auto">

// //         <div className="grid md:grid-cols-3 gap-6">

// //           <div className="bg-white/5 border border-white/10 p-6 rounded-xl">
// //             <p className="text-sm text-zinc-500">CONTENT</p>
// //             <h3 className="text-xl mt-2">Pages</h3>
// //             <p className="text-xs text-zinc-400 mt-2">
// //               Create, edit, publish
// //             </p>
// //           </div>

// //           <div className="bg-white/5 border border-white/10 p-6 rounded-xl">
// //             <p className="text-sm text-zinc-500">STRUCTURE</p>
// //             <h3 className="text-xl mt-2">Teams</h3>
// //             <p className="text-xs text-zinc-400 mt-2">
// //               Roles & permissions
// //             </p>
// //           </div>

// //           <div className="bg-white/5 border border-white/10 p-6 rounded-xl">
// //             <p className="text-sm text-zinc-500">SYSTEM</p>
// //             <h3 className="text-xl mt-2">API</h3>
// //             <p className="text-xs text-zinc-400 mt-2">
// //               Deliver anywhere
// //             </p>
// //           </div>

// //         </div>

// //       </section>

// //       {/* ================= FLOW ================= */}
// //       <section className="mt-32 px-6 max-w-6xl mx-auto">

// //         <h2 className="text-3xl font-bold mb-10">
// //           How it works
// //         </h2>

// //         <div className="grid md:grid-cols-3 gap-8 text-sm">

// //           <div>
// //             <span className="text-blue-400">01</span>
// //             <h3 className="mt-2 font-semibold">Create Content</h3>
// //             <p className="text-zinc-400 mt-2">
// //               Build pages and structure your data.
// //             </p>
// //           </div>

// //           <div>
// //             <span className="text-blue-400">02</span>
// //             <h3 className="mt-2 font-semibold">Manage Access</h3>
// //             <p className="text-zinc-400 mt-2">
// //               Assign roles and control permissions.
// //             </p>
// //           </div>

// //           <div>
// //             <span className="text-blue-400">03</span>
// //             <h3 className="mt-2 font-semibold">Deliver Anywhere</h3>
// //             <p className="text-zinc-400 mt-2">
// //               Use APIs to power any frontend.
// //             </p>
// //           </div>

// //         </div>

// //       </section>

// //       {/* ================= LIVE STATE ================= */}
// //       {user && (
// //         <section className="mt-32 px-6 max-w-5xl mx-auto">

// //           <div className="bg-white/5 border border-white/10 p-8 rounded-xl">

// //             <h3 className="text-lg mb-6">
// //               System Status
// //             </h3>

// //             <div className="grid grid-cols-3 gap-6 text-center">

// //               <div>
// //                 <p className="text-zinc-500 text-xs">USER</p>
// //                 <h4 className="mt-1">{user.name}</h4>
// //               </div>

// //               <div>
// //                 <p className="text-zinc-500 text-xs">ROLE</p>
// //                 <h4 className="mt-1 text-blue-400">
// //                   {user.role}
// //                 </h4>
// //               </div>

// //               <div>
// //                 <p className="text-zinc-500 text-xs">STATE</p>
// //                 <h4 className="mt-1 text-green-400">
// //                   ACTIVE
// //                 </h4>
// //               </div>

// //             </div>

// //           </div>

// //         </section>
// //       )}

// //       {/* ================= CTA ================= */}
// //       <section className="mt-32 text-center px-6">

// //         <h2 className="text-3xl font-bold">
// //           Build your CMS system
// //         </h2>

// //         <p className="text-zinc-400 mt-4">
// //           Start simple. Scale without limits.
// //         </p>

// //         <Link
// //           href="/signup"
// //           className="inline-block mt-6 bg-white text-black px-6 py-3 rounded"
// //         >
// //           Get Started
// //         </Link>
// //       </section>

// //       {/* ================= FOOTER ================= */}
// //       <footer className="mt-32 border-t border-white/10 py-10 text-center text-zinc-500 text-sm">
// //         CMS.CORE © 2026
// //       </footer>

// //     </div>
// //   );
// // }




// <header className="border-b border-white/10 backdrop-blur-xl bg-black/40 sticky top-0 z-50">
//   <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

//     {/* LOGO */}
//     <h1 className="text-lg font-semibold tracking-wide">
//       CMS<span className="text-blue-400">.CORE</span>
//     </h1>

//     {/* RIGHT SIDE */}
//     <div className="flex items-center gap-6 text-sm">

//       <Link href="/pages" className="text-zinc-400 hover:text-white">
//         Content
//       </Link>

//       <Link href="/media" className="text-zinc-400 hover:text-white">
//         Media
//       </Link>

//       {/* ================= USER SECTION ================= */}
//       {user ? (
//         <div className="relative group">

//           {/* USER BUTTON */}
//           <div className="flex items-center gap-3 cursor-pointer bg-white/5 border border-white/10 px-3 py-2 rounded-lg hover:bg-white/10 transition">

//             {/* AVATAR */}
//             <div className="w-8 h-8 flex items-center justify-center rounded-full bg-blue-500 text-sm font-bold">
//               {user.name?.charAt(0).toUpperCase()}
//             </div>

//             {/* NAME + ROLE */}
//             <div className="text-left leading-tight">
//               <p className="text-sm">{user.name}</p>
//               <span className="text-xs text-blue-400 capitalize">
//                 {user.role}
//               </span>
//             </div>

//           </div>

//           {/* DROPDOWN */}
//           <div className="absolute right-0 mt-3 w-48 bg-[#0B0F1A] border border-white/10 rounded-xl shadow-xl opacity-0 group-hover:opacity-100 transition pointer-events-none group-hover:pointer-events-auto">

//             <Link
//               href="/dashboard"
//               className="block px-4 py-2 hover:bg-white/10"
//             >
//               Dashboard
//             </Link>

//             <Link
//               href="/pages"
//               className="block px-4 py-2 hover:bg-white/10"
//             >
//               Pages
//             </Link>

//             <Link
//               href="/media"
//               className="block px-4 py-2 hover:bg-white/10"
//             >
//               Media
//             </Link>

//             <div className="border-t border-white/10 my-1"></div>

//             <button
//               onClick={() => {
//                 localStorage.clear();
//                 window.location.href = "/login";
//               }}
//               className="w-full text-left px-4 py-2 text-red-400 hover:bg-red-500/10"
//             >
//               Logout
//             </button>
//           </div>

//         </div>
//       ) : (
//         <Link
//           href="/signup"
//           className="bg-white text-black px-4 py-2 rounded hover:opacity-90"
//         >
//           Start
//         </Link>
//       )}

//     </div>
//   </div>
// </header>




"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useAuth } from "@/hooks/useAuth";

export default function Home() {
  const { user, loading, logout } = useAuth();

  if (loading) return null;

  const roleColor =
    user?.role === "admin"
      ? "text-yellow-400"
      : user?.role === "editor"
      ? "text-blue-400"
      : "text-zinc-400";

  return (
    <div className="min-h-screen bg-[#02040A] text-white">

      {/* ================= NAVBAR ================= */}
      <header className="border-b border-white/10 backdrop-blur-xl bg-black/40 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

          {/* LOGO */}
          <h1 className="text-lg font-semibold tracking-wide">
            CMS<span className="text-blue-400">.CORE</span>
          </h1>

          {/* NAV LINKS */}
          <div className="flex items-center gap-6 text-sm">

            <Link href="/pages" className="text-zinc-400 hover:text-white">
              Content
            </Link>

            <Link href="/media" className="text-zinc-400 hover:text-white">
              Media
            </Link>

            {/* ================= USER ================= */}
            {user ? (
              <div className="relative group">

                {/* USER BUTTON */}
                <div className="flex items-center gap-3 cursor-pointer bg-white/5 border border-white/10 px-3 py-2 rounded-lg hover:bg-white/10 transition">

                  {/* AVATAR */}
                  <div className="w-8 h-8 flex items-center justify-center rounded-full bg-blue-500 text-sm font-bold">
                    {user.name?.charAt(0).toUpperCase()}
                  </div>

                  {/* NAME + ROLE */}
                  <div className="text-left leading-tight">
                    <p className="text-sm">{user.name}</p>
                    <span className={`text-xs capitalize ${roleColor}`}>
                      {user.role}
                    </span>
                  </div>
                </div>

                {/* DROPDOWN */}
                <div className="absolute right-0 mt-3 w-48 bg-[#0B0F1A] border border-white/10 rounded-xl shadow-xl opacity-0 group-hover:opacity-100 transition pointer-events-none group-hover:pointer-events-auto">

                  <Link href="/dashboard" className="block px-4 py-2 hover:bg-white/10">
                    Dashboard
                  </Link>

                  <Link href="/pages" className="block px-4 py-2 hover:bg-white/10">
                    Pages
                  </Link>

                  <Link href="/media" className="block px-4 py-2 hover:bg-white/10">
                    Media
                  </Link>

                  <div className="border-t border-white/10 my-1"></div>

                  <button
                    onClick={logout}
                    className="w-full text-left px-4 py-2 text-red-400 hover:bg-red-500/10"
                  >
                    Logout
                  </button>
                </div>

              </div>
            ) : (
              <Link
                href="/signup"
                className="bg-white text-black px-4 py-2 rounded hover:opacity-90"
              >
                Start
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* ================= HERO ================= */}
      <section className="px-6 mt-28 max-w-6xl mx-auto">

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-bold leading-tight"
        >
          Control your <br />
          <span className="text-blue-400">content system</span>
        </motion.h1>

        <p className="text-zinc-400 mt-6 max-w-xl text-lg">
          A structured CMS platform to manage pages, teams, and APIs
          across your entire system.
        </p>

        <div className="flex gap-4 mt-8 flex-wrap">

          {!user && (
            <>
              <Link href="/signup" className="bg-blue-500 px-6 py-3 rounded">
                Build Now
              </Link>

              <Link href="/login" className="border border-white/20 px-6 py-3 rounded">
                Login
              </Link>
            </>
          )}

          {user && (
            <>
              <Link href="/dashboard" className="bg-blue-500 px-6 py-3 rounded">
                Dashboard
              </Link>

              {(user.role === "admin" || user.role === "editor") && (
                <Link href="/pages/new" className="bg-purple-500 px-6 py-3 rounded">
                  Create Page
                </Link>
              )}
            </>
          )}
        </div>
      </section>

      {/* ================= FEATURES ================= */}
      <section className="mt-24 px-6 max-w-6xl mx-auto">

        <div className="grid md:grid-cols-3 gap-6">

          {[
            { title: "Pages", desc: "Create, edit, publish content" },
            { title: "Teams", desc: "Role-based access control" },
            { title: "API", desc: "Deliver content anywhere" },
          ].map((item, i) => (
            <div key={i} className="bg-white/5 border border-white/10 p-6 rounded-xl">
              <p className="text-sm text-zinc-500">{item.title.toUpperCase()}</p>
              <h3 className="text-xl mt-2">{item.title}</h3>
              <p className="text-xs text-zinc-400 mt-2">{item.desc}</p>
            </div>
          ))}

        </div>
      </section>

      {/* ================= USER STATUS ================= */}
      {user && (
        <section className="mt-28 px-6 max-w-5xl mx-auto">

          <div className="bg-white/5 border border-white/10 p-8 rounded-xl">

            <h3 className="text-lg mb-6">System Status</h3>

            <div className="grid grid-cols-3 gap-6 text-center">

              <div>
                <p className="text-zinc-500 text-xs">USER</p>
                <h4>{user.name}</h4>
              </div>

              <div>
                <p className="text-zinc-500 text-xs">ROLE</p>
                <h4 className={roleColor}>{user.role}</h4>
              </div>

              <div>
                <p className="text-zinc-500 text-xs">STATE</p>
                <h4 className="text-green-400">ACTIVE</h4>
              </div>

            </div>

          </div>

        </section>
      )}

      {/* ================= CTA ================= */}
      <section className="mt-32 text-center px-6">

        <h2 className="text-3xl font-bold">
          Build your CMS system
        </h2>

        <p className="text-zinc-400 mt-4">
          Start simple. Scale without limits.
        </p>

        <Link
          href="/signup"
          className="inline-block mt-6 bg-white text-black px-6 py-3 rounded"
        >
          Get Started
        </Link>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="mt-32 border-t border-white/10 py-10 text-center text-zinc-500 text-sm">
        CMS.CORE © 2026
      </footer>

    </div>
  );
}