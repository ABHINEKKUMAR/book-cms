// // // // // "use client";

// // // // // import { useState } from "react";
// // // // // import { createPage } from "@/services/api";

// // // // // export default function NewPage() {
// // // // //   const [form, setForm] = useState({
// // // // //     title: "",
// // // // //     slug: "",
// // // // //     content: "",
// // // // //   });

// // // // //   const save = async () => {
// // // // //     await createPage(form);
// // // // //     alert("Page created");
// // // // //   };

// // // // //   return (
// // // // //     <div className="p-10 bg-black text-white">
// // // // //       <h1>Create Page</h1>

// // // // //       <input placeholder="Title" onChange={(e)=>setForm({...form,title:e.target.value})}/>
// // // // //       <input placeholder="Slug" onChange={(e)=>setForm({...form,slug:e.target.value})}/>
// // // // //       <textarea placeholder="HTML" onChange={(e)=>setForm({...form,content:e.target.value})}/>

// // // // //       <button onClick={save}>Save</button>
// // // // //     </div>
// // // // //   );
// // // // // }


// // // // "use client";

// // // // import { useState } from "react";
// // // // import { createPage } from "@/services/api";
// // // // import { useRouter } from "next/navigation";

// // // // export default function NewPage() {
// // // //   const router = useRouter();

// // // //   const [form, setForm] = useState({
// // // //     title: "",
// // // //     slug: "",
// // // //     content: "",
// // // //   });

// // // //   const handleSubmit = async () => {
// // // //     if (!form.title || !form.slug) {
// // // //       alert("Title and slug required");
// // // //       return;
// // // //     }

// // // //     const res = await createPage(form);

// // // //     if (!res.error) {
// // // //       alert("Page created successfully");
// // // //       router.push("/dashboard");
// // // //     } else {
// // // //       alert(res.error);
// // // //     }
// // // //   };

// // // //   return (
// // // //     <div className="min-h-screen bg-black text-white p-10">
// // // //       <h1 className="text-3xl mb-6">Create Page</h1>

// // // //       <input
// // // //         placeholder="Title"
// // // //         className="w-full p-2 mb-4 bg-black border"
// // // //         onChange={(e) =>
// // // //           setForm({ ...form, title: e.target.value })
// // // //         }
// // // //       />

// // // //       <input
// // // //         placeholder="Slug (example: about-us)"
// // // //         className="w-full p-2 mb-4 bg-black border"
// // // //         onChange={(e) =>
// // // //           setForm({ ...form, slug: e.target.value })
// // // //         }
// // // //       />

// // // //       <textarea
// // // //         placeholder="Content"
// // // //         className="w-full p-2 mb-4 bg-black border h-40"
// // // //         onChange={(e) =>
// // // //           setForm({ ...form, content: e.target.value })
// // // //         }
// // // //       />

// // // //       <button
// // // //         onClick={handleSubmit}
// // // //         className="bg-blue-500 px-6 py-2 rounded"
// // // //       >
// // // //         Save Page
// // // //       </button>
// // // //     </div>
// // // //   );
// // // // }


// // // "use client";

// // // import { useState } from "react";
// // // import { createPage } from "@/services/api";
// // // import { useRouter } from "next/navigation";
// // // import Editor from "@/components/Editor";


// // // export default function NewPage() {
// // //   const router = useRouter();

// // //   const [form, setForm] = useState({
// // //     title: "",
// // //     slug: "",
// // //     content: "",
// // //   });

// // //   const [loading, setLoading] = useState(false);
// // //   const [error, setError] = useState("");

// // //   // 🔥 Auto-generate slug from title
// // //   const generateSlug = (text: string) => {
// // //     return text
// // //       .toLowerCase()
// // //       .replace(/[^a-z0-9 ]/g, "")
// // //       .replace(/\s+/g, "-");
// // //   };

// // //   const handleSubmit = async () => {
// // //     setError("");

// // //     // ✅ Validation
// // //     if (!form.title || !form.slug) {
// // //       setError("Title and slug are required");
// // //       return;
// // //     }

// // //     try {
// // //       setLoading(true);

// // //       const res = await createPage(form);

// // //       if (res?.error) {
// // //         setError(res.error);
// // //       } else {
// // //         alert("Page created successfully");
// // //         router.push("/dashboard");
// // //       }
// // //     } catch (err) {
// // //       setError("Server error. Try again.");
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };

