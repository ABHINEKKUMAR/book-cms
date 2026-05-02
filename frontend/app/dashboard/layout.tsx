// // // "use client";

// // // import Link from "next/link";

// // // export default function DashboardLayout({ children }: any) {
// // //   return (
// // //     <div className="flex min-h-screen bg-[#02040A] text-white">

// // //       {/* SIDEBAR */}
// // //       <aside className="w-64 bg-black border-r border-white/10 p-6 space-y-6">
// // //         <h1 className="text-xl font-bold">⚡ CMS Pro</h1>

// // //         <nav className="space-y-3 text-sm">
// // //           <Link href="/dashboard" className="block hover:text-blue-400">
// // //             Dashboard
// // //           </Link>
// // //           <Link href="/pages" className="block hover:text-blue-400">
// // //             Pages
// // //           </Link>
// // //           <Link href="/pages/new" className="block hover:text-blue-400">
// // //             Create Page
// // //           </Link>
// // //         </nav>
// // //       </aside>

// // //       {/* MAIN */}
// // //       <main className="flex-1 p-8">
// // //         {children}
// // //       </main>
// // //     </div>
// // //   );
// // // }



// // "use client";

// // import Link from "next/link";
// // import { usePathname, useRouter } from "next/navigation";
// // import AuthGuard from "../../components/AuthGuard";

// // export default function DashboardLayout({ children }: any) {
// //   const pathname = usePathname();
// //   const router = useRouter();

// //   const menu = [
// //     { name: "Dashboard", href: "/dashboard" },
// //     { name: "Pages", href: "/pages" },
// //     { name: "Create Page", href: "/pages/new" },
// //     { name: "Media", href: "/media" },
// //   ];

// //   const handleLogout = () => {
// //     localStorage.clear();
// //     router.push("/login");
// //   };

// //   return (
// //     <AuthGuard>
// //       <div className="flex min-h-screen bg-[#02040A] text-white">

// //         {/* ================= SIDEBAR ================= */}
// //         <aside className="w-64 bg-black border-r border-white/10 p-6 flex flex-col justify-between">

// //           <div>
// //             <h1 className="text-xl font-bold mb-8">⚡ CMS Pro</h1>

// //             <nav className="space-y-2 text-sm">
// //               {menu.map((item) => (
// //                 <Link
// //                   key={item.href}
// //                   href={item.href}
// //                   className={`block px-3 py-2 rounded transition ${
// //                     pathname === item.href
// //                       ? "bg-blue-500 text-white"
// //                       : "hover:bg-white/10 text-zinc-300"
// //                   }`}
// //                 >
// //                   {item.name}
// //                 </Link>
// //               ))}
// //             </nav>
// //           </div>

// //           {/* LOGOUT */}
// //           <button
// //             onClick={handleLogout}
// //             className="text-red-400 hover:text-red-500 text-sm"
// //           >
// //             Logout
// //           </button>
// //         </aside>

// //         {/* ================= MAIN ================= */}
// //         <div className="flex-1 flex flex-col">

// //           {/* TOP BAR */}
// //           <header className="h-16 border-b border-white/10 flex items-center justify-between px-6 bg-black/40 backdrop-blur">
// //             <h2 className="text-lg font-semibold capitalize">
// //               {pathname.replace("/", "") || "dashboard"}
// //             </h2>

// //             <div className="text-sm text-zinc-400">
// //               Welcome back 👋
// //             </div>
// //           </header>

// //           {/* CONTENT */}
// //           <main className="flex-1 p-8 overflow-y-auto">
// //             {children}
// //           </main>

// //         </div>
// //       </div>
// //     </AuthGuard>
// //   );
// // }


// "use client";

// import Link from "next/link";
// import { usePathname, useRouter } from "next/navigation";
// import AuthGuard from "../../components/AuthGuard";

// export default function DashboardLayout({ children }: any) {
//   const pathname = usePathname();
//   const router = useRouter();

//   const menu = [
//     { name: "Dashboard", href: "/dashboard" },
//     { name: "Pages", href: "/pages" },
//     { name: "Create Page", href: "/pages/new" },
//     { name: "Media", href: "/media" },
//   ];

//   const handleLogout = () => {
//     localStorage.clear();
//     router.push("/login");
//   };

//   return (
//     <AuthGuard>
//       <div className="flex min-h-screen bg-gradient-to-br from-[#05070F] via-[#060A14] to-[#02040A] text-white">

//         {/* ================= SIDEBAR ================= */}
//         <aside className="w-64 border-r border-white/10 bg-black/40 backdrop-blur-xl flex flex-col justify-between">

//           {/* TOP SECTION */}
//           <div className="p-6">
//             <h1 className="text-xl font-bold tracking-wide bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
//               ⚡ CMS Pro
//             </h1>

//             <p className="text-xs text-zinc-500 mt-1 mb-8">
//               Content Management System
//             </p>

