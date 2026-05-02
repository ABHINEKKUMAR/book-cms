// // // "use client";

// // // import { useEffect, useState } from "react";
// // // import { getPageById, updatePage } from "@/services/api";
// // // import { useParams, useRouter } from "next/navigation";

// // // export default function EditPage() {
// // //   const { id } = useParams();
// // //   const router = useRouter();

// // //   const [loading, setLoading] = useState(true);

// // //   const [form, setForm] = useState({
// // //     title: "",
// // //     slug: "",
// // //     content: "",
// // //     status: "draft",
// // //     seoTitle: "",
// // //     seoDescription: "",
// // //   });

// // //   useEffect(() => {
// // //     load();
// // //   }, []);

// // //   const load = async () => {
// // //     const res = await getPageById(id as string);

// // //     if (!res.error) {
// // //       setForm({
// // //         title: res.title || "",
// // //         slug: res.slug || "",
// // //         content: res.content || "",
// // //         status: res.status || "draft",
// // //         seoTitle: res.seoTitle || "",
// // //         seoDescription: res.seoDescription || "",
// // //       });
// // //     }

// // //     setLoading(false);
// // //   };

// // //   const handleUpdate = async () => {
// // //     const res = await updatePage(id as string, form);

// // //     if (!res.error) {
// // //       alert("Page updated");
// // //       router.push("/pages");
// // //     } else {
// // //       alert(res.error);
// // //     }
// // //   };

// // //   if (loading) return <p className="text-white p-10">Loading...</p>;

// // //   return (
// // //     <div className="p-10 text-white max-w-3xl mx-auto">
// // //       <h1 className="text-3xl mb-6">Edit Page</h1>

// // //       {/* BASIC */}
// // //       <input
// // //         value={form.title}
// // //         onChange={(e) =>
// // //           setForm({ ...form, title: e.target.value })
// // //         }
// // //         placeholder="Title"
// // //         className="w-full p-2 mb-4 bg-black border"
// // //       />

// // //       <input
// // //         value={form.slug}
// // //         onChange={(e) =>
// // //           setForm({ ...form, slug: e.target.value })
// // //         }
// // //         placeholder="Slug"
// // //         className="w-full p-2 mb-4 bg-black border"
// // //       />

// // //       <textarea
// // //         value={form.content}
// // //         onChange={(e) =>
// // //           setForm({ ...form, content: e.target.value })
// // //         }
// // //         placeholder="Content"
// // //         className="w-full p-2 mb-4 bg-black border h-40"
// // //       />

// // //       {/* 🚀 PUBLISH STATUS */}
// // //       <div className="mb-6">
// // //         <label className="block mb-2">Status</label>

// // //         <select
// // //           value={form.status}
// // //           onChange={(e) =>
// // //             setForm({ ...form, status: e.target.value })
// // //           }
// // //           className="p-2 bg-black border w-full"
// // //         >
// // //           <option value="draft">Draft</option>
// // //           <option value="published">Published</option>
// // //         </select>
// // //       </div>

// // //       {/* 🔍 SEO */}
// // //       <div className="border border-white/10 p-4 rounded mb-6">
// // //         <h2 className="mb-4 text-lg">SEO Settings</h2>

// // //         <input
// // //           value={form.seoTitle}
// // //           onChange={(e) =>
// // //             setForm({ ...form, seoTitle: e.target.value })
// // //           }
// // //           placeholder="SEO Title"
// // //           className="w-full p-2 mb-3 bg-black border"
// // //         />

// // //         <textarea
// // //           value={form.seoDescription}
// // //           onChange={(e) =>
// // //             setForm({ ...form, seoDescription: e.target.value })
// // //           }
// // //           placeholder="SEO Description"
// // //           className="w-full p-2 bg-black border h-24"
// // //         />
// // //       </div>

