// // "use client";

// // import { useEditor, EditorContent } from "@tiptap/react";
// // import StarterKit from "@tiptap/starter-kit";

// // export default function Editor({ content, onChange }: any) {
// //   const editor = useEditor({
// //     extensions: [StarterKit],
// //     content: content || "",
// //     onUpdate: ({ editor }) => {
// //       onChange(editor.getHTML());
// //     },
// //   });

// //   if (!editor) return null;

// //   return (
// //     <div className="border border-white/10 rounded p-4">
// //       <div className="mb-2 flex gap-2">
// //         <button onClick={() => editor.chain().focus().toggleBold().run()}>
// //           Bold
// //         </button>
// //         <button onClick={() => editor.chain().focus().toggleItalic().run()}>
// //           Italic
// //         </button>
// //         <button onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}>
// //           H2
// //         </button>
// //       </div>

// //       <EditorContent editor={editor} />
// //     </div>
// //   );
// // }



// "use client";

// import { useEditor, EditorContent } from "@tiptap/react";
// import StarterKit from "@tiptap/starter-kit";
// import Image from "@tiptap/extension-image";
// import { uploadMedia } from "@/services/api";
// import { useState } from "react";

// export default function Editor({ content, onChange }: any) {
//   const [loading, setLoading] = useState(false);

//   const editor = useEditor({
//     extensions: [
//       StarterKit,
//       Image, // ✅ Image support
//     ],
//     content: content || "",
//     onUpdate: ({ editor }) => {
//       onChange(editor.getHTML());
//     },
//   });

//   if (!editor) return null;

//   // 📤 Upload + Insert Image
//   const handleImageUpload = async (e: any) => {
//     const file = e.target.files[0];
//     if (!file) return;

//     setLoading(true);

//     const res = await uploadMedia(file);

//     if (!res.error) {
//       editor
//         .chain()
//         .focus()
//         .setImage({ src: res.url }) // ✅ insert image
//         .run();
//     } else {
//       alert(res.error);
//     }

//     setLoading(false);
//   };

//   return (
//     <div className="border border-white/10 rounded-xl overflow-hidden">

//       {/* 🔧 TOOLBAR */}
//       <div className="flex flex-wrap gap-2 p-3 bg-white/5 border-b border-white/10 text-sm">

//         <button
//           onClick={() => editor.chain().focus().toggleBold().run()}
//           className="px-2 py-1 bg-white/10 rounded"
//         >
//           Bold
//         </button>

//         <button
//           onClick={() => editor.chain().focus().toggleItalic().run()}
//           className="px-2 py-1 bg-white/10 rounded"
//         >
//           Italic
//         </button>

//         <button
//           onClick={() =>
//             editor.chain().focus().toggleHeading({ level: 2 }).run()
//           }
//           className="px-2 py-1 bg-white/10 rounded"
//         >
//           H2
//         </button>

//         <button
//           onClick={() =>
//             editor.chain().focus().toggleBulletList().run()
//           }
//           className="px-2 py-1 bg-white/10 rounded"
//         >
//           List
//         </button>

//         {/* 📷 IMAGE UPLOAD */}
//         <label className="px-2 py-1 bg-purple-500 rounded cursor-pointer">
//           {loading ? "Uploading..." : "Image"}
//           <input
//             type="file"
//             hidden
//             onChange={handleImageUpload}
//           />
//         </label>
//       </div>

//       {/* 📝 EDITOR */}
//       <EditorContent
//         editor={editor}
//         className="p-4 min-h-[200px] bg-black text-white"
//       />

//       {/* 👁 PREVIEW */}
//       <div className="border-t border-white/10 p-4 bg-white/5">
//         <p className="text-xs text-zinc-400 mb-2">Preview</p>

//         <div
//           className="prose prose-invert max-w-none"
//           dangerouslySetInnerHTML={{
//             __html: editor.getHTML(),
//           }}
//         />
//       </div>
//     </div>
//   );
// }



"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import { uploadMedia } from "@/services/api";
import { useEffect, useState } from "react";

export default function Editor({ content, onChange }: any) {
  const [loading, setLoading] = useState(false);
  const [mounted, setMounted] = useState(false);

  // ✅ Fix SSR hydration issue
  useEffect(() => {
    setMounted(true);
  }, []);

  const editor = useEditor({
    immediatelyRender: false, // 🔥 FIX: SSR crash
    extensions: [
      StarterKit,
      Image,
    ],
    content: content || "",
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
  });

  // ❌ Prevent rendering before client mount
  if (!mounted || !editor) return null;

  // 📤 Upload + Insert Image
  const handleImageUpload = async (e: any) => {
    const file = e.target.files[0];
    if (!file) return;

    setLoading(true);

    try {
      const res = await uploadMedia(file);

      if (!res.error) {
        editor
          .chain()
          .focus()
          .setImage({ src: res.url })
          .run();
      } else {
        alert(res.error);
      }
    } catch (err) {
      console.error(err);
      alert("Upload failed");
    }

    setLoading(false);
  };

  return (
    <div className="border border-white/10 rounded-xl overflow-hidden">

      {/* 🔧 TOOLBAR */}
      <div className="flex flex-wrap gap-2 p-3 bg-white/5 border-b border-white/10 text-sm">

        <button
          onClick={() => editor.chain().focus().toggleBold().run()}
          className="px-2 py-1 bg-white/10 rounded"
        >
          Bold
        </button>

        <button
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className="px-2 py-1 bg-white/10 rounded"
        >
          Italic
        </button>

        <button
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 2 }).run()
          }
          className="px-2 py-1 bg-white/10 rounded"
        >
          H2
        </button>

        <button
          onClick={() =>
            editor.chain().focus().toggleBulletList().run()
          }
          className="px-2 py-1 bg-white/10 rounded"
        >
          List
        </button>

        {/* 📷 IMAGE UPLOAD */}
        <label className="px-2 py-1 bg-purple-500 rounded cursor-pointer">
          {loading ? "Uploading..." : "Image"}
          <input
            type="file"
            hidden
            onChange={handleImageUpload}
          />
        </label>
      </div>

      {/* 📝 EDITOR */}
      <EditorContent
        editor={editor}
        className="p-4 min-h-[200px] bg-black text-white"
      />

      {/* 👁 PREVIEW */}
      <div className="border-t border-white/10 p-4 bg-white/5">
        <p className="text-xs text-zinc-400 mb-2">Preview</p>

        <div
          className="prose prose-invert max-w-none"
          dangerouslySetInnerHTML={{
            __html: editor.getHTML(),
          }}
        />
      </div>
    </div>
  );
}