// // //   return (
// // //     <div className="min-h-screen bg-black text-white p-10">
// // //       <h1 className="text-3xl mb-6">Create Page</h1>

// // //       {/* ❌ Error */}
// // //       {error && (
// // //         <p className="text-red-400 mb-4">{error}</p>
// // //       )}

// // //       {/* 📝 Title */}
// // //       <input
// // //         placeholder="Title"
// // //         value={form.title}
// // //         className="w-full p-2 mb-4 bg-black border border-white/20 rounded"
// // //         onChange={(e) => {
// // //           const title = e.target.value;
// // //           setForm({
// // //             ...form,
// // //             title,
// // //             slug: generateSlug(title), // 🔥 auto slug
// // //           });
// // //         }}
// // //       />

// // //       {/* 🔗 Slug */}
// // //       <input
// // //         placeholder="Slug (example: about-us)"
// // //         value={form.slug}
// // //         className="w-full p-2 mb-4 bg-black border border-white/20 rounded"
// // //         onChange={(e) =>
// // //           setForm({ ...form, slug: e.target.value })
// // //         }
// // //       />

// // //       {/* 📄 Content */}
// // //       {/* <textarea
// // //         placeholder="Content (HTML allowed)"
// // //         value={form.content}
// // //         className="w-full p-2 mb-4 bg-black border border-white/20 rounded h-40"
// // //         onChange={(e) =>
// // //           setForm({ ...form, content: e.target.value })
// // //         }
// // //       /> */}

// // //       {/* 📄 Content Editor */}
// // // <div className="mb-6">
// // //   <label className="block mb-2 text-sm text-zinc-400">
// // //     Content
// // //   </label>

// // //   <Editor
// // //     content={form.content}
// // //     onChange={(val: string) =>
// // //       setForm({ ...form, content: val })
// // //     }
// // //   />
// // // </div>

// // //       {/* 🚀 Button */}
// // //       <button
// // //         onClick={handleSubmit}
// // //         disabled={loading}
// // //         className="bg-blue-500 px-6 py-2 rounded hover:bg-blue-600 transition disabled:opacity-50"
// // //       >
// // //         {loading ? "Saving..." : "Save Page"}
// // //       </button>
// // //     </div>
// // //   );
// // // }



// // "use client";

// // import { useState } from "react";
// // import { createPage } from "@/services/api";
// // import { useRouter } from "next/navigation";
// // import Editor from "@/components/Editor";

// // export default function NewPage() {
// //   const router = useRouter();

// //   const [form, setForm] = useState({
// //     title: "",
// //     slug: "",
// //     content: "",
// //     status: "draft",
// //     seoTitle: "",
// //     seoDescription: "",
// //   });

// //   const [slugTouched, setSlugTouched] = useState(false);
// //   const [loading, setLoading] = useState(false);
// //   const [error, setError] = useState("");

// //   // 🔥 Auto slug
// //   const generateSlug = (text: string) => {
// //     return text
// //       .toLowerCase()
// //       .replace(/[^a-z0-9 ]/g, "")
// //       .replace(/\s+/g, "-");
// //   };

// //   // ✅ Submit
// //   const handleSubmit = async () => {
// //     setError("");

// //     const isEmptyContent =
// //       !form.content || form.content === "<p></p>";

// //     if (!form.title || !form.slug || isEmptyContent) {
// //       setError("Title, slug and content are required");
// //       return;
// //     }

// //     try {
// //       setLoading(true);

// //       const res = await createPage(form);

