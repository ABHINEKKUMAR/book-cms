// "use client";

// import { useEffect, useState } from "react";
// import {
//   getMedia,
//   uploadMedia,
//   deleteMedia,
// } from "@/services/api";

// export default function MediaPage() {
//   const [files, setFiles] = useState<any[]>([]);
//   const [loading, setLoading] = useState(false);

//   useEffect(() => {
//     loadMedia();
//   }, []);

//   const loadMedia = async () => {
//     const res = await getMedia();
//     if (!res.error) setFiles(res);
//   };

//   // 📤 Upload
//   const handleUpload = async (e: any) => {
//     const file = e.target.files[0];
//     if (!file) return;

//     setLoading(true);

//     const res = await uploadMedia(file);

//     if (!res.error) {
//       loadMedia();
//     } else {
//       alert(res.error);
//     }

//     setLoading(false);
//   };

//   // ❌ Delete
//   const handleDelete = async (id: string) => {
//     if (!confirm("Delete this image?")) return;

//     await deleteMedia(id);
//     loadMedia();
//   };

//   // 📋 Copy URL
//   const copyUrl = (url: string) => {
//     navigator.clipboard.writeText(url);
//     alert("Copied!");
//   };

//   return (
//     <div className="min-h-screen bg-[#02040A] text-white p-10">

//       {/* HEADER */}
//       <div className="flex justify-between mb-8">
//         <h1 className="text-3xl font-bold">Media</h1>

//         <label className="bg-blue-500 px-4 py-2 rounded cursor-pointer">
//           {loading ? "Uploading..." : "Upload Image"}
//           <input
//             type="file"
//             hidden
//             onChange={handleUpload}
//           />
//         </label>
//       </div>

//       {/* GRID */}
//       {files.length === 0 ? (
//         <p className="text-zinc-400">No media uploaded</p>
//       ) : (
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
//           {files.map((file) => (
//             <div
//               key={file._id}
//               className="bg-white/5 p-3 rounded-xl"
//             >
//               <img
//                 src={file.url}
//                 className="w-full h-40 object-cover rounded"
//               />

//               <div className="mt-2 flex justify-between text-sm">

//                 <button
//                   onClick={() => copyUrl(file.url)}
//                   className="text-blue-400"
//                 >
//                   Copy
//                 </button>

//                 <button
//                   onClick={() => handleDelete(file._id)}
//                   className="text-red-400"
//                 >
//                   Delete
//                 </button>

//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }




"use client";

import { useEffect, useState } from "react";
import { getMedia, uploadMedia, deleteMedia } from "@/services/api";

export default function MediaPage() {
  const [files, setFiles] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    loadMedia();
  }, []);

  const loadMedia = async () => {
    const res = await getMedia();
    if (!res.error) setFiles(res || []);
  };

  // 📤 Upload
  const handleUpload = async (e: any) => {
    const file = e.target.files[0];
    if (!file) return;

    setLoading(true);

    try {
      const res = await uploadMedia(file);
      if (!res.error) loadMedia();
      else alert(res.error);
    } catch (err) {
      alert("Upload failed");
    }

    setLoading(false);
  };

  // ❌ Delete
  const handleDelete = async (id: string) => {
    if (!confirm("Delete this image?")) return;

    await deleteMedia(id);
    loadMedia();
  };

  // 📋 Copy URL (toast instead of alert)
  const copyUrl = (url: string) => {
    navigator.clipboard.writeText(url);
    setCopied(true);

    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#05070F] via-[#060A14] to-[#02040A] text-white p-10">

      {/* ================= HEADER ================= */}
      <div className="flex justify-between items-center mb-10">

        <div>
          <h1 className="text-3xl font-bold">Media Library</h1>
          <p className="text-sm text-zinc-400">
            Upload, manage and reuse assets
          </p>
        </div>

        {/* UPLOAD BUTTON */}
        <label className="bg-gradient-to-r from-blue-500 to-purple-600 px-4 py-2 rounded-lg cursor-pointer hover:opacity-90 transition text-sm">
          {loading ? "Uploading..." : "+ Upload Image"}
          <input type="file" hidden onChange={handleUpload} />
        </label>
      </div>

      {/* COPY TOAST */}
      {copied && (
        <div className="fixed top-5 right-5 bg-green-500 text-white px-4 py-2 rounded-lg text-sm shadow-lg">
          URL Copied!
        </div>
      )}

      {/* ================= EMPTY STATE ================= */}
      {files.length === 0 && (
        <div className="text-center text-zinc-400 mt-20">
          <p className="text-lg">No media uploaded yet</p>
          <p className="text-sm mt-1">Start by uploading your first image</p>
        </div>
      )}

      {/* ================= GRID ================= */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

        {files.map((file) => (
          <div
            key={file._id}
            className="group relative bg-white/5 border border-white/10 rounded-xl overflow-hidden hover:scale-[1.02] transition"
          >

            {/* IMAGE */}
            <img
              src={file.url}
              className="w-full h-44 object-cover group-hover:opacity-90 transition"
            />

            {/* HOVER ACTIONS */}
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center gap-3">

              <button
                onClick={() => copyUrl(file.url)}
                className="bg-blue-500 px-3 py-1 rounded text-sm"
              >
                Copy
              </button>

              <button
                onClick={() => handleDelete(file._id)}
                className="bg-red-500 px-3 py-1 rounded text-sm"
              >
                Delete
              </button>

            </div>

            {/* FOOTER */}
            <div className="p-2 text-xs text-zinc-400 truncate">
              {file.url}
            </div>

          </div>
        ))}

      </div>
    </div>
  );
}