//             <nav className="space-y-1">
//               {menu.map((item) => {
//                 const active = pathname === item.href;

//                 return (
//                   <Link
//                     key={item.href}
//                     href={item.href}
//                     className={`relative flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all duration-200
//                       ${
//                         active
//                           ? "bg-white/10 text-white"
//                           : "text-zinc-400 hover:text-white hover:bg-white/5"
//                       }`}
//                   >
//                     {/* Active indicator */}
//                     {active && (
//                       <span className="absolute left-0 top-2 bottom-2 w-1 bg-blue-500 rounded-r-full" />
//                     )}

//                     <span className="ml-1">{item.name}</span>
//                   </Link>
//                 );
//               })}
//             </nav>
//           </div>

//           {/* LOGOUT SECTION */}
//           <div className="p-6 border-t border-white/10">
//             <button
//               onClick={handleLogout}
//               className="w-full py-2 px-3 rounded-lg text-sm font-medium text-red-400 hover:text-red-300 hover:bg-red-500/10 transition"
//             >
//               ⎋ Logout
//             </button>
//           </div>
//         </aside>

//         {/* ================= MAIN ================= */}
//         <div className="flex-1 flex flex-col">

//           {/* TOP BAR */}
//           <header className="h-16 border-b border-white/10 bg-black/30 backdrop-blur-md flex items-center justify-between px-6">

//             <h2 className="text-base font-medium text-zinc-200 capitalize tracking-wide">
//               {pathname.replace("/", "") || "dashboard"}
//             </h2>

//             <div className="flex items-center gap-3 text-xs text-zinc-400">
//               <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
//               System Online
//             </div>

//           </header>

//           {/* CONTENT */}
//           <main className="flex-1 p-8 overflow-y-auto">
//             {children}
//           </main>

//         </div>
//       </div>
//     </AuthGuard>
//   );
// }


"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import AuthGuard from "../../components/AuthGuard";

export default function DashboardLayout({ children }: any) {
  const pathname = usePathname();
  const router = useRouter();

  const menu = [
    {
      title: "MAIN",
      items: [
        { name: "Dashboard", href: "/dashboard" },
      ],
    },
    {
      title: "CONTENT",
      items: [
        { name: "Pages", href: "/pages" },
        { name: "Create Page", href: "/pages/new" },
        { name: "Media", href: "/media" },
      ],
    },
  ];

  const handleLogout = () => {
    localStorage.clear();
    router.push("/login");
  };

  return (
    <AuthGuard>
      <div className="flex min-h-screen bg-gradient-to-br from-[#05070F] via-[#060A14] to-[#02040A] text-white">

        {/* ================= SIDEBAR ================= */}
        <aside className="w-64 bg-black/30 border-r border-white/10 backdrop-blur-xl flex flex-col justify-between">

          {/* TOP */}
          <div className="p-6">

            {/* BRAND */}
            <div className="mb-10">
              <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                ⚡ CMS Pro
              </h1>
              <p className="text-xs text-zinc-500 mt-1">
                Headless Content System
              </p>
            </div>

            {/* NAV */}
            <div className="space-y-6">

              {menu.map((group, i) => (
                <div key={i} className="space-y-2">

                  <p className="text-[10px] tracking-widest text-zinc-600">
                    {group.title}
                  </p>

                  {group.items.map((item) => {
                    const active = pathname === item.href;

                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={`relative flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition
                          ${
                            active
                              ? "bg-white/10 text-white shadow-md"
                              : "text-zinc-400 hover:text-white hover:bg-white/5"
                          }`}
                      >

                        {/* ACTIVE BAR */}
                        {active && (
                          <span className="absolute left-0 top-2 bottom-2 w-[3px] bg-blue-500 rounded-r-full" />
                        )}

                        <span>{item.name}</span>

                      </Link>
                    );
                  })}

                </div>
              ))}

            </div>

          </div>

          {/* BOTTOM */}
          <div className="p-6 border-t border-white/10">

            <button
              onClick={handleLogout}
              className="w-full py-2 px-3 rounded-lg text-sm font-medium text-red-400 hover:bg-red-500/10 transition"
            >
              ⎋ Logout
            </button>

          </div>

        </aside>

        {/* ================= MAIN ================= */}
        <div className="flex-1 flex flex-col">

          {/* TOP BAR */}
          <header className="h-16 border-b border-white/10 bg-black/20 backdrop-blur-md flex items-center justify-between px-6">

            {/* PAGE TITLE */}
            <h2 className="text-sm font-medium text-zinc-300 capitalize tracking-wide">
              {pathname === "/" ? "dashboard" : pathname.replace("/", "")}
            </h2>

            {/* STATUS */}
            <div className="flex items-center gap-2 text-xs text-zinc-400">

              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>

              <span>System Online</span>

            </div>

          </header>

          {/* CONTENT */}
          <main className="flex-1 p-8 overflow-y-auto">
            {children}
          </main>

        </div>

      </div>
    </AuthGuard>
  );
}