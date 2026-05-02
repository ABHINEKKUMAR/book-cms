// // // // // "use client";

// // // // // export default function Pages() {
// // // // //   return (
// // // // //     <div className="text-white p-10">
// // // // //       <h1>Pages Working ✅</h1>
// // // // //     </div>
// // // // //   );
// // // // // }



// // // // "use client";

// // // // import { useEffect, useState } from "react";
// // // // import { getPages } from "@/services/api";
// // // // import Link from "next/link";

// // // // export default function Pages() {
// // // //   const [pages, setPages] = useState([]);

// // // //   useEffect(() => {
// // // //     load();
// // // //   }, []);

// // // //   const load = async () => {
// // // //     const res = await getPages();
// // // //     setPages(res);
// // // //   };

// // // //   return (
// // // //     <div className="p-10 text-white">
// // // //       <h1 className="text-3xl mb-6">All Pages</h1>

// // // //       {pages.map((p: any) => (
// // // //         <div key={p.id} className="mb-4 border p-4">
// // // //           <h2>{p.title}</h2>
// // // //           <p>{p.slug}</p>

// // // //           <Link href={`/pages/${p.slug}`} className="text-blue-400">
// // // //             View
// // // //           </Link>
// // // //         </div>
// // // //       ))}
// // // //     </div>
// // // //   );
// // // // }



// // // "use client";

// // // import { useEffect, useState } from "react";
// // // import Link from "next/link";
// // // import {
// // //   getPages,
// // //   deletePage,
// // // } from "@/services/api";

// // // export default function PagesList() {
// // //   const [pages, setPages] = useState<any[]>([]);
// // //   const [loading, setLoading] = useState(true);

// // //   useEffect(() => {
// // //     load();
// // //   }, []);

// // //   const load = async () => {
// // //     const res = await getPages();
// // //     if (!res.error) setPages(res);
// // //     setLoading(false);
// // //   };

// // //   const handleDelete = async (id: string) => {
// // //     const confirmDelete = confirm("Delete this page?");
// // //     if (!confirmDelete) return;

// // //     const res = await deletePage(id);

// // //     if (!res.error) {
// // //       setPages(pages.filter((p) => p.id !== id));
// // //     } else {
// // //       alert(res.error);
// // //     }
// // //   };

// // //   if (loading)
// // //     return <p className="text-white p-10">Loading...</p>;

// // //   return (
// // //     <div className="min-h-screen bg-[#02040A] text-white p-10">
// // //       <div className="flex justify-between mb-6">
// // //         <h1 className="text-3xl font-bold">Pages</h1>

// // //         <Link
// // //           href="/pages/new"
// // //           className="bg-blue-500 px-4 py-2 rounded"
// // //         >
// // //           + New Page
// // //         </Link>
// // //       </div>

// // //       <div className="overflow-x-auto">
// // //         <table className="w-full border border-white/10">
// // //           <thead className="bg-white/10">
// // //             <tr>
// // //               <th className="p-3 text-left">Title</th>
// // //               <th>Status</th>
// // //               <th>Slug</th>
// // //               <th>Actions</th>
// // //             </tr>
// // //           </thead>

// // //           <tbody>
// // //             {pages.map((p) => (
// // //               <tr
// // //                 key={p.id}
// // //                 className="border-t border-white/10"
// // //               >
// // //                 <td className="p-3">{p.title}</td>

// // //                 <td>
// // //                   <span
// // //                     className={`px-2 py-1 rounded text-sm ${
// // //                       p.status === "published"
// // //                         ? "bg-green-600"
// // //                         : "bg-yellow-600"
// // //                     }`}
// // //                   >
// // //                     {p.status}
// // //                   </span>
// // //                 </td>

// // //                 <td>{p.slug}</td>

// // //                 <td className="space-x-2">
// // //                   {/* 👁 View */}
// // //                   <a
// // //                     href={`/${p.slug}`}
// // //                     target="_blank"
// // //                     className="text-blue-400"
// // //                   >
// // //                     View
// // //                   </a>

// // //                   {/* ✏ Edit */}
// // //                   <Link
// // //                     href={`/pages/edit/${p.id}`}
// // //                     className="text-yellow-400"
// // //                   >
// // //                     Edit
// // //                   </Link>

// // //                   {/* ❌ Delete */}
// // //                   <button
// // //                     onClick={() => handleDelete(p.id)}
// // //                     className="text-red-400"
// // //                   >
// // //                     Delete
// // //                   </button>
// // //                 </td>
// // //               </tr>
// // //             ))}
// // //           </tbody>
// // //         </table>
// // //       </div>
// // //     </div>
// // //   );
// // // }