// // //       <button
// // //         onClick={handleUpdate}
// // //         className="bg-blue-500 px-6 py-2 rounded"
// // //       >
// // //         Update Page
// // //       </button>
// // //     </div>
// // //   );
// // // }


// // "use client";

// // import { useEffect, useState } from "react";
// // import { getPageById, updatePage } from "@/services/api";
// // import { useParams, useRouter } from "next/navigation";

// // export default function EditPage() {
// //   const params = useParams();
// //   const id = params?.id as string;

// //   const router = useRouter();

// //   const [loading, setLoading] = useState(true);
// //   const [saving, setSaving] = useState(false);
// //   const [error, setError] = useState("");

// //   const [form, setForm] = useState({
// //     title: "",
// //     slug: "",
// //     content: "",
// //     status: "draft",
// //     seoTitle: "",
// //     seoDescription: "",
// //   });

// //   // LOAD DATA
// //   useEffect(() => {
// //     if (!id) return;
// //     load();
// //   }, [id]);

// //   const load = async () => {
// //     setLoading(true);

// //     const res = await getPageById(id);

// //     if (res?.error) {
// //       setError(res.error);
// //     } else {
// //       setForm({
// //         title: res.title || "",
// //         slug: res.slug || "",
// //         content: res.content || "",
// //         status: res.status || "draft",
// //         seoTitle: res.seoTitle || "",
// //         seoDescription: res.seoDescription || "",
// //       });
// //     }

// //     setLoading(false);
// //   };

// //   // UPDATE
// //   const handleUpdate = async () => {
// //     if (!form.title || !form.slug) {
// //       alert("Title and slug are required");
// //       return;
// //     }

// //     setSaving(true);

// //     const res = await updatePage(id, form);

// //     setSaving(false);

// //     if (!res.error) {
// //       alert("Page updated successfully");
// //       router.push("/pages");
// //     } else {
// //       alert(res.error);
// //     }
// //   };

// //   // LOADING
// //   if (loading)
// //     return <p className="text-white p-10">Loading...</p>;

// //   // ERROR
// //   if (error)
// //     return (
// //       <p className="text-red-500 p-10">
// //         Error: {error}
// //       </p>
// //     );

// //   return (
// //     <div className="p-10 text-white max-w-3xl mx-auto">
// //       <h1 className="text-3xl mb-6">Edit Page</h1>

// //       {/* BASIC */}
// //       <input
// //         value={form.title}
// //         onChange={(e) =>
// //           setForm({ ...form, title: e.target.value })
// //         }
// //         placeholder="Title"
// //         className="w-full p-2 mb-4 bg-black border"
// //       />

// //       <input
// //         value={form.slug}
// //         onChange={(e) =>
// //           setForm({ ...form, slug: e.target.value })
// //         }
// //         placeholder="Slug"
// //         className="w-full p-2 mb-4 bg-black border"
// //       />

// //       <textarea
// //         value={form.content}
// //         onChange={(e) =>
// //           setForm({ ...form, content: e.target.value })
// //         }
// //         placeholder="Content"
// //         className="w-full p-2 mb-4 bg-black border h-40"
// //       />

// //       {/* STATUS */}
// //       <div className="mb-6">
// //         <label className="block mb-2">Status</label>

// //         <select
// //           value={form.status}
// //           onChange={(e) =>
// //             setForm({
// //               ...form,
// //               status: e.target.value,
// //             })
// //           }
// //           className="p-2 bg-black border w-full"
// //         >
// //           <option value="draft">Draft</option>
// //           <option value="published">Published</option>
// //         </select>
// //       </div>

// //       {/* SEO */}
// //       <div className="border border-white/10 p-4 rounded mb-6">
// //         <h2 className="mb-4 text-lg">SEO Settings</h2>

// //         <input
// //           value={form.seoTitle}
// //           onChange={(e) =>
// //             setForm({
// //               ...form,
// //               seoTitle: e.target.value,
// //             })
// //           }
// //           placeholder="SEO Title"
// //           className="w-full p-2 mb-3 bg-black border"
// //         />