// //       if (res?.error) {
// //         setError(res.error);
// //       } else {
// //         router.push("/pages"); // ✅ better UX
// //       }
// //     } catch {
// //       setError("Server error. Try again.");
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   return (
// //     <div className="min-h-screen bg-[#02040A] text-white p-10 max-w-4xl mx-auto">
// //       <h1 className="text-3xl mb-6 font-bold">
// //         Create Page
// //       </h1>

// //       {/* ❌ ERROR */}
// //       {error && (
// //         <p className="text-red-400 mb-4">{error}</p>
// //       )}

// //       {/* 📝 TITLE */}
// //       <input
// //         placeholder="Title"
// //         value={form.title}
// //         className="w-full p-3 mb-4 bg-black border border-white/20 rounded"
// //         onChange={(e) => {
// //           const title = e.target.value;

// //           setForm({
// //             ...form,
// //             title,
// //             slug: slugTouched
// //               ? form.slug
// //               : generateSlug(title),
// //           });
// //         }}
// //       />

// //       {/* 🔗 SLUG */}
// //       <input
// //         placeholder="Slug (example: about-us)"
// //         value={form.slug}
// //         className="w-full p-3 mb-4 bg-black border border-white/20 rounded"
// //         onChange={(e) => {
// //           setSlugTouched(true);
// //           setForm({ ...form, slug: e.target.value });
// //         }}
// //       />

// //       {/* 🚀 STATUS */}
// //       <select
// //         value={form.status}
// //         onChange={(e) =>
// //           setForm({ ...form, status: e.target.value })
// //         }
// //         className="mb-6 p-3 bg-black border border-white/20 rounded w-full"
// //       >
// //         <option value="draft">Draft</option>
// //         <option value="published">Published</option>
// //       </select>

// //       {/* 📝 CONTENT EDITOR */}
// //       <div className="mb-8">
// //         <label className="block mb-2 text-sm text-zinc-400">
// //           Content
// //         </label>

// //         <Editor
// //           content={form.content}
// //           onChange={(val: string) =>
// //             setForm({ ...form, content: val })
// //           }
// //         />
// //       </div>

// //       {/* 🔍 SEO SECTION */}
// //       <div className="border border-white/10 p-4 rounded mb-8">
// //         <h2 className="mb-4 text-lg font-semibold">
// //           SEO Settings
// //         </h2>

// //         <input
// //           placeholder="SEO Title"
// //           value={form.seoTitle}
// //           onChange={(e) =>
// //             setForm({
// //               ...form,
// //               seoTitle: e.target.value,
// //             })
// //           }
// //           className="w-full p-3 mb-3 bg-black border border-white/20 rounded"
// //         />

// //         <textarea
// //           placeholder="SEO Description"
// //           value={form.seoDescription}
// //           onChange={(e) =>
// //             setForm({
// //               ...form,
// //               seoDescription: e.target.value,
// //             })
// //           }
// //           className="w-full p-3 bg-black border border-white/20 rounded h-24"
// //         />
// //       </div>

// //       {/* 🚀 BUTTON */}
// //       <button
// //         onClick={handleSubmit}
// //         disabled={loading}
// //         className="bg-blue-500 px-6 py-3 rounded hover:bg-blue-600 transition disabled:opacity-50"
// //       >
// //         {loading ? "Saving..." : "Save Page"}
// //       </button>
// //     </div>
// //   );
// // }




// "use client";

// import { useState } from "react";
// import { createPage } from "@/services/api";
// import { useRouter } from "next/navigation";
// import Editor from "@/components/Editor";

// export default function NewPage() {
//   const router = useRouter();

//   const [form, setForm] = useState({
//     title: "",
//     slug: "",
//     content: "",
//     status: "draft",
//     seoTitle: "",
//     seoDescription: "",
//   });

//   const [slugTouched, setSlugTouched] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [showPreview, setShowPreview] = useState(false);

//   // 🔥 Auto slug
//   const generateSlug = (text: string) => {
//     return text
//       .toLowerCase()
//       .replace(/[^a-z0-9 ]/g, "")
//       .replace(/\s+/g, "-");
//   };

//   // ✅ Submit
//   const handleSubmit = async () => {
//     setError("");

//     const isEmptyContent =
//       !form.content || form.content === "<p></p>";

//     if (!form.title || !form.slug || isEmptyContent) {
//       setError("Title, slug and content are required");
//       return;
//     }

//     try {
//       setLoading(true);

//       const res = await createPage(form);

//       if (res?.error) {
//         setError(res.error);
//       } else {
//         router.push("/pages");
//       }
//     } catch {
//       setError("Server error. Try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-[#02040A] text-white p-10 max-w-5xl mx-auto">
//       <h1 className="text-3xl mb-6 font-bold">Create Page</h1>

//       {/* ❌ ERROR */}
//       {error && <p className="text-red-400 mb-4">{error}</p>}

//       {/* 📝 TITLE */}
//       <input
//         placeholder="Title"
//         value={form.title}
//         className="w-full p-3 mb-4 bg-black border border-white/20 rounded"
//         onChange={(e) => {
//           const title = e.target.value;

//           setForm({
//             ...form,
//             title,
//             slug: slugTouched
//               ? form.slug
//               : generateSlug(title),
//           });
//         }}
//       />

//       {/* 🔗 SLUG */}
//       <input
//         placeholder="Slug (example: about-us)"
//         value={form.slug}
//         className="w-full p-3 mb-4 bg-black border border-white/20 rounded"
//         onChange={(e) => {
//           setSlugTouched(true);
//           setForm({ ...form, slug: e.target.value });
//         }}
//       />

//       {/* 🚀 STATUS */}
//       <select
//         value={form.status}
//         onChange={(e) =>
//           setForm({ ...form, status: e.target.value })
//         }
//         className="mb-6 p-3 bg-black border border-white/20 rounded w-full"
//       >
//         <option value="draft">Draft</option>
//         <option value="published">Published</option>
//       </select>

//       {/* 📝 CONTENT */}
//       <div className="mb-6">
//         <label className="block mb-2 text-sm text-zinc-400">
//           Content
//         </label>

//         <Editor
//           content={form.content}
//           onChange={(val: string) =>
//             setForm({ ...form, content: val })
//           }
//         />
//       </div>

//       {/* 🔍 SEO */}
//       <div className="border border-white/10 p-4 rounded mb-6">
//         <h2 className="mb-4 text-lg font-semibold">
//           SEO Settings
//         </h2>

//         <input
//           placeholder="SEO Title"
//           value={form.seoTitle}
//           onChange={(e) =>
//             setForm({
//               ...form,
//               seoTitle: e.target.value,
//             })
//           }
//           className="w-full p-3 mb-3 bg-black border border-white/20 rounded"
//         />

//         <textarea
//           placeholder="SEO Description"
//           value={form.seoDescription}
//           onChange={(e) =>
//             setForm({
//               ...form,
//               seoDescription: e.target.value,
//             })
//           }
//           className="w-full p-3 bg-black border border-white/20 rounded h-24"
//         />
//       </div>

//       {/* 🔥 ACTION BUTTONS */}
//       <div className="flex gap-4">
//         <button
//           onClick={handleSubmit}
//           disabled={loading}
//           className="bg-blue-500 px-6 py-3 rounded hover:bg-blue-600 transition disabled:opacity-50"
//         >
//           {loading ? "Saving..." : "Save Page"}
//         </button>

//         <button
//           onClick={() => setShowPreview(true)}
//           className="border px-6 py-3 rounded hover:bg-white/10"
//         >
//           Preview
//         </button>
//       </div>

//       {/* 👀 LIVE PREVIEW MODAL */}
//       {showPreview && (
//         <div className="fixed inset-0 bg-black/80 z-50 p-10 overflow-auto">
//           <div className="max-w-4xl mx-auto bg-[#02040A] p-6 rounded">
//             <div className="flex justify-between mb-6">
//               <h2 className="text-2xl font-bold">
//                 Preview
//               </h2>

//               <button
//                 onClick={() => setShowPreview(false)}
//                 className="text-red-400"
//               >
//                 Close
//               </button>
//             </div>

//             <h1 className="text-4xl font-bold mb-4">
//               {form.title}
//             </h1>

//             <div
//               className="prose prose-invert max-w-none"
//               dangerouslySetInnerHTML={{
//                 __html: form.content,
//               }}
//             />
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }





"use client";

import { useState } from "react";
import { createPage } from "@/services/api";
import { useRouter } from "next/navigation";
import Editor from "@/components/Editor";

export default function NewPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    title: "",
    slug: "",
    content: "",
    status: "draft",
    seoTitle: "",
    seoDescription: "",
  });

  const [slugTouched, setSlugTouched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPreview, setShowPreview] = useState(false);

  // 🔥 AUTO SLUG
  const generateSlug = (text: string) =>
    text
      .toLowerCase()
      .replace(/[^a-z0-9 ]/g, "")
      .trim()
      .replace(/\s+/g, "-");

  // ================= SAVE =================
  const handleSubmit = async () => {
    setError("");

    const isEmptyContent =
      !form.content || form.content === "<p></p>";

    if (!form.title || !form.slug || isEmptyContent) {
      setError("Title, slug and content are required");
      return;
    }

    try {
      setLoading(true);

      const res = await createPage(form);

      if (res?.error) {
        setError(res.error);
      } else {
        router.push("/pages");
      }
    } catch {
      setError("Server error. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#05070F] via-[#060A14] to-[#02040A] text-white">

      {/* ================= HEADER ================= */}
      <div className="border-b border-white/10 bg-black/30 backdrop-blur-md sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">

          <div>
            <h1 className="text-xl font-bold">Create New Page</h1>
            <p className="text-xs text-zinc-400">
              Build and publish content
            </p>
          </div>

          <div className="flex gap-3">

            <button
              onClick={() => setShowPreview(true)}
              className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-sm"
            >
              Preview
            </button>

            <button
              onClick={handleSubmit}
              disabled={loading}
              className="px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 hover:opacity-90 text-sm disabled:opacity-50"
            >
              {loading ? "Saving..." : "Publish"}
            </button>

          </div>

        </div>
      </div>

      {/* ================= CONTENT ================= */}
      <div className="max-w-5xl mx-auto p-6 space-y-8">

        {/* ERROR */}
        {error && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-3 rounded-lg text-sm">
            {error}
          </div>
        )}

        {/* ================= BASIC INFO ================= */}
        <div className="bg-white/5 border border-white/10 p-6 rounded-2xl space-y-4">

          <h2 className="text-lg font-semibold">Basic Info</h2>

          {/* TITLE */}
          <input
            placeholder="Page title"
            value={form.title}
            className="w-full p-3 rounded-lg bg-black/40 border border-white/10 focus:border-blue-500 outline-none"
            onChange={(e) => {
              const title = e.target.value;

              setForm({
                ...form,
                title,
                slug: slugTouched
                  ? form.slug
                  : generateSlug(title),
              });
            }}
          />

          {/* SLUG */}
          <input
            placeholder="slug-url"
            value={form.slug}
            className="w-full p-3 rounded-lg bg-black/40 border border-white/10 focus:border-blue-500 outline-none"
            onChange={(e) => {
              setSlugTouched(true);
              setForm({ ...form, slug: e.target.value });
            }}
          />

          {/* STATUS */}
          <select
            value={form.status}
            onChange={(e) =>
              setForm({ ...form, status: e.target.value })
            }
            className="w-full p-3 rounded-lg bg-black/40 border border-white/10"
          >
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </select>

        </div>

        {/* ================= CONTENT EDITOR ================= */}
        <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">

          <h2 className="text-lg font-semibold mb-4">
            Content
          </h2>

          <Editor
            content={form.content}
            onChange={(val: string) =>
              setForm({ ...form, content: val })
            }
          />

        </div>

        {/* ================= SEO ================= */}
        <div className="bg-white/5 border border-white/10 p-6 rounded-2xl space-y-4">

          <h2 className="text-lg font-semibold">
            SEO Settings
          </h2>

          <input
            placeholder="SEO Title"
            value={form.seoTitle}
            className="w-full p-3 rounded-lg bg-black/40 border border-white/10"
            onChange={(e) =>
              setForm({
                ...form,
                seoTitle: e.target.value,
              })
            }
          />

          <textarea
            placeholder="SEO Description"
            value={form.seoDescription}
            className="w-full p-3 rounded-lg bg-black/40 border border-white/10 h-24"
            onChange={(e) =>
              setForm({
                ...form,
                seoDescription: e.target.value,
              })
            }
          />

        </div>

      </div>

      {/* ================= PREVIEW MODAL ================= */}
      {showPreview && (
        <div className="fixed inset-0 bg-black/80 z-50 p-6 overflow-auto">

          <div className="max-w-4xl mx-auto bg-[#02040A] border border-white/10 rounded-2xl p-6">

            <div className="flex justify-between mb-6">
              <h2 className="text-xl font-bold">Preview</h2>

              <button
                onClick={() => setShowPreview(false)}
                className="text-red-400"
              >
                Close
              </button>
            </div>

            <h1 className="text-4xl font-bold mb-6">
              {form.title}
            </h1>

            <div
              className="prose prose-invert max-w-none"
              dangerouslySetInnerHTML={{
                __html: form.content,
              }}
            />

          </div>
        </div>
      )}

    </div>
  );
}