// // "use client";

// // import { useEffect, useState } from "react";
// // import Link from "next/link";
// // import { getPages, deletePage } from "@/services/api";

// // export default function PagesList() {
// //   const [pages, setPages] = useState<any[]>([]);
// //   const [loading, setLoading] = useState(true);

// //   useEffect(() => {
// //     loadPages();
// //   }, []);

// //   const loadPages = async () => {
// //     setLoading(true);
// //     const res = await getPages();

// //     if (!res.error) {
// //       setPages(res);
// //     }

// //     setLoading(false);
// //   };

// //   const handleDelete = async (id: string) => {
// //     const confirmDelete = confirm("Are you sure you want to delete this page?");
// //     if (!confirmDelete) return;

// //     const res = await deletePage(id);

// //     if (!res.error) {
// //       loadPages(); // refresh
// //     } else {
// //       alert(res.error);
// //     }
// //   };

// //   if (loading) {
// //     return <p className="text-white p-10">Loading pages...</p>;
// //   }

// //   return (
// //     <div className="min-h-screen bg-[#02040A] text-white p-10">

// //       {/* HEADER */}
// //       <div className="flex justify-between items-center mb-8">
// //         <h1 className="text-3xl font-bold">Pages</h1>

// //         <Link
// //           href="/pages/new"
// //           className="bg-blue-500 px-5 py-2 rounded hover:bg-blue-600"
// //         >
// //           + New Page
// //         </Link>
// //       </div>

// //       {/* EMPTY STATE */}
// //       {pages.length === 0 ? (
// //         <div className="text-center mt-20 text-zinc-400">
// //           No pages created yet.
// //         </div>
// //       ) : (
// //         <div className="overflow-x-auto">

// //           {/* TABLE */}
// //           <table className="w-full border border-white/10 rounded-lg overflow-hidden">
// //             <thead className="bg-white/10 text-left">
// //               <tr>
// //                 <th className="p-3">Title</th>
// //                 <th>Slug</th>
// //                 <th>Status</th>
// //                 <th>Created</th>
// //                 <th className="text-right pr-4">Actions</th>
// //               </tr>
// //             </thead>

// //             <tbody>
// //               {pages.map((page) => (
// //                 <tr
// //                   key={page._id}
// //                   className="border-t border-white/10 hover:bg-white/5"
// //                 >
// //                   <td className="p-3 font-medium">{page.title}</td>

// //                   <td className="text-zinc-400">
// //                     /{page.slug}
// //                   </td>

// //                   <td>
// //                     <span
// //                       className={`px-2 py-1 text-xs rounded ${
// //                         page.status === "published"
// //                           ? "bg-green-500/20 text-green-400"
// //                           : "bg-yellow-500/20 text-yellow-400"
// //                       }`}
// //                     >
// //                       {page.status}
// //                     </span>
// //                   </td>

// //                   <td className="text-sm text-zinc-500">
// //                     {new Date(page.createdAt).toLocaleDateString()}
// //                   </td>

// //                   {/* ACTIONS */}
// //                   <td className="text-right pr-4 space-x-3">

// //                     {/* VIEW */}
// //                     <a
// //                       href={`/${page.slug}`}
// //                       target="_blank"
// //                       className="text-blue-400 hover:underline"
// //                     >
// //                       View
// //                     </a>

// //                     {/* EDIT */}
// //                     <Link
// //                       href={`/pages/${page._id}`}
// //                       className="text-yellow-400 hover:underline"
// //                     >
// //                       Edit
// //                     </Link>

// //                     {/* DELETE */}
// //                     <button
// //                       onClick={() => handleDelete(page._id)}
// //                       className="text-red-400 hover:underline"
// //                     >
// //                       Delete
// //                     </button>

// //                   </td>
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
// import { getPages, deletePage, updatePage } from "@/services/api";

// export default function PagesList() {
//   const [pages, setPages] = useState<any[]>([]);
//   const [filtered, setFiltered] = useState<any[]>([]);
//   const [loading, setLoading] = useState(true);

//   const [search, setSearch] = useState("");
//   const [filter, setFilter] = useState("all");

//   useEffect(() => {
//     loadPages();
//   }, []);

//   useEffect(() => {
//     filterPages();
//   }, [search, filter, pages]);

//   const loadPages = async () => {
//     setLoading(true);
//     const res = await getPages();