// //         <textarea
// //           value={form.seoDescription}
// //           onChange={(e) =>
// //             setForm({
// //               ...form,
// //               seoDescription: e.target.value,
// //             })
// //           }
// //           placeholder="SEO Description"
// //           className="w-full p-2 bg-black border h-24"
// //         />
// //       </div>

// //       {/* BUTTON */}
// //       <button
// //         onClick={handleUpdate}
// //         disabled={saving}
// //         className="bg-blue-500 px-6 py-2 rounded disabled:opacity-50"
// //       >
// //         {saving ? "Updating..." : "Update Page"}
// //       </button>
// //     </div>
// //   );
// // }



// "use client";

// import { useEffect, useState } from "react";
// import { getPageById, updatePage } from "@/services/api";
// import { useParams, useRouter } from "next/navigation";

// export default function EditPage() {
//   const params = useParams();
//   const id = params?.id as string;
//   const router = useRouter();

//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);
//   const [error, setError] = useState("");

//   const [toast, setToast] = useState("");

//   const [form, setForm] = useState({
//     title: "",
//     slug: "",
//     content: "",
//     status: "draft",
//     seoTitle: "",
//     seoDescription: "",
//   });

//   useEffect(() => {
//     if (!id) return;
//     load();
//   }, [id]);

//   const load = async () => {
//     setLoading(true);

//     const res = await getPageById(id);

//     if (res?.error) {
//       setError(res.error);
//     } else {
//       setForm({
//         title: res.title || "",
//         slug: res.slug || "",
//         content: res.content || "",
//         status: res.status || "draft",
//         seoTitle: res.seoTitle || "",
//         seoDescription: res.seoDescription || "",
//       });
//     }

//     setLoading(false);
//   };

//   const showToast = (msg: string) => {
//     setToast(msg);
//     setTimeout(() => setToast(""), 2000);
//   };

//   const handleUpdate = async () => {
//     if (!form.title || !form.slug) {
//       showToast("Title and slug are required");
//       return;
//     }

//     setSaving(true);

//     const res = await updatePage(id, form);

//     setSaving(false);

//     if (!res.error) {
//       showToast("Page updated successfully");
//       setTimeout(() => router.push("/pages"), 800);
//     } else {
//       showToast(res.error || "Update failed");
//     }
//   };

//   // ================= LOADING =================
//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-[#05070F] via-[#060A14] to-[#02040A] text-white p-10">
//         <div className="max-w-3xl mx-auto space-y-4 animate-pulse">

//           <div className="h-10 bg-white/10 rounded w-1/2"></div>
//           <div className="h-10 bg-white/10 rounded"></div>
//           <div className="h-32 bg-white/10 rounded"></div>
//           <div className="h-10 bg-white/10 rounded w-1/3"></div>

//         </div>
//       </div>
//     );
//   }

