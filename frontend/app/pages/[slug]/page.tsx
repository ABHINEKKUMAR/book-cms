// // // import { getPageBySlug } from "@/services/api";

// // // export default async function Page({ params }: any) {
// // //   const page = await getPageBySlug(params.slug);

// // //   return (
// // //     <div className="p-10">
// // //       <div dangerouslySetInnerHTML={{ __html: page.content }} />
// // //     </div>
// // //   );
// // // }


// // "use client";

// // import { useEffect, useState } from "react";
// // import { getPageBySlug } from "@/services/api";
// // import { useParams } from "next/navigation";

// // export default function PageView() {
// //   const { slug } = useParams();
// //   const [page, setPage] = useState<any>(null);

// //   useEffect(() => {
// //     load();
// //   }, []);

// //   const load = async () => {
// //     const res = await getPageBySlug(slug as string);
// //     setPage(res);
// //   };

// //   if (!page) return <p className="text-white p-10">Loading...</p>;

// //   return (
// //     <div className="p-10 text-white">
// //       <h1 className="text-4xl mb-4">{page.title}</h1>
// //       <div>{page.content}</div>
// //     </div>
// //   );
// // }





// "use client";

// import { useEffect, useState } from "react";
// import { getPageBySlug } from "@/services/api";
// import { useParams } from "next/navigation";
// import Head from "next/head";

// export default function PageView() {
//   const { slug } = useParams();
//   const [page, setPage] = useState<any>(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     if (slug) load();
//   }, [slug]);

//   const load = async () => {
//     try {
//       const res = await getPageBySlug(slug as string);

//       // ❌ If page not found or draft
//       if (!res || res.error || res.status !== "published") {
//         setPage(null);
//       } else {
//         setPage(res);
//       }
//     } catch {
//       setPage(null);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // ⏳ Loading
//   if (loading) {
//     return <p className="text-white p-10">Loading...</p>;
//   }

//   // ❌ Not Found / Draft
//   if (!page) {
//     return (
//       <div className="p-10 text-white text-center">
//         <h1 className="text-3xl mb-4">404</h1>
//         <p>Page not found</p>
//       </div>
//     );
//   }

//   return (
//     <>
//       {/* 🔍 SEO META */}
//       <Head>
//         <title>{page.seoTitle || page.title}</title>
//         <meta
//           name="description"
//           content={page.seoDescription || ""}
//         />
//       </Head>

//       <div className="min-h-screen bg-[#02040A] text-white px-6 py-10">
//         <div className="max-w-3xl mx-auto">

//           {/* 🏷 Title */}
//           <h1 className="text-4xl font-bold mb-6">
//             {page.title}
//           </h1>

//           {/* 📄 CONTENT (HTML render) */}
//           <div
//             className="prose prose-invert max-w-none"
//             dangerouslySetInnerHTML={{
//               __html: page.content,
//             }}
//           />

//         </div>
//       </div>
//     </>
//   );
// }



"use client";

import { useEffect, useState } from "react";
import { getPageBySlug } from "@/services/api";
import { useParams } from "next/navigation";

export default function PageView() {
  const { slug } = useParams();
  const [page, setPage] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (slug) load();
  }, [slug]);

  const load = async () => {
    try {
      const res = await getPageBySlug(slug as string);

      if (!res || res.error || res.status !== "published") {
        setPage(null);
      } else {
        setPage(res);
      }
    } catch {
      setPage(null);
    } finally {
      setLoading(false);
    }
  };

  // ================= LOADING =================
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#05070F] via-[#060A14] to-[#02040A] text-white p-10">
        <div className="max-w-3xl mx-auto space-y-4 animate-pulse">

          <div className="h-10 bg-white/10 rounded w-3/4"></div>
          <div className="h-4 bg-white/10 rounded w-full"></div>
          <div className="h-4 bg-white/10 rounded w-5/6"></div>
          <div className="h-4 bg-white/10 rounded w-2/3"></div>

        </div>
      </div>
    );
  }

  // ================= 404 =================
  if (!page) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#05070F] via-[#060A14] to-[#02040A] text-white flex items-center justify-center">
        <div className="text-center">

          <h1 className="text-5xl font-bold mb-4 text-red-400">404</h1>
          <p className="text-zinc-400">Page not found or not published</p>

        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#05070F] via-[#060A14] to-[#02040A] text-white">

      {/* ================= HERO ================= */}
      <div className="border-b border-white/10">
        <div className="max-w-3xl mx-auto px-6 py-12">

          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            {page.title}
          </h1>

          <div className="flex items-center gap-3 mt-4 text-sm text-zinc-400">

            <span className="px-2 py-1 bg-white/10 rounded">
              {page.status || "published"}
            </span>

            {page.updatedAt && (
              <span>
                Updated: {new Date(page.updatedAt).toDateString()}
              </span>
            )}

          </div>

        </div>
      </div>

      {/* ================= CONTENT ================= */}
      <div className="max-w-3xl mx-auto px-6 py-10">

        <article
          className="
            prose prose-invert max-w-none
            prose-headings:text-white
            prose-p:text-zinc-300
            prose-a:text-blue-400
            prose-strong:text-white
            prose-blockquote:border-l-blue-500
          "
          dangerouslySetInnerHTML={{
            __html: page.content,
          }}
        />

      </div>

    </div>
  );
}