//     if (!res.error) {
//       setPages(res);
//     }

//     setLoading(false);
//   };

//   // 🔍 FILTER + SEARCH
//   const filterPages = () => {
//     let data = [...pages];

//     if (filter !== "all") {
//       data = data.filter((p) => p.status === filter);
//     }

//     if (search) {
//       data = data.filter((p) =>
//         p.title.toLowerCase().includes(search.toLowerCase())
//       );
//     }

//     setFiltered(data);
//   };

//   // ❌ DELETE
//   const handleDelete = async (id: string) => {
//     if (!confirm("Delete this page?")) return;

//     const res = await deletePage(id);

//     if (!res.error) {
//       setPages(pages.filter((p) => p._id !== id));
//     } else {
//       alert(res.error);
//     }
//   };

//   // 🔄 QUICK STATUS TOGGLE
//   const toggleStatus = async (page: any) => {
//     const newStatus =
//       page.status === "published" ? "draft" : "published";

//     const res = await updatePage(page._id, {
//       ...page,
//       status: newStatus,
//     });

//     if (!res.error) {
//       loadPages();
//     }
//   };

//   if (loading) {
//     return <p className="text-white p-10">Loading pages...</p>;
//   }

//   return (
//     <div className="min-h-screen bg-[#02040A] text-white p-10">

//       {/* HEADER */}
//       <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-8">
//         <h1 className="text-3xl font-bold">Pages</h1>

//         <div className="flex gap-3">
//           <input
//             placeholder="Search pages..."
//             className="bg-black border border-white/20 px-3 py-2 rounded"
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//           />

//           <select
//             className="bg-black border border-white/20 px-3 py-2 rounded"
//             value={filter}
//             onChange={(e) => setFilter(e.target.value)}
//           >
//             <option value="all">All</option>
//             <option value="published">Published</option>
//             <option value="draft">Draft</option>
//           </select>

//           <Link
//             href="/pages/new"
//             className="bg-blue-500 px-5 py-2 rounded hover:bg-blue-600"
//           >
//             + New
//           </Link>
//         </div>
//       </div>

//       {/* EMPTY */}
//       {filtered.length === 0 ? (
//         <div className="text-center mt-20 text-zinc-400">
//           No pages found.
//         </div>
//       ) : (
//         <div className="overflow-x-auto">

//           <table className="w-full border border-white/10 rounded-lg overflow-hidden">
//             <thead className="bg-white/10 text-left">
//               <tr>
//                 <th className="p-3">Title</th>
//                 <th>Slug</th>
//                 <th>Status</th>
//                 <th>Created</th>
//                 <th className="text-right pr-4">Actions</th>
//               </tr>
//             </thead>

//             <tbody>
//               {filtered.map((page) => (
//                 <tr
//                   key={page._id}
//                   className="border-t border-white/10 hover:bg-white/5"
//                 >
//                   <td className="p-3 font-medium">
//                     {page.title}
//                   </td>

//                   <td className="text-zinc-400">
//                     /{page.slug}
//                   </td>

//                   {/* STATUS CLICKABLE */}
//                   <td>
//                     <button
//                       onClick={() => toggleStatus(page)}
//                       className={`px-2 py-1 text-xs rounded ${
//                         page.status === "published"
//                           ? "bg-green-500/20 text-green-400"
//                           : "bg-yellow-500/20 text-yellow-400"
//                       }`}
//                     >
//                       {page.status}
//                     </button>
//                   </td>

//                   <td className="text-sm text-zinc-500">
//                     {new Date(page.createdAt).toLocaleDateString()}
//                   </td>

//                   {/* ACTIONS */}
//                   <td className="text-right pr-4 space-x-3">

//                     <a
//                       href={`/${page.slug}`}
//                       target="_blank"
//                       className="text-blue-400 hover:underline"
//                     >
//                       View
//                     </a>

//                     <Link
//                       href={`/pages/${page._id}`}
//                       className="text-yellow-400 hover:underline"
//                     >
//                       Edit
//                     </Link>

//                     <button
//                       onClick={() => handleDelete(page._id)}
//                       className="text-red-400 hover:underline"
//                     >
//                       Delete
//                     </button>

//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>

//         </div>
//       )}
//     </div>
//   );
// }



"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getPages, deletePage, updatePage } from "@/services/api";