//   // ================= ERROR =================
//   if (error) {
//     return (
//       <div className="min-h-screen flex items-center justify-center text-red-400">
//         Error: {error}
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-[#05070F] via-[#060A14] to-[#02040A] text-white p-10">

//       {/* TOAST */}
//       {toast && (
//         <div className="fixed top-5 right-5 bg-blue-500 text-white px-4 py-2 rounded-lg shadow-lg text-sm">
//           {toast}
//         </div>
//       )}

//       <div className="max-w-3xl mx-auto space-y-10">

//         {/* ================= HEADER ================= */}
//         <div>
//           <h1 className="text-3xl font-bold">Edit Page</h1>
//           <p className="text-sm text-zinc-400 mt-1">
//             Update your content and SEO settings
//           </p>
//         </div>

//         {/* ================= BASIC INFO ================= */}
//         <div className="space-y-4 bg-white/5 border border-white/10 p-6 rounded-2xl">

//           <h2 className="text-lg font-semibold">Basic Information</h2>

//           <input
//             value={form.title}
//             onChange={(e) =>
//               setForm({ ...form, title: e.target.value })
//             }
//             placeholder="Page Title"
//             className="w-full p-3 rounded-lg bg-black/40 border border-white/10 focus:border-blue-500 outline-none"
//           />

//           <input
//             value={form.slug}
//             onChange={(e) =>
//               setForm({ ...form, slug: e.target.value })
//             }
//             placeholder="Slug (url)"
//             className="w-full p-3 rounded-lg bg-black/40 border border-white/10 focus:border-blue-500 outline-none"
//           />

//           <textarea
//             value={form.content}
//             onChange={(e) =>
//               setForm({ ...form, content: e.target.value })
//             }
//             placeholder="Content"
//             className="w-full p-3 rounded-lg bg-black/40 border border-white/10 h-40 focus:border-blue-500 outline-none"
//           />

//         </div>

//         {/* ================= STATUS ================= */}
//         <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">

//           <h2 className="text-lg font-semibold mb-3">Status</h2>

//           <select
//             value={form.status}
//             onChange={(e) =>
//               setForm({ ...form, status: e.target.value })
//             }
//             className="w-full p-3 rounded-lg bg-black/40 border border-white/10"
//           >
//             <option value="draft">Draft</option>
//             <option value="published">Published</option>
//           </select>

//         </div>

//         {/* ================= SEO ================= */}
//         <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">

//           <h2 className="text-lg font-semibold mb-3">
//             SEO Settings
//           </h2>

//           <input
//             value={form.seoTitle}
//             onChange={(e) =>
//               setForm({ ...form, seoTitle: e.target.value })
//             }
//             placeholder="SEO Title"
//             className="w-full p-3 mb-3 rounded-lg bg-black/40 border border-white/10"
//           />

//           <textarea
//             value={form.seoDescription}
//             onChange={(e) =>
//               setForm({ ...form, seoDescription: e.target.value })
//             }
//             placeholder="SEO Description"
//             className="w-full p-3 rounded-lg bg-black/40 border border-white/10 h-24"
//           />

//         </div>

//         {/* ================= SAVE BUTTON ================= */}
//         <div className="flex justify-end">
//           <button
//             onClick={handleUpdate}
//             disabled={saving}
//             className="bg-gradient-to-r from-blue-500 to-purple-600 px-6 py-3 rounded-lg hover:opacity-90 transition disabled:opacity-50"
//           >
//             {saving ? "Saving..." : "Save Changes"}
//           </button>
//         </div>

//       </div>
//     </div>
//   );
// }



"use client";

import { useEffect, useState } from "react";
import { getPages, updatePage } from "@/services/api";
import { useParams, useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";

export default function EditPage() {
  const { user, loading: authLoading } = useAuth();

  const params = useParams();
  const id = params?.id as string;
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [toast, setToast] = useState("");

  const [form, setForm] = useState({
    title: "",
    slug: "",
    content: "",
    status: "draft",
    seoTitle: "",
    seoDescription: "",
  });

  // ================= AUTH PROTECTION =================
  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/login");
    }

    // 🔒 only admin/editor allowed
    if (!authLoading && user) {
      if (!["admin", "editor"].includes(user.role)) {
        router.push("/");
      }
    }
  }, [user, authLoading]);

  // ================= LOAD PAGE =================
  useEffect(() => {
    if (!id) return;
    load();
  }, [id]);

  const load = async () => {
    setLoading(true);

    // ❗ since no getPageById → filter from list
    const res = await getPages();

    if (res?.error) {
      setError(res.error);
      setLoading(false);
      return;
    }

    const page = res.find((p: any) => p.id == id);

    if (!page) {
      setError("Page not found");
    } else {
      setForm({
        title: page.title || "",
        slug: page.slug || "",
        content: page.content || "",
        status: page.status || "draft",
        seoTitle: page.seoTitle || "",
        seoDescription: page.seoDescription || "",
      });
    }

    setLoading(false);
  };

  // ================= TOAST =================
  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2000);
  };

  // ================= AUTO SLUG =================
  const generateSlug = (text: string) => {
    return text
      .toLowerCase()
      .replace(/ /g, "-")
      .replace(/[^\w-]+/g, "");
  };

  // ================= UPDATE =================
  const handleUpdate = async () => {
    if (!form.title || !form.slug) {
      showToast("Title and slug are required");
      return;
    }

    setSaving(true);

    const res = await updatePage(id, form);

    setSaving(false);

    if (!res.error) {
      showToast("Page updated successfully");
      setTimeout(() => router.push("/pages"), 800);
    } else {
      showToast(res.error || "Update failed");
    }
  };

  // ================= LOADING =================
  if (loading || authLoading) {
    return (
      <div className="min-h-screen bg-[#02040A] text-white p-10">
        <div className="max-w-3xl mx-auto space-y-4 animate-pulse">
          <div className="h-10 bg-white/10 rounded w-1/2"></div>
          <div className="h-10 bg-white/10 rounded"></div>
          <div className="h-32 bg-white/10 rounded"></div>
        </div>
      </div>
    );
  }

  // ================= ERROR =================
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-400">
        {error}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#02040A] text-white p-10">

      {/* TOAST */}
      {toast && (
        <div className="fixed top-5 right-5 bg-blue-500 px-4 py-2 rounded-lg text-sm">
          {toast}
        </div>
      )}

      <div className="max-w-3xl mx-auto space-y-10">

        {/* HEADER */}
        <div>
          <h1 className="text-3xl font-bold">Edit Page</h1>
          <p className="text-zinc-400 text-sm">
            Update your content and SEO settings
          </p>
        </div>

        {/* BASIC */}
        <div className="bg-white/5 p-6 rounded-2xl space-y-4">

          <input
            value={form.title}
            onChange={(e) => {
              const title = e.target.value;
              setForm({
                ...form,
                title,
                slug: generateSlug(title), // 🔥 auto slug
              });
            }}
            placeholder="Title"
            className="w-full p-3 bg-black/40 rounded"
          />

          <input
            value={form.slug}
            onChange={(e) =>
              setForm({ ...form, slug: e.target.value })
            }
            placeholder="Slug"
            className="w-full p-3 bg-black/40 rounded"
          />

          <textarea
            value={form.content}
            onChange={(e) =>
              setForm({ ...form, content: e.target.value })
            }
            placeholder="Content"
            className="w-full p-3 bg-black/40 rounded h-40"
          />

        </div>

        {/* STATUS */}
        <select
          value={form.status}
          onChange={(e) =>
            setForm({ ...form, status: e.target.value })
          }
          className="w-full p-3 bg-black/40 rounded"
        >
          <option value="draft">Draft</option>
          <option value="published">Published</option>
        </select>

        {/* SEO */}
        <div className="bg-white/5 p-6 rounded-2xl space-y-3">
          <input
            value={form.seoTitle}
            onChange={(e) =>
              setForm({ ...form, seoTitle: e.target.value })
            }
            placeholder="SEO Title"
            className="w-full p-3 bg-black/40 rounded"
          />

          <textarea
            value={form.seoDescription}
            onChange={(e) =>
              setForm({ ...form, seoDescription: e.target.value })
            }
            placeholder="SEO Description"
            className="w-full p-3 bg-black/40 rounded"
          />
        </div>

        {/* SAVE */}
        <div className="flex justify-end">
          <button
            onClick={handleUpdate}
            disabled={saving}
            className="bg-blue-500 px-6 py-3 rounded-lg"
          >
            {saving ? "Saving..." : "Save"}
          </button>
        </div>

      </div>
    </div>
  );
}