export default function PagesList() {
  const [pages, setPages] = useState<any[]>([]);
  const [filtered, setFiltered] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    loadPages();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [search, filter, pages]);

  const loadPages = async () => {
    setLoading(true);
    const res = await getPages();

    if (!res.error) setPages(res);
    setLoading(false);
  };

  // ================= FILTER =================
  const applyFilters = () => {
    let data = [...pages];

    if (filter !== "all") {
      data = data.filter((p) => p.status === filter);
    }

    if (search.trim()) {
      data = data.filter((p) =>
        p.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    setFiltered(data);
  };

  // ================= DELETE =================
  const handleDelete = async (id: string) => {
    const confirmDelete = confirm(
      "Are you sure you want to delete this page?"
    );
    if (!confirmDelete) return;

    const res = await deletePage(id);

    if (!res.error) {
      setPages((prev) => prev.filter((p) => p._id !== id));
    }
  };

  // ================= STATUS TOGGLE =================
  const toggleStatus = async (page: any) => {
    const newStatus =
      page.status === "published" ? "draft" : "published";

    await updatePage(page._id, {
      ...page,
      status: newStatus,
    });

    loadPages();
  };

  // ================= LOADING =================
  if (loading) {
    return (
      <div className="min-h-screen bg-[#02040A] text-white p-10">
        <div className="max-w-5xl mx-auto space-y-4 animate-pulse">

          <div className="h-10 bg-white/10 rounded w-1/3"></div>
          <div className="h-12 bg-white/10 rounded"></div>
          <div className="h-12 bg-white/10 rounded"></div>
          <div className="h-12 bg-white/10 rounded"></div>

        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#05070F] via-[#060A14] to-[#02040A] text-white p-8">

      {/* ================= HEADER ================= */}
      <div className="max-w-6xl mx-auto">

        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-8">

          <div>
            <h1 className="text-3xl font-bold">Pages</h1>
            <p className="text-sm text-zinc-400">
              Manage all your content
            </p>
          </div>

          {/* FILTER BAR */}
          <div className="flex flex-wrap gap-3 items-center">

            <input
              placeholder="Search pages..."
              className="bg-black/40 border border-white/10 px-3 py-2 rounded-lg focus:border-blue-500 outline-none"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              className="bg-black/40 border border-white/10 px-3 py-2 rounded-lg"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="all">All</option>
              <option value="published">Published</option>
              <option value="draft">Draft</option>
            </select>

            <Link
              href="/pages/new"
              className="bg-gradient-to-r from-blue-500 to-purple-600 px-4 py-2 rounded-lg hover:opacity-90"
            >
              + New Page
            </Link>

          </div>
        </div>

        {/* ================= EMPTY ================= */}
        {filtered.length === 0 ? (
          <div className="text-center mt-20 text-zinc-400">
            No pages found.
          </div>
        ) : (
          <div className="space-y-4">

            {filtered.map((page) => (
              <div
                key={page._id}
                className="group bg-white/5 border border-white/10 rounded-2xl p-5 hover:border-white/20 transition flex flex-col md:flex-row md:items-center md:justify-between gap-4"
              >

                {/* LEFT */}
                <div className="space-y-1">

                  <h2 className="text-lg font-semibold group-hover:text-blue-400 transition">
                    {page.title}
                  </h2>

                  <p className="text-sm text-zinc-500">
                    /{page.slug}
                  </p>

                  <p className="text-xs text-zinc-600">
                    Created:{" "}
                    {new Date(page.createdAt).toLocaleDateString()}
                  </p>

                </div>

                {/* RIGHT */}
                <div className="flex items-center gap-3 flex-wrap">

                  {/* STATUS */}
                  <button
                    onClick={() => toggleStatus(page)}
                    className={`px-3 py-1 rounded-full text-xs font-medium transition ${
                      page.status === "published"
                        ? "bg-green-500/20 text-green-400"
                        : "bg-yellow-500/20 text-yellow-400"
                    }`}
                  >
                    {page.status}
                  </button>

                  {/* ACTIONS */}
                  <a
                    href={`/${page.slug}`}
                    target="_blank"
                    className="text-blue-400 text-sm hover:underline"
                  >
                    View
                  </a>

                  <Link
                    href={`/pages/${page._id}`}
                    className="text-yellow-400 text-sm hover:underline"
                  >
                    Edit
                  </Link>

                  <button
                    onClick={() => handleDelete(page._id)}
                    className="text-red-400 text-sm hover:underline"
                  >
                    Delete
                  </button>

                </div>

              </div>
            ))}

          </div>
        )}

      </div>
    </div>
  );
}