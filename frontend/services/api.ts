// // // // // // // // // // // // // // // const BASE_URL = "http://localhost:5000/api";

// // // // // // // // // // // // // // // export const getToken = () =>
// // // // // // // // // // // // // // //   typeof window !== "undefined" ? localStorage.getItem("token") : "";

// // // // // // // // // // // // // // // // LOGIN
// // // // // // // // // // // // // // // export const loginUser = async (data: any) => {
// // // // // // // // // // // // // // //   const res = await fetch(`${BASE_URL}/auth/login`, {
// // // // // // // // // // // // // // //     method: "POST",
// // // // // // // // // // // // // // //     headers: { "Content-Type": "application/json" },
// // // // // // // // // // // // // // //     body: JSON.stringify(data),
// // // // // // // // // // // // // // //   });
// // // // // // // // // // // // // // //   return res.json();
// // // // // // // // // // // // // // // };

// // // // // // // // // // // // // // // // USERS (ADMIN)
// // // // // // // // // // // // // // // export const getUsers = async () => {
// // // // // // // // // // // // // // //   const res = await fetch(`${BASE_URL}/admin/users`, {
// // // // // // // // // // // // // // //     headers: { Authorization: getToken() || "" },
// // // // // // // // // // // // // // //   });
// // // // // // // // // // // // // // //   return res.json();
// // // // // // // // // // // // // // // };

// // // // // // // // // // // // // // // // STATS
// // // // // // // // // // // // // // // export const getStats = async () => {
// // // // // // // // // // // // // // //   const res = await fetch(`${BASE_URL}/admin/stats`, {
// // // // // // // // // // // // // // //     headers: { Authorization: getToken() || "" },
// // // // // // // // // // // // // // //   });
// // // // // // // // // // // // // // //   return res.json();
// // // // // // // // // // // // // // // };

// // // // // // // // // // // // // // // // PAGES
// // // // // // // // // // // // // // // export const getPages = async () => {
// // // // // // // // // // // // // // //   const res = await fetch(`${BASE_URL}/pages`);
// // // // // // // // // // // // // // //   return res.json();
// // // // // // // // // // // // // // // };

// // // // // // // // // // // // // // // export const createPage = async (data: any) => {
// // // // // // // // // // // // // // //   const res = await fetch(`${BASE_URL}/pages`, {
// // // // // // // // // // // // // // //     method: "POST",
// // // // // // // // // // // // // // //     headers: {
// // // // // // // // // // // // // // //       "Content-Type": "application/json",
// // // // // // // // // // // // // // //       Authorization: getToken() || "",
// // // // // // // // // // // // // // //     },
// // // // // // // // // // // // // // //     body: JSON.stringify(data),
// // // // // // // // // // // // // // //   });
// // // // // // // // // // // // // // //   return res.json();
// // // // // // // // // // // // // // // };

// // // // // // // // // // // // // // // export const getPageBySlug = async (slug: string) => {
// // // // // // // // // // // // // // //   const res = await fetch(`${BASE_URL}/pages/${slug}`);
// // // // // // // // // // // // // // //   return res.json();
// // // // // // // // // // // // // // // };


// // // // // // // // // // // // // // const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

// // // // // // // // // // // // // // // GET TOKEN
// // // // // // // // // // // // // // export const getToken = () => {
// // // // // // // // // // // // // //   if (typeof window === "undefined") return "";
// // // // // // // // // // // // // //   return localStorage.getItem("token") || "";
// // // // // // // // // // // // // // };

// // // // // // // // // // // // // // // GENERIC FETCH WRAPPER (BEST PRACTICE)
// // // // // // // // // // // // // // const fetchAPI = async (url: string, options: any = {}) => {
// // // // // // // // // // // // // //   try {
// // // // // // // // // // // // // //     const res = await fetch(`${BASE_URL}${url}`, options);

// // // // // // // // // // // // // //     const data = await res.json();

// // // // // // // // // // // // // //     if (!res.ok) {
// // // // // // // // // // // // // //       throw new Error(data.msg || "Something went wrong");
// // // // // // // // // // // // // //     }

// // // // // // // // // // // // // //     return data;
// // // // // // // // // // // // // //   } catch (err: any) {
// // // // // // // // // // // // // //     console.error("API ERROR:", err.message);
// // // // // // // // // // // // // //     return { error: err.message };
// // // // // // // // // // // // // //   }
// // // // // // // // // // // // // // };

// // // // // // // // // // // // // // // 🔐 LOGIN
// // // // // // // // // // // // // // export const loginUser = (data: any) =>
// // // // // // // // // // // // // //   fetchAPI("/auth/login", {
// // // // // // // // // // // // // //     method: "POST",
// // // // // // // // // // // // // //     headers: { "Content-Type": "application/json" },
// // // // // // // // // // // // // //     body: JSON.stringify(data),
// // // // // // // // // // // // // //   });

// // // // // // // // // // // // // // // 👥 GET USERS (ADMIN)
// // // // // // // // // // // // // // export const getUsers = () =>
// // // // // // // // // // // // // //   fetchAPI("/admin/users", {
// // // // // // // // // // // // // //     headers: {
// // // // // // // // // // // // // //       Authorization: `Bearer ${getToken()}`,
// // // // // // // // // // // // // //     },
// // // // // // // // // // // // // //   });

// // // // // // // // // // // // // // // 📊 GET STATS
// // // // // // // // // // // // // // export const getStats = () =>
// // // // // // // // // // // // // //   fetchAPI("/admin/stats", {
// // // // // // // // // // // // // //     headers: {
// // // // // // // // // // // // // //       Authorization: `Bearer ${getToken()}`,
// // // // // // // // // // // // // //     },
// // // // // // // // // // // // // //   });

// // // // // // // // // // // // // // // 📄 GET ALL PAGES
// // // // // // // // // // // // // // export const getPages = () =>
// // // // // // // // // // // // // //   fetchAPI("/pages");

// // // // // // // // // // // // // // // ➕ CREATE PAGE
// // // // // // // // // // // // // // export const createPage = (data: any) =>
// // // // // // // // // // // // // //   fetchAPI("/pages", {
// // // // // // // // // // // // // //     method: "POST",
// // // // // // // // // // // // // //     headers: {
// // // // // // // // // // // // // //       "Content-Type": "application/json",
// // // // // // // // // // // // // //       Authorization: `Bearer ${getToken()}`,
// // // // // // // // // // // // // //     },
// // // // // // // // // // // // // //     body: JSON.stringify(data),
// // // // // // // // // // // // // //   });

// // // // // // // // // // // // // // // 📄 GET PAGE BY SLUG
// // // // // // // // // // // // // // export const getPageBySlug = (slug: string) =>
// // // // // // // // // // // // // //   fetchAPI(`/pages/${slug}`);




// // // // // // // // // // // // // const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

// // // // // // // // // // // // // // GET TOKEN
// // // // // // // // // // // // // export const getToken = () => {
// // // // // // // // // // // // //   if (typeof window === "undefined") return "";
// // // // // // // // // // // // //   return localStorage.getItem("token") || "";
// // // // // // // // // // // // // };

// // // // // // // // // // // // // // GENERIC FETCH WRAPPER (BEST PRACTICE)
// // // // // // // // // // // // // const fetchAPI = async (url: string, options: any = {}) => {
// // // // // // // // // // // // //   try {
// // // // // // // // // // // // //     const res = await fetch(`${BASE_URL}${url}`, options);

// // // // // // // // // // // // //     const data = await res.json();

// // // // // // // // // // // // //     if (!res.ok) {
// // // // // // // // // // // // //       throw new Error(data.msg || "Something went wrong");
// // // // // // // // // // // // //     }

// // // // // // // // // // // // //     return data;
// // // // // // // // // // // // //   } catch (err: any) {
// // // // // // // // // // // // //     console.error("API ERROR:", err.message);
// // // // // // // // // // // // //     return { error: err.message };
// // // // // // // // // // // // //   }
// // // // // // // // // // // // // };

// // // // // // // // // // // // // // 🔐 LOGIN
// // // // // // // // // // // // // export const loginUser = (data: any) =>
// // // // // // // // // // // // //   fetchAPI("/auth/login", {
// // // // // // // // // // // // //     method: "POST",
// // // // // // // // // // // // //     headers: { "Content-Type": "application/json" },
// // // // // // // // // // // // //     body: JSON.stringify(data),
// // // // // // // // // // // // //   });

// // // // // // // // // // // // // // 👥 GET USERS (ADMIN)
// // // // // // // // // // // // // export const getUsers = () =>
// // // // // // // // // // // // //   fetchAPI("/admin/users", {
// // // // // // // // // // // // //     headers: {
// // // // // // // // // // // // //       Authorization: `Bearer ${getToken()}`,
// // // // // // // // // // // // //     },
// // // // // // // // // // // // //   });

// // // // // // // // // // // // // // 📊 GET STATS
// // // // // // // // // // // // // export const getStats = () =>
// // // // // // // // // // // // //   fetchAPI("/admin/stats", {
// // // // // // // // // // // // //     headers: {
// // // // // // // // // // // // //       Authorization: `Bearer ${getToken()}`,
// // // // // // // // // // // // //     },
// // // // // // // // // // // // //   });

// // // // // // // // // // // // // // 📄 GET ALL PAGES
// // // // // // // // // // // // // export const getPages = () =>
// // // // // // // // // // // // //   fetchAPI("/pages");

// // // // // // // // // // // // // // ➕ CREATE PAGE
// // // // // // // // // // // // // export const createPage = (data: any) =>
// // // // // // // // // // // // //   fetchAPI("/pages", {
// // // // // // // // // // // // //     method: "POST",
// // // // // // // // // // // // //     headers: {
// // // // // // // // // // // // //       "Content-Type": "application/json",
// // // // // // // // // // // // //       Authorization: `Bearer ${getToken()}`,
// // // // // // // // // // // // //     },
// // // // // // // // // // // // //     body: JSON.stringify(data),
// // // // // // // // // // // // //   });

// // // // // // // // // // // // // // 📄 GET PAGE BY SLUG
// // // // // // // // // // // // // export const getPageBySlug = (slug: string) =>
// // // // // // // // // // // // //   fetchAPI(`/pages/${slug}`);




// // // // // // // // // // // // const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

// // // // // // // // // // // // // ================= TOKEN =================
// // // // // // // // // // // // export const getToken = () => {
// // // // // // // // // // // //   if (typeof window === "undefined") return "";
// // // // // // // // // // // //   return localStorage.getItem("token") || "";
// // // // // // // // // // // // };

// // // // // // // // // // // // // ================= FETCH WRAPPER =================
// // // // // // // // // // // // const fetchAPI = async (url: string, options: any = {}) => {
// // // // // // // // // // // //   try {
// // // // // // // // // // // //     const res = await fetch(`${BASE_URL}${url}`, {
// // // // // // // // // // // //       ...options,
// // // // // // // // // // // //       headers: {
// // // // // // // // // // // //         "Content-Type": "application/json",
// // // // // // // // // // // //         ...(options.headers || {}),
// // // // // // // // // // // //       },
// // // // // // // // // // // //     });

// // // // // // // // // // // //     const data = await res.json();

// // // // // // // // // // // //     if (!res.ok) {
// // // // // // // // // // // //       throw new Error(data.msg || "Something went wrong");
// // // // // // // // // // // //     }

// // // // // // // // // // // //     return data;
// // // // // // // // // // // //   } catch (err: any) {
// // // // // // // // // // // //     console.error("API ERROR:", err.message);
// // // // // // // // // // // //     return { error: err.message };
// // // // // // // // // // // //   }
// // // // // // // // // // // // };

// // // // // // // // // // // // // ================= AUTH =================
// // // // // // // // // // // // export const loginUser = (data: any) =>
// // // // // // // // // // // //   fetchAPI("/auth/login", {
// // // // // // // // // // // //     method: "POST",
// // // // // // // // // // // //     body: JSON.stringify(data),
// // // // // // // // // // // //   });

// // // // // // // // // // // // // ================= ADMIN =================
// // // // // // // // // // // // export const getUsers = () =>
// // // // // // // // // // // //   fetchAPI("/admin/users", {
// // // // // // // // // // // //     headers: {
// // // // // // // // // // // //       Authorization: `Bearer ${getToken()}`,
// // // // // // // // // // // //     },
// // // // // // // // // // // //   });

// // // // // // // // // // // // export const getStats = () =>
// // // // // // // // // // // //   fetchAPI("/admin/stats", {
// // // // // // // // // // // //     headers: {
// // // // // // // // // // // //       Authorization: `Bearer ${getToken()}`,
// // // // // // // // // // // //     },
// // // // // // // // // // // //   });

// // // // // // // // // // // // // ================= PAGES =================

// // // // // // // // // // // // // GET ALL PAGES
// // // // // // // // // // // // export const getPages = () => fetchAPI("/pages");

// // // // // // // // // // // // // GET PAGE BY SLUG (public)
// // // // // // // // // // // // export const getPageBySlug = (slug: string) =>
// // // // // // // // // // // //   fetchAPI(`/pages/${slug}`);

// // // // // // // // // // // // // 🔥 NEW: GET PAGE BY ID (ADMIN)
// // // // // // // // // // // // export const getPageById = (id: string) =>
// // // // // // // // // // // //   fetchAPI(`/pages/id/${id}`, {
// // // // // // // // // // // //     headers: {
// // // // // // // // // // // //       Authorization: `Bearer ${getToken()}`,
// // // // // // // // // // // //     },
// // // // // // // // // // // //   });

// // // // // // // // // // // // // ➕ CREATE PAGE
// // // // // // // // // // // // export const createPage = (data: any) =>
// // // // // // // // // // // //   fetchAPI("/pages", {
// // // // // // // // // // // //     method: "POST",
// // // // // // // // // // // //     headers: {
// // // // // // // // // // // //       Authorization: `Bearer ${getToken()}`,
// // // // // // // // // // // //     },
// // // // // // // // // // // //     body: JSON.stringify(data),
// // // // // // // // // // // //   });

// // // // // // // // // // // // // ✏️ UPDATE PAGE
// // // // // // // // // // // // export const updatePage = (id: string, data: any) =>
// // // // // // // // // // // //   fetchAPI(`/pages/${id}`, {
// // // // // // // // // // // //     method: "PUT",
// // // // // // // // // // // //     headers: {
// // // // // // // // // // // //       Authorization: `Bearer ${getToken()}`,
// // // // // // // // // // // //     },
// // // // // // // // // // // //     body: JSON.stringify(data),
// // // // // // // // // // // //   });

// // // // // // // // // // // // // ❌ DELETE PAGE
// // // // // // // // // // // // export const deletePage = (id: string) =>
// // // // // // // // // // // //   fetchAPI(`/pages/${id}`, {
// // // // // // // // // // // //     method: "DELETE",
// // // // // // // // // // // //     headers: {
// // // // // // // // // // // //       Authorization: `Bearer ${getToken()}`,
// // // // // // // // // // // //     },
// // // // // // // // // // // //   });


// // // // // // // // // // // const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

// // // // // // // // // // // // ================= TOKEN =================
// // // // // // // // // // // export const getToken = () => {
// // // // // // // // // // //   if (typeof window === "undefined") return "";
// // // // // // // // // // //   return localStorage.getItem("token") || "";
// // // // // // // // // // // };

// // // // // // // // // // // // ================= FETCH WRAPPER =================
// // // // // // // // // // // const fetchAPI = async (url: string, options: any = {}) => {
// // // // // // // // // // //   try {
// // // // // // // // // // //     const isFormData = options.body instanceof FormData;

// // // // // // // // // // //     const res = await fetch(`${BASE_URL}${url}`, {
// // // // // // // // // // //       ...options,
// // // // // // // // // // //       headers: {
// // // // // // // // // // //         ...(isFormData ? {} : { "Content-Type": "application/json" }),
// // // // // // // // // // //         ...(options.headers || {}),
// // // // // // // // // // //       },
// // // // // // // // // // //     });

// // // // // // // // // // //     const data = await res.json();

// // // // // // // // // // //     if (!res.ok) {
// // // // // // // // // // //       throw new Error(data.msg || "Something went wrong");
// // // // // // // // // // //     }

// // // // // // // // // // //     return data;
// // // // // // // // // // //   } catch (err: any) {
// // // // // // // // // // //     console.error("API ERROR:", err.message);
// // // // // // // // // // //     return { error: err.message };
// // // // // // // // // // //   }
// // // // // // // // // // // };

// // // // // // // // // // // // ================= AUTH =================
// // // // // // // // // // // export const loginUser = (data: any) =>
// // // // // // // // // // //   fetchAPI("/auth/login", {
// // // // // // // // // // //     method: "POST",
// // // // // // // // // // //     body: JSON.stringify(data),
// // // // // // // // // // //   });

// // // // // // // // // // // // ================= ADMIN =================
// // // // // // // // // // // export const getUsers = () =>
// // // // // // // // // // //   fetchAPI("/admin/users", {
// // // // // // // // // // //     headers: {
// // // // // // // // // // //       Authorization: `Bearer ${getToken()}`,
// // // // // // // // // // //     },
// // // // // // // // // // //   });

// // // // // // // // // // // export const getStats = () =>
// // // // // // // // // // //   fetchAPI("/admin/stats", {
// // // // // // // // // // //     headers: {
// // // // // // // // // // //       Authorization: `Bearer ${getToken()}`,
// // // // // // // // // // //     },
// // // // // // // // // // //   });

// // // // // // // // // // // // ================= PAGES =================

// // // // // // // // // // // // GET ALL PAGES
// // // // // // // // // // // export const getPages = () => fetchAPI("/pages");

// // // // // // // // // // // // GET PAGE BY SLUG (public)
// // // // // // // // // // // export const getPageBySlug = (slug: string) =>
// // // // // // // // // // //   fetchAPI(`/pages/${slug}`);

// // // // // // // // // // // // GET PAGE BY ID (ADMIN)
// // // // // // // // // // // export const getPageById = (id: string) =>
// // // // // // // // // // //   fetchAPI(`/pages/id/${id}`, {
// // // // // // // // // // //     headers: {
// // // // // // // // // // //       Authorization: `Bearer ${getToken()}`,
// // // // // // // // // // //     },
// // // // // // // // // // //   });

// // // // // // // // // // // // CREATE PAGE
// // // // // // // // // // // export const createPage = (data: any) =>
// // // // // // // // // // //   fetchAPI("/pages", {
// // // // // // // // // // //     method: "POST",
// // // // // // // // // // //     headers: {
// // // // // // // // // // //       Authorization: `Bearer ${getToken()}`,
// // // // // // // // // // //     },
// // // // // // // // // // //     body: JSON.stringify(data),
// // // // // // // // // // //   });

// // // // // // // // // // // // UPDATE PAGE
// // // // // // // // // // // export const updatePage = (id: string, data: any) =>
// // // // // // // // // // //   fetchAPI(`/pages/${id}`, {
// // // // // // // // // // //     method: "PUT",
// // // // // // // // // // //     headers: {
// // // // // // // // // // //       Authorization: `Bearer ${getToken()}`,
// // // // // // // // // // //     },
// // // // // // // // // // //     body: JSON.stringify(data),
// // // // // // // // // // //   });

// // // // // // // // // // // // DELETE PAGE
// // // // // // // // // // // export const deletePage = (id: string) =>
// // // // // // // // // // //   fetchAPI(`/pages/${id}`, {
// // // // // // // // // // //     method: "DELETE",
// // // // // // // // // // //     headers: {
// // // // // // // // // // //       Authorization: `Bearer ${getToken()}`,
// // // // // // // // // // //     },
// // // // // // // // // // //   });

// // // // // // // // // // // // ================= MEDIA (🔥 NEW) =================

// // // // // // // // // // // // UPLOAD IMAGE
// // // // // // // // // // // export const uploadImage = (file: File) => {
// // // // // // // // // // //   const formData = new FormData();
// // // // // // // // // // //   formData.append("file", file);

// // // // // // // // // // //   return fetchAPI("/upload", {
// // // // // // // // // // //     method: "POST",
// // // // // // // // // // //     headers: {
// // // // // // // // // // //       Authorization: `Bearer ${getToken()}`,
// // // // // // // // // // //     },
// // // // // // // // // // //     body: formData,
// // // // // // // // // // //   });
// // // // // // // // // // // };

// // // // // // // // // // // // GET ALL MEDIA FILES
// // // // // // // // // // // export const getMedia = () =>
// // // // // // // // // // //   fetchAPI("/media", {
// // // // // // // // // // //     headers: {
// // // // // // // // // // //       Authorization: `Bearer ${getToken()}`,
// // // // // // // // // // //     },
// // // // // // // // // // //   });

// // // // // // // // // // // // DELETE MEDIA
// // // // // // // // // // // export const deleteMedia = (id: string) =>
// // // // // // // // // // //   fetchAPI(`/media/${id}`, {
// // // // // // // // // // //     method: "DELETE",
// // // // // // // // // // //     headers: {
// // // // // // // // // // //       Authorization: `Bearer ${getToken()}`,
// // // // // // // // // // //     },
// // // // // // // // // // //   });


// // // // // // // // // // const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// // // // // // // // // // // ================= TOKEN =================
// // // // // // // // // // export const getToken = () => {
// // // // // // // // // //   if (typeof window === "undefined") return "";
// // // // // // // // // //   return localStorage.getItem("token") || "";
// // // // // // // // // // };

// // // // // // // // // // // ================= FETCH WRAPPER =================
// // // // // // // // // // const fetchAPI = async (url: string, options: any = {}) => {
// // // // // // // // // //   try {
// // // // // // // // // //     const isFormData = options.body instanceof FormData;

// // // // // // // // // //     const res = await fetch(`${BASE_URL}${url}`, {
// // // // // // // // // //       ...options,
// // // // // // // // // //       headers: {
// // // // // // // // // //         ...(isFormData ? {} : { "Content-Type": "application/json" }),
// // // // // // // // // //         ...(options.headers || {}),
// // // // // // // // // //       },
// // // // // // // // // //     });

// // // // // // // // // //     const data = await res.json();

// // // // // // // // // //     if (!res.ok) {
// // // // // // // // // //       throw new Error(data.msg || "Something went wrong");
// // // // // // // // // //     }

// // // // // // // // // //     return data;
// // // // // // // // // //   } catch (err: any) {
// // // // // // // // // //     console.error("API ERROR:", err.message);
// // // // // // // // // //     return { error: err.message };
// // // // // // // // // //   }
// // // // // // // // // // };

// // // // // // // // // // // ================= AUTH =================
// // // // // // // // // // export const loginUser = (data: any) =>
// // // // // // // // // //   fetchAPI("/auth/login", {
// // // // // // // // // //     method: "POST",
// // // // // // // // // //     body: JSON.stringify(data),
// // // // // // // // // //   });

// // // // // // // // // // // ================= ADMIN =================
// // // // // // // // // // export const getUsers = () =>
// // // // // // // // // //   fetchAPI("/admin/users", {
// // // // // // // // // //     headers: {
// // // // // // // // // //       Authorization: `Bearer ${getToken()}`,
// // // // // // // // // //     },
// // // // // // // // // //   });

// // // // // // // // // // export const getStats = () =>
// // // // // // // // // //   fetchAPI("/admin/stats", {
// // // // // // // // // //     headers: {
// // // // // // // // // //       Authorization: `Bearer ${getToken()}`,
// // // // // // // // // //     },
// // // // // // // // // //   });

// // // // // // // // // // // ================= PAGES =================

// // // // // // // // // // // GET ALL PAGES
// // // // // // // // // // export const getPages = () => fetchAPI("/pages");

// // // // // // // // // // // GET PAGE BY SLUG (public)
// // // // // // // // // // export const getPageBySlug = (slug: string) =>
// // // // // // // // // //   fetchAPI(`/pages/${slug}`);

// // // // // // // // // // // GET PAGE BY ID (admin)
// // // // // // // // // // export const getPageById = (id: string) =>
// // // // // // // // // //   fetchAPI(`/pages/id/${id}`, {
// // // // // // // // // //     headers: {
// // // // // // // // // //       Authorization: `Bearer ${getToken()}`,
// // // // // // // // // //     },
// // // // // // // // // //   });

// // // // // // // // // // // CREATE PAGE
// // // // // // // // // // export const createPage = (data: any) =>
// // // // // // // // // //   fetchAPI("/pages", {
// // // // // // // // // //     method: "POST",
// // // // // // // // // //     headers: {
// // // // // // // // // //       Authorization: `Bearer ${getToken()}`,
// // // // // // // // // //     },
// // // // // // // // // //     body: JSON.stringify(data),
// // // // // // // // // //   });

// // // // // // // // // // // UPDATE PAGE
// // // // // // // // // // export const updatePage = (id: string, data: any) =>
// // // // // // // // // //   fetchAPI(`/pages/${id}`, {
// // // // // // // // // //     method: "PUT",
// // // // // // // // // //     headers: {
// // // // // // // // // //       Authorization: `Bearer ${getToken()}`,
// // // // // // // // // //     },
// // // // // // // // // //     body: JSON.stringify(data),
// // // // // // // // // //   });

// // // // // // // // // // // DELETE PAGE
// // // // // // // // // // export const deletePage = (id: string) =>
// // // // // // // // // //   fetchAPI(`/pages/${id}`, {
// // // // // // // // // //     method: "DELETE",
// // // // // // // // // //     headers: {
// // // // // // // // // //       Authorization: `Bearer ${getToken()}`,
// // // // // // // // // //     },
// // // // // // // // // //   });

// // // // // // // // // // // ================= MEDIA =================

// // // // // // // // // // // GET ALL MEDIA
// // // // // // // // // // export const getMedia = () =>
// // // // // // // // // //   fetchAPI("/media", {
// // // // // // // // // //     headers: {
// // // // // // // // // //       Authorization: `Bearer ${getToken()}`,
// // // // // // // // // //     },
// // // // // // // // // //   });

// // // // // // // // // // // UPLOAD IMAGE (🔥 FIXED)
// // // // // // // // // // export const uploadMedia = async (file: File) => {
// // // // // // // // // //   const formData = new FormData();
// // // // // // // // // //   formData.append("file", file);

// // // // // // // // // //   return fetchAPI("/media", {
// // // // // // // // // //     method: "POST",
// // // // // // // // // //     headers: {
// // // // // // // // // //       Authorization: `Bearer ${getToken()}`,
// // // // // // // // // //     },
// // // // // // // // // //     body: formData,
// // // // // // // // // //   });
// // // // // // // // // // };

// // // // // // // // // // // DELETE MEDIA
// // // // // // // // // // export const deleteMedia = (id: string) =>
// // // // // // // // // //   fetchAPI(`/media/${id}`, {
// // // // // // // // // //     method: "DELETE",
// // // // // // // // // //     headers: {
// // // // // // // // // //       Authorization: `Bearer ${getToken()}`,
// // // // // // // // // //     },
// // // // // // // // // //   });



// // // // // // // // // const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// // // // // // // // // // ================= TOKEN =================
// // // // // // // // // export const getToken = () => {
// // // // // // // // //   if (typeof window === "undefined") return "";
// // // // // // // // //   return localStorage.getItem("token") || "";
// // // // // // // // // };

// // // // // // // // // // ================= FETCH WRAPPER =================
// // // // // // // // // const fetchAPI = async (url: string, options: any = {}) => {
// // // // // // // // //   try {
// // // // // // // // //     const token = getToken();
// // // // // // // // //     const isFormData = options.body instanceof FormData;

// // // // // // // // //     const res = await fetch(`${BASE_URL}${url}`, {
// // // // // // // // //       ...options,
// // // // // // // // //       headers: {
// // // // // // // // //         ...(isFormData ? {} : { "Content-Type": "application/json" }),
// // // // // // // // //         ...(token ? { Authorization: `Bearer ${token}` } : {}),
// // // // // // // // //         ...(options.headers || {}),
// // // // // // // // //       },
// // // // // // // // //     });

// // // // // // // // //     const data = await res.json();

// // // // // // // // //     if (!res.ok) {
// // // // // // // // //       throw new Error(data.msg || "Something went wrong");
// // // // // // // // //     }

// // // // // // // // //     return data;

// // // // // // // // //   } catch (err: any) {
// // // // // // // // //     console.error("API ERROR:", err.message);
// // // // // // // // //     return { error: err.message };
// // // // // // // // //   }
// // // // // // // // // };

// // // // // // // // // // ================= AUTH =================
// // // // // // // // // export const loginUser = (data: any) =>
// // // // // // // // //   fetchAPI("/auth/login", {
// // // // // // // // //     method: "POST",
// // // // // // // // //     body: JSON.stringify(data),
// // // // // // // // //   });

// // // // // // // // // // ================= ADMIN =================
// // // // // // // // // export const getUsers = () => fetchAPI("/admin/users");
// // // // // // // // // export const getStats = () => fetchAPI("/admin/stats");

// // // // // // // // // // ================= PAGES =================
// // // // // // // // // export const getPages = () => fetchAPI("/pages");

// // // // // // // // // export const getPageBySlug = (slug: string) =>
// // // // // // // // //   fetchAPI(`/pages/${slug}`);

// // // // // // // // // export const getPageById = (id: string) =>
// // // // // // // // //   fetchAPI(`/pages/id/${id}`);

// // // // // // // // // export const createPage = (data: any) =>
// // // // // // // // //   fetchAPI("/pages", {
// // // // // // // // //     method: "POST",
// // // // // // // // //     body: JSON.stringify(data),
// // // // // // // // //   });

// // // // // // // // // export const updatePage = (id: string, data: any) =>
// // // // // // // // //   fetchAPI(`/pages/${id}`, {
// // // // // // // // //     method: "PUT",
// // // // // // // // //     body: JSON.stringify(data),
// // // // // // // // //   });

// // // // // // // // // export const deletePage = (id: string) =>
// // // // // // // // //   fetchAPI(`/pages/${id}`, {
// // // // // // // // //     method: "DELETE",
// // // // // // // // //   });

// // // // // // // // // // ================= MEDIA =================
// // // // // // // // // export const getMedia = () => fetchAPI("/media");

// // // // // // // // // export const uploadMedia = (file: File) => {
// // // // // // // // //   const formData = new FormData();
// // // // // // // // //   formData.append("file", file);

// // // // // // // // //   return fetchAPI("/media", {
// // // // // // // // //     method: "POST",
// // // // // // // // //     body: formData,
// // // // // // // // //   });
// // // // // // // // // };

// // // // // // // // // export const deleteMedia = (id: string) =>
// // // // // // // // //   fetchAPI(`/media/${id}`, {
// // // // // // // // //     method: "DELETE",
// // // // // // // // //   });



// // // // // // // // const BASE_URL =
// // // // // // // //   process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// // // // // // // // // ================= TOKEN =================
// // // // // // // // export const getToken = () => {
// // // // // // // //   if (typeof window === "undefined") return null;
// // // // // // // //   return localStorage.getItem("token");
// // // // // // // // };

// // // // // // // // // ================= LOGOUT =================
// // // // // // // // const forceLogout = () => {
// // // // // // // //   if (typeof window !== "undefined") {
// // // // // // // //     localStorage.removeItem("token");
// // // // // // // //     localStorage.removeItem("user");

// // // // // // // //     // prevent infinite reload loop
// // // // // // // //     if (window.location.pathname !== "/login") {
// // // // // // // //       window.location.href = "/login";
// // // // // // // //     }
// // // // // // // //   }
// // // // // // // // };

// // // // // // // // // ================= FETCH WRAPPER =================
// // // // // // // // const fetchAPI = async (url: string, options: any = {}) => {
// // // // // // // //   try {
// // // // // // // //     const token = getToken();
// // // // // // // //     const isFormData = options.body instanceof FormData;

// // // // // // // //     const headers: any = {
// // // // // // // //       ...(isFormData ? {} : { "Content-Type": "application/json" }),
// // // // // // // //       ...(options.headers || {}),
// // // // // // // //     };

// // // // // // // //     // ✅ Attach token (TRY BOTH FORMATS SAFE)
// // // // // // // //     if (token) {
// // // // // // // //       headers["Authorization"] = `Bearer ${token}`;
// // // // // // // //       headers["x-auth-token"] = token; // fallback for backend
// // // // // // // //     }

// // // // // // // //     const res = await fetch(`${BASE_URL}${url}`, {
// // // // // // // //       ...options,
// // // // // // // //       headers,
// // // // // // // //     });

// // // // // // // //     // ⚠️ Sometimes backend sends empty body
// // // // // // // //     let data: any = {};
// // // // // // // //     try {
// // // // // // // //       data = await res.json();
// // // // // // // //     } catch {
// // // // // // // //       data = {};
// // // // // // // //     }

// // // // // // // //     // ================= HANDLE AUTH =================
// // // // // // // //     if (res.status === 401) {
// // // // // // // //       console.error("❌ Unauthorized - session expired");
// // // // // // // //       forceLogout();
// // // // // // // //       return { error: "Unauthorized" };
// // // // // // // //     }

// // // // // // // //     // ================= OTHER ERRORS =================
// // // // // // // //     if (!res.ok) {
// // // // // // // //       const message =
// // // // // // // //         data?.msg || data?.message || "Something went wrong";
// // // // // // // //       throw new Error(message);
// // // // // // // //     }

// // // // // // // //     return data;
// // // // // // // //   } catch (err: any) {
// // // // // // // //     console.error("API ERROR:", err.message);
// // // // // // // //     return { error: err.message };
// // // // // // // //   }
// // // // // // // // };

// // // // // // // // // ================= AUTH =================
// // // // // // // // export const loginUser = async (data: any) => {
// // // // // // // //   const res = await fetchAPI("/auth/login", {
// // // // // // // //     method: "POST",
// // // // // // // //     body: JSON.stringify(data),
// // // // // // // //   });

// // // // // // // //   // ✅ SAVE TOKEN HERE (IMPORTANT)
// // // // // // // //   if (res?.token) {
// // // // // // // //     localStorage.setItem("token", res.token);
// // // // // // // //     localStorage.setItem("user", JSON.stringify(res.user || {}));
// // // // // // // //   }

// // // // // // // //   return res;
// // // // // // // // };

// // // // // // // // // ================= ADMIN =================
// // // // // // // // export const getUsers = () => fetchAPI("/admin/users");
// // // // // // // // export const getStats = () => fetchAPI("/admin/stats");

// // // // // // // // // ================= PAGES =================
// // // // // // // // export const getPages = () => fetchAPI("/pages");

// // // // // // // // export const getPageBySlug = (slug: string) =>
// // // // // // // //   fetchAPI(`/pages/${slug}`);

// // // // // // // // export const getPageById = (id: string) =>
// // // // // // // //   fetchAPI(`/pages/id/${id}`);

// // // // // // // // export const createPage = (data: any) =>
// // // // // // // //   fetchAPI("/pages", {
// // // // // // // //     method: "POST",
// // // // // // // //     body: JSON.stringify(data),
// // // // // // // //   });

// // // // // // // // export const updatePage = (id: string, data: any) =>
// // // // // // // //   fetchAPI(`/pages/${id}`, {
// // // // // // // //     method: "PUT",
// // // // // // // //     body: JSON.stringify(data),
// // // // // // // //   });

// // // // // // // // export const deletePage = (id: string) =>
// // // // // // // //   fetchAPI(`/pages/${id}`, {
// // // // // // // //     method: "DELETE",
// // // // // // // //   });

// // // // // // // // // ================= MEDIA =================
// // // // // // // // export const getMedia = () => fetchAPI("/media");

// // // // // // // // export const uploadMedia = (file: File) => {
// // // // // // // //   const formData = new FormData();
// // // // // // // //   formData.append("file", file);

// // // // // // // //   return fetchAPI("/media", {
// // // // // // // //     method: "POST",
// // // // // // // //     body: formData,
// // // // // // // //   });
// // // // // // // // };

// // // // // // // // export const deleteMedia = (id: string) =>
// // // // // // // //   fetchAPI(`/media/${id}`, {
// // // // // // // //     method: "DELETE",
// // // // // // // //   });



// // // // // // // const BASE_URL =
// // // // // // //   process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// // // // // // // // ================= TOKEN =================
// // // // // // // export const getToken = () => {
// // // // // // //   if (typeof window === "undefined") return null;
// // // // // // //   const token = localStorage.getItem("token");
// // // // // // //   return token && token !== "null" && token !== "undefined"
// // // // // // //     ? token
// // // // // // //     : null;
// // // // // // // };

// // // // // // // // ================= LOGOUT =================
// // // // // // // const forceLogout = () => {
// // // // // // //   if (typeof window !== "undefined") {
// // // // // // //     localStorage.removeItem("token");
// // // // // // //     localStorage.removeItem("user");

// // // // // // //     // prevent redirect loop
// // // // // // //     if (!window.location.pathname.includes("/login")) {
// // // // // // //       window.location.href = "/login";
// // // // // // //     }
// // // // // // //   }
// // // // // // // };

// // // // // // // // ================= FETCH WRAPPER =================
// // // // // // // const fetchAPI = async (url: string, options: any = {}) => {
// // // // // // //   try {
// // // // // // //     const token = getToken();
// // // // // // //     const isFormData = options.body instanceof FormData;

// // // // // // //     const headers: any = {
// // // // // // //       ...(isFormData ? {} : { "Content-Type": "application/json" }),
// // // // // // //       ...(options.headers || {}),
// // // // // // //     };

// // // // // // //     // ✅ Attach token (supports both backend types)
// // // // // // //     if (token) {
// // // // // // //       headers["Authorization"] = `Bearer ${token}`;
// // // // // // //       headers["x-auth-token"] = token;
// // // // // // //     }

// // // // // // //     const res = await fetch(`${BASE_URL}${url}`, {
// // // // // // //       ...options,
// // // // // // //       headers,
// // // // // // //     });

// // // // // // //     // ✅ Safe JSON parse
// // // // // // //     let data: any = {};
// // // // // // //     const contentType = res.headers.get("content-type");

// // // // // // //     if (contentType && contentType.includes("application/json")) {
// // // // // // //       try {
// // // // // // //         data = await res.json();
// // // // // // //       } catch {
// // // // // // //         data = {};
// // // // // // //       }
// // // // // // //     }

// // // // // // //     // ================= AUTH HANDLING =================
// // // // // // //     if (res.status === 401) {
// // // // // // //       console.warn("❌ Unauthorized → logging out");
// // // // // // //       forceLogout();
// // // // // // //       return { error: "Unauthorized" };
// // // // // // //     }

// // // // // // //     // ================= ERROR HANDLING =================
// // // // // // //     if (!res.ok) {
// // // // // // //       const message =
// // // // // // //         data?.msg ||
// // // // // // //         data?.message ||
// // // // // // //         `Error ${res.status}: ${res.statusText}`;

// // // // // // //       throw new Error(message);
// // // // // // //     }

// // // // // // //     return data;
// // // // // // //   } catch (err: any) {
// // // // // // //     console.error("API ERROR:", err.message);
// // // // // // //     return { error: err.message };
// // // // // // //   }
// // // // // // // };

// // // // // // // // ================= AUTH =================
// // // // // // // export const loginUser = async (data: any) => {
// // // // // // //   const res = await fetchAPI("/auth/login", {
// // // // // // //     method: "POST",
// // // // // // //     body: JSON.stringify(data),
// // // // // // //   });

// // // // // // //   // ✅ Save token safely
// // // // // // //   if (res?.token) {
// // // // // // //     localStorage.setItem("token", res.token);
// // // // // // //     localStorage.setItem("user", JSON.stringify(res.user || {}));
// // // // // // //   }

// // // // // // //   return res;
// // // // // // // };

// // // // // // // // ================= ADMIN =================
// // // // // // // export const getUsers = () => fetchAPI("/admin/users");
// // // // // // // export const getStats = () => fetchAPI("/admin/stats");

// // // // // // // // ================= PAGES =================
// // // // // // // export const getPages = () => fetchAPI("/pages");

// // // // // // // export const getPageBySlug = (slug: string) =>
// // // // // // //   fetchAPI(`/pages/${slug}`);

// // // // // // // export const getPageById = (id: string) =>
// // // // // // //   fetchAPI(`/pages/id/${id}`);

// // // // // // // export const createPage = (data: any) =>
// // // // // // //   fetchAPI("/pages", {
// // // // // // //     method: "POST",
// // // // // // //     body: JSON.stringify(data),
// // // // // // //   });

// // // // // // // export const updatePage = (id: string, data: any) =>
// // // // // // //   fetchAPI(`/pages/${id}`, {
// // // // // // //     method: "PUT",
// // // // // // //     body: JSON.stringify(data),
// // // // // // //   });

// // // // // // // export const deletePage = (id: string) =>
// // // // // // //   fetchAPI(`/pages/${id}`, {
// // // // // // //     method: "DELETE",
// // // // // // //   });

// // // // // // // // ================= MEDIA =================
// // // // // // // export const getMedia = () => fetchAPI("/media");

// // // // // // // export const uploadMedia = (file: File) => {
// // // // // // //   const formData = new FormData();
// // // // // // //   formData.append("file", file);

// // // // // // //   return fetchAPI("/media", {
// // // // // // //     method: "POST",
// // // // // // //     body: formData,
// // // // // // //   });
// // // // // // // };

// // // // // // // export const deleteMedia = (id: string) =>
// // // // // // //   fetchAPI(`/media/${id}`, {
// // // // // // //     method: "DELETE",
// // // // // // //   });



// // // // // // const BASE_URL =
// // // // // //   process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// // // // // // // ================= TOKEN =================
// // // // // // export const getToken = () => {
// // // // // //   if (typeof window === "undefined") return null;
// // // // // //   return localStorage.getItem("token");
// // // // // // };

// // // // // // // ================= LOGOUT =================
// // // // // // const forceLogout = () => {
// // // // // //   if (typeof window !== "undefined") {
// // // // // //     localStorage.removeItem("token");
// // // // // //     localStorage.removeItem("user");

// // // // // //     if (window.location.pathname !== "/login") {
// // // // // //       window.location.href = "/login";
// // // // // //     }
// // // // // //   }
// // // // // // };

// // // // // // // ================= FETCH =================
// // // // // // export const fetchAPI = async (url: string, options: any = {}) => {
// // // // // //   try {
// // // // // //     const token = getToken();
// // // // // //     const isFormData = options.body instanceof FormData;

// // // // // //     const headers: any = {
// // // // // //       ...(isFormData ? {} : { "Content-Type": "application/json" }),
// // // // // //       ...(options.headers || {}),
// // // // // //     };

// // // // // //     if (token) {
// // // // // //       headers["Authorization"] = `Bearer ${token}`;
// // // // // //       headers["x-auth-token"] = token;
// // // // // //     }

// // // // // //     const res = await fetch(`${BASE_URL}${url}`, {
// // // // // //       ...options,
// // // // // //       headers,
// // // // // //     });

// // // // // //     let data: any = {};
// // // // // //     try {
// // // // // //       data = await res.json();
// // // // // //     } catch {}

// // // // // //     if (res.status === 401) {
// // // // // //       forceLogout();
// // // // // //       return { error: "Unauthorized" };
// // // // // //     }

// // // // // //     if (!res.ok) {
// // // // // //       throw new Error(data?.msg || data?.message || "API Error");
// // // // // //     }

// // // // // //     return data;
// // // // // //   } catch (err: any) {
// // // // // //     console.error("API ERROR:", err.message);
// // // // // //     return { error: err.message };
// // // // // //   }
// // // // // // };

// // // // // // // ================= AUTH =================
// // // // // // export const loginUser = async (data: any) => {
// // // // // //   const res = await fetchAPI("/auth/login", {
// // // // // //     method: "POST",
// // // // // //     body: JSON.stringify(data),
// // // // // //   });

// // // // // //   if (res?.token) {
// // // // // //     localStorage.setItem("token", res.token);
// // // // // //     localStorage.setItem("user", JSON.stringify(res.user || {}));
// // // // // //   }

// // // // // //   return res;
// // // // // // };

// // // // // // // ================= ADMIN =================
// // // // // // export const getUsers = () => fetchAPI("/admin/users");
// // // // // // export const getStats = () => fetchAPI("/admin/stats");

// // // // // // // ================= PAGES =================
// // // // // // export const getPages = () => fetchAPI("/pages");

// // // // // // export const getPageBySlug = (slug: string) =>
// // // // // //   fetchAPI(`/pages/${slug}`);

// // // // // // export const getPageById = (id: string) =>
// // // // // //   fetchAPI(`/pages/id/${id}`);

// // // // // // export const createPage = (data: any) =>
// // // // // //   fetchAPI("/pages", {
// // // // // //     method: "POST",
// // // // // //     body: JSON.stringify(data),
// // // // // //   });

// // // // // // export const updatePage = (id: string, data: any) =>
// // // // // //   fetchAPI(`/pages/${id}`, {
// // // // // //     method: "PUT",
// // // // // //     body: JSON.stringify(data),
// // // // // //   });

// // // // // // export const deletePage = (id: string) =>
// // // // // //   fetchAPI(`/pages/${id}`, {
// // // // // //     method: "DELETE",
// // // // // //   });

// // // // // // // ================= MEDIA =================
// // // // // // export const getMedia = () => fetchAPI("/media");

// // // // // // export const uploadMedia = (file: File) => {
// // // // // //   const formData = new FormData();
// // // // // //   formData.append("file", file);

// // // // // //   return fetchAPI("/media", {
// // // // // //     method: "POST",
// // // // // //     body: formData,
// // // // // //   });
// // // // // // };

// // // // // // export const deleteMedia = (id: string) =>
// // // // // //   fetchAPI(`/media/${id}`, {
// // // // // //     method: "DELETE",
// // // // // //   });




// // // // // const BASE_URL =
// // // // //   process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// // // // // // ================= TOKEN =================
// // // // // export const getToken = () => {
// // // // //   if (typeof window === "undefined") return "";
// // // // //   return localStorage.getItem("token") || "";
// // // // // };

// // // // // // ================= LOGOUT =================
// // // // // const forceLogout = () => {
// // // // //   if (typeof window !== "undefined") {
// // // // //     localStorage.removeItem("token");
// // // // //     localStorage.removeItem("user");

// // // // //     if (!window.location.pathname.includes("/login")) {
// // // // //       window.location.href = "/login";
// // // // //     }
// // // // //   }
// // // // // };

// // // // // // ================= FETCH =================
// // // // // export const fetchAPI = async (url: string, options: any = {}) => {
// // // // //   try {
// // // // //     const token = getToken();
// // // // //     const isFormData = options.body instanceof FormData;

// // // // //     const headers: any = {
// // // // //       ...(isFormData ? {} : { "Content-Type": "application/json" }),
// // // // //       ...(token ? { Authorization: `Bearer ${token}` } : {}),
// // // // //       ...(options.headers || {}),
// // // // //     };

// // // // //     const res = await fetch(`${BASE_URL}${url}`, {
// // // // //       ...options,
// // // // //       headers,
// // // // //     });

// // // // //     const text = await res.text();
// // // // //     let data: any = {};

// // // // //     try {
// // // // //       data = text ? JSON.parse(text) : {};
// // // // //     } catch {
// // // // //       data = { msg: text };
// // // // //     }

// // // // //     // 🔐 AUTO LOGOUT
// // // // //     if (res.status === 401) {
// // // // //       forceLogout();
// // // // //       return { error: "Session expired" };
// // // // //     }

// // // // //     if (!res.ok) {
// // // // //       throw new Error(data?.msg || data?.message || "API Error");
// // // // //     }

// // // // //     return data;
// // // // //   } catch (err: any) {
// // // // //     console.error("API ERROR:", err.message);
// // // // //     return { error: err.message };
// // // // //   }
// // // // // };

// // // // // // ================= AUTH =================
// // // // // export const loginUser = async (data: any) => {
// // // // //   const res = await fetchAPI("/auth/login", {
// // // // //     method: "POST",
// // // // //     body: JSON.stringify(data),
// // // // //   });

// // // // //   if (res?.token) {
// // // // //     localStorage.setItem("token", res.token);
// // // // //     localStorage.setItem("user", JSON.stringify(res.user || {}));
// // // // //   }

// // // // //   return res;
// // // // // };




// // // // // // ================= ADMIN =================
// // // // // export const getUsers = () => fetchAPI("/admin/users");
// // // // // export const getStats = () => fetchAPI("/admin/stats");

// // // // // // ================= PAGES =================
// // // // // export const getPages = () => fetchAPI("/pages");

// // // // // export const getPageBySlug = (slug: string) =>
// // // // //   fetchAPI(`/pages/${slug}`);

// // // // // export const getPageById = (id: string) =>
// // // // //   fetchAPI(`/pages/id/${id}`);

// // // // // export const createPage = (data: any) =>
// // // // //   fetchAPI("/pages", {
// // // // //     method: "POST",
// // // // //     body: JSON.stringify(data),
// // // // //   });

// // // // // export const updatePage = (id: string, data: any) =>
// // // // //   fetchAPI(`/pages/${id}`, {
// // // // //     method: "PUT",
// // // // //     body: JSON.stringify(data),
// // // // //   });

// // // // // export const deletePage = (id: string) =>
// // // // //   fetchAPI(`/pages/${id}`, {
// // // // //     method: "DELETE",
// // // // //   });

// // // // // // ================= MEDIA =================
// // // // // export const getMedia = () => fetchAPI("/media");

// // // // // export const uploadMedia = (file: File) => {
// // // // //   const formData = new FormData();
// // // // //   formData.append("file", file);

// // // // //   return fetchAPI("/media", {
// // // // //     method: "POST",
// // // // //     body: formData,
// // // // //   });
// // // // // };

// // // // // export const deleteMedia = (id: string) =>
// // // // //   fetchAPI(`/media/${id}`, {
// // // // //     method: "DELETE",
// // // // //   });





// // // // const BASE_URL =
// // // //   process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// // // // // ================= TOKEN =================
// // // // export const getToken = () => {
// // // //   if (typeof window === "undefined") return null;
// // // //   return localStorage.getItem("token");
// // // // };

// // // // // ================= LOGOUT =================
// // // // const forceLogout = () => {
// // // //   if (typeof window !== "undefined") {
// // // //     localStorage.removeItem("token");
// // // //     localStorage.removeItem("user");

// // // //     // 🚫 avoid redirect loop
// // // //     const path = window.location.pathname;
// // // //     if (!path.includes("/login") && !path.includes("/signup")) {
// // // //       window.location.href = "/login";
// // // //     }
// // // //   }
// // // // };

// // // // // ================= FETCH =================
// // // // export const fetchAPI = async (url: string, options: any = {}) => {
// // // //   try {
// // // //     const token = getToken();
// // // //     const isFormData = options.body instanceof FormData;

// // // //     const headers: any = {
// // // //       ...(options.headers || {}),
// // // //       ...(isFormData ? {} : { "Content-Type": "application/json" }),
// // // //       ...(token ? { Authorization: `Bearer ${token}` } : {}),
// // // //     };

// // // //     const res = await fetch(`${BASE_URL}${url}`, {
// // // //       ...options,
// // // //       headers,
// // // //     });

// // // //     const text = await res.text();
// // // //     let data: any = {};

// // // //     try {
// // // //       data = text ? JSON.parse(text) : {};
// // // //     } catch {
// // // //       data = { msg: text };
// // // //     }

// // // //     // 🔐 AUTO LOGOUT ON 401
// // // //     if (res.status === 401) {
// // // //       forceLogout();
// // // //       return { error: "Session expired" };
// // // //     }

// // // //     if (!res.ok) {
// // // //       throw new Error(data?.msg || data?.message || "API Error");
// // // //     }

// // // //     return data;
// // // //   } catch (err: any) {
// // // //     console.error("API ERROR:", err.message);
// // // //     return { error: err.message };
// // // //   }
// // // // };

// // // // // ================= AUTH =================

// // // // // 🔐 REGISTER
// // // // export const registerUser = (data: any) =>
// // // //   fetchAPI("/auth/register", {
// // // //     method: "POST",
// // // //     body: JSON.stringify(data),
// // // //   });

// // // // // 🔐 LOGIN
// // // // export const loginUser = async (data: any) => {
// // // //   const res = await fetchAPI("/auth/login", {
// // // //     method: "POST",
// // // //     body: JSON.stringify(data),
// // // //   });

// // // //   if (res?.token) {
// // // //     localStorage.setItem("token", res.token);
// // // //     localStorage.setItem("user", JSON.stringify(res.user || {}));
// // // //   }

// // // //   return res;
// // // // };

// // // // // 🔓 LOGOUT (manual)
// // // // export const logoutUser = () => {
// // // //   if (typeof window !== "undefined") {
// // // //     localStorage.removeItem("token");
// // // //     localStorage.removeItem("user");
// // // //     window.location.href = "/login";
// // // //   }
// // // // };

// // // // // ================= ADMIN =================
// // // // export const getUsers = () => fetchAPI("/admin/users");
// // // // export const getStats = () => fetchAPI("/admin/stats");

// // // // // ================= PAGES =================
// // // // export const getPages = () => fetchAPI("/pages");

// // // // export const getPageBySlug = (slug: string) =>
// // // //   fetchAPI(`/pages/${slug}`);

// // // // export const getPageById = (id: string) =>
// // // //   fetchAPI(`/pages/id/${id}`);

// // // // export const createPage = (data: any) =>
// // // //   fetchAPI("/pages", {
// // // //     method: "POST",
// // // //     body: JSON.stringify(data),
// // // //   });

// // // // export const updatePage = (id: string, data: any) =>
// // // //   fetchAPI(`/pages/${id}`, {
// // // //     method: "PUT",
// // // //     body: JSON.stringify(data),
// // // //   });

// // // // export const deletePage = (id: string) =>
// // // //   fetchAPI(`/pages/${id}`, {
// // // //     method: "DELETE",
// // // //   });

// // // // // ================= MEDIA =================
// // // // export const getMedia = () => fetchAPI("/media");

// // // // export const uploadMedia = (file: File) => {
// // // //   const formData = new FormData();
// // // //   formData.append("file", file);

// // // //   return fetchAPI("/media", {
// // // //     method: "POST",
// // // //     body: formData,
// // // //   });
// // // // };

// // // // export const deleteMedia = (id: string) =>
// // // //   fetchAPI(`/media/${id}`, {
// // // //     method: "DELETE",
// // // //   });




// // // const BASE_URL =
// // //   process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// // // // ================= TOKEN =================
// // // export const getToken = (): string | null => {
// // //   if (typeof window === "undefined") return null;
// // //   return localStorage.getItem("token");
// // // };

// // // // ================= LOGOUT =================
// // // const forceLogout = () => {
// // //   if (typeof window !== "undefined") {
// // //     localStorage.removeItem("token");
// // //     localStorage.removeItem("user");

// // //     const path = window.location.pathname;

// // //     if (!path.includes("/login") && !path.includes("/signup")) {
// // //       window.location.href = "/login";
// // //     }
// // //   }
// // // };

// // // // ================= CORE FETCH WRAPPER =================
// // // export const fetchAPI = async (url: string, options: any = {}) => {
// // //   try {
// // //     const token = getToken();
// // //     const isFormData = options.body instanceof FormData;

// // //     const headers: any = {
// // //       ...(options.headers || {}),
// // //       ...(isFormData ? {} : { "Content-Type": "application/json" }),
// // //       ...(token ? { Authorization: `Bearer ${token}` } : {}),
// // //     };

// // //     const res = await fetch(`${BASE_URL}${url}`, {
// // //       ...options,
// // //       headers,
// // //     });

// // //     const text = await res.text();

// // //     let data: any = {};
// // //     try {
// // //       data = text ? JSON.parse(text) : {};
// // //     } catch {
// // //       data = { msg: text };
// // //     }

// // //     // ================= AUTO LOGOUT =================
// // //     if (res.status === 401) {
// // //       forceLogout();
// // //       return { error: "Session expired" };
// // //     }

// // //     if (!res.ok) {
// // //       throw new Error(data?.msg || data?.message || "API Error");
// // //     }

// // //     return data;
// // //   } catch (err: any) {
// // //     console.error("API ERROR:", err.message);
// // //     return { error: err.message };
// // //   }
// // // };

// // // // ======================================================
// // // // ======================== AUTH ========================
// // // // ======================================================

// // // export const registerUser = (data: any) =>
// // //   fetchAPI("/auth/register", {
// // //     method: "POST",
// // //     body: JSON.stringify(data),
// // //   });

// // // export const loginUser = async (data: any) => {
// // //   const res = await fetchAPI("/auth/login", {
// // //     method: "POST",
// // //     body: JSON.stringify(data),
// // //   });

// // //   if (res?.token) {
// // //     localStorage.setItem("token", res.token);
// // //     localStorage.setItem("user", JSON.stringify(res.user || {}));
// // //   }

// // //   return res;
// // // };

// // // export const logoutUser = () => {
// // //   if (typeof window !== "undefined") {
// // //     localStorage.removeItem("token");
// // //     localStorage.removeItem("user");
// // //     window.location.href = "/login";
// // //   }
// // // };

// // // // ======================================================
// // // // ======================== ADMIN =======================
// // // // ======================================================

// // // export const getUsers = () => fetchAPI("/admin/users");

// // // export const getStats = () => fetchAPI("/admin/stats");

// // // // 🔥 FIXED: update user role (clean endpoint)
// // // export const updateUserRole = (id: string, role: string) =>
// // //   fetchAPI(`/admin/users/${id}/role`, {
// // //     method: "PUT",
// // //     body: JSON.stringify({ role }),
// // //   });

// // // // Optional: full user update (if needed later)
// // // export const updateUser = (id: string, data: any) =>
// // //   fetchAPI(`/admin/users/${id}`, {
// // //     method: "PUT",
// // //     body: JSON.stringify(data),
// // //   });

// // // // ======================================================
// // // // ======================== PAGES =======================
// // // // ======================================================

// // // export const getPages = () => fetchAPI("/pages");

// // // export const getPageBySlug = (slug: string) =>
// // //   fetchAPI(`/pages/${slug}`);

// // // export const getPageById = (id: string) =>
// // //   fetchAPI(`/pages/id/${id}`);

// // // export const createPage = (data: any) =>
// // //   fetchAPI("/pages", {
// // //     method: "POST",
// // //     body: JSON.stringify(data),
// // //   });

// // // export const updatePage = (id: string, data: any) =>
// // //   fetchAPI(`/pages/${id}`, {
// // //     method: "PUT",
// // //     body: JSON.stringify(data),
// // //   });

// // // export const deletePage = (id: string) =>
// // //   fetchAPI(`/pages/${id}`, {
// // //     method: "DELETE",
// // //   });

// // // // ======================================================
// // // // ======================== MEDIA =======================
// // // // ======================================================

// // // export const getMedia = () => fetchAPI("/media");

// // // export const uploadMedia = (file: File) => {
// // //   const formData = new FormData();
// // //   formData.append("file", file);

// // //   return fetchAPI("/media", {
// // //     method: "POST",
// // //     body: formData,
// // //   });
// // // };

// // // export const deleteMedia = (id: string) =>
// // //   fetchAPI(`/media/${id}`, {
// // //     method: "DELETE",
// // //   });



// // const BASE_URL =
// //   process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// // // ======================================================
// // // ======================= TOKEN ========================
// // // ======================================================
// // export const getToken = (): string | null => {
// //   if (typeof window === "undefined") return null;
// //   return localStorage.getItem("token");
// // };

// // // ======================================================
// // // ====================== LOGOUT ========================
// // // ======================================================
// // const forceLogout = () => {
// //   if (typeof window !== "undefined") {
// //     localStorage.removeItem("token");
// //     localStorage.removeItem("user");

// //     const path = window.location.pathname;

// //     if (!path.includes("/login") && !path.includes("/signup")) {
// //       window.location.href = "/login";
// //     }
// //   }
// // };

// // // ======================================================
// // // ================= CORE FETCH WRAPPER =================
// // // ======================================================
// // export const fetchAPI = async (url: string, options: any = {}) => {
// //   try {
// //     const token = getToken();
// //     const isFormData = options.body instanceof FormData;

// //     const headers: any = {
// //       ...(options.headers || {}),
// //       ...(isFormData ? {} : { "Content-Type": "application/json" }),
// //       ...(token ? { Authorization: `Bearer ${token}` } : {}),
// //     };

// //     const res = await fetch(`${BASE_URL}${url}`, {
// //       ...options,
// //       headers,
// //     });

// //     const text = await res.text();

// //     let data: any = {};
// //     try {
// //       data = text ? JSON.parse(text) : {};
// //     } catch {
// //       data = { msg: text };
// //     }

// //     // ================= AUTO LOGOUT =================
// //     if (res.status === 401) {
// //       forceLogout();
// //       return { error: "Session expired" };
// //     }

// //     if (!res.ok) {
// //       throw new Error(data?.msg || data?.message || "API Error");
// //     }

// //     return data;
// //   } catch (err: any) {
// //     console.error("API ERROR:", err.message);
// //     return { error: err.message };
// //   }
// // };

// // // ======================================================
// // // ======================== AUTH ========================
// // // ======================================================
// // export const registerUser = (data: any) =>
// //   fetchAPI("/auth/register", {
// //     method: "POST",
// //     body: JSON.stringify(data),
// //   });

// // export const loginUser = async (data: any) => {
// //   const res = await fetchAPI("/auth/login", {
// //     method: "POST",
// //     body: JSON.stringify(data),
// //   });

// //   if (res?.token) {
// //     localStorage.setItem("token", res.token);
// //     localStorage.setItem("user", JSON.stringify(res.user || {}));
// //   }

// //   return res;
// // };

// // export const logoutUser = () => {
// //   if (typeof window !== "undefined") {
// //     localStorage.removeItem("token");
// //     localStorage.removeItem("user");
// //     window.location.href = "/login";
// //   }
// // };

// // // ======================================================
// // // ======================== ADMIN =======================
// // // ======================================================
// // export const getUsers = () => fetchAPI("/admin/users");

// // export const getStats = () => fetchAPI("/admin/stats");

// // // ✅ FIXED ROLE UPDATE (THIS WAS YOUR ERROR)
// // export const updateUserRole = (id: string, role: string) =>
// //   fetchAPI(`/admin/users/${id}/role`, {
// //     method: "PUT",
// //     body: JSON.stringify({ role }),
// //   });

// // // optional full user update
// // export const updateUser = (id: string, data: any) =>
// //   fetchAPI(`/admin/users/${id}`, {
// //     method: "PUT",
// //     body: JSON.stringify(data),
// //   });

// // // ======================================================
// // // ======================== PAGES =======================
// // // ======================================================
// // export const getPages = () => fetchAPI("/pages");

// // export const getPageBySlug = (slug: string) =>
// //   fetchAPI(`/pages/${slug}`);

// // export const getPageById = (id: string) =>
// //   fetchAPI(`/pages/id/${id}`);

// // export const createPage = (data: any) =>
// //   fetchAPI("/pages", {
// //     method: "POST",
// //     body: JSON.stringify(data),
// //   });

// // export const updatePage = (id: string, data: any) =>
// //   fetchAPI(`/pages/${id}`, {
// //     method: "PUT",
// //     body: JSON.stringify(data),
// //   });

// // export const deletePage = (id: string) =>
// //   fetchAPI(`/pages/${id}`, {
// //     method: "DELETE",
// //   });

// // // ======================================================
// // // ======================== MEDIA =======================
// // // ======================================================
// // export const getMedia = () => fetchAPI("/media");

// // export const uploadMedia = (file: File) => {
// //   const formData = new FormData();
// //   formData.append("file", file);

// //   return fetchAPI("/media", {
// //     method: "POST",
// //     body: formData,
// //   });
// // };

// // export const deleteMedia = (id: string) =>
// //   fetchAPI(`/media/${id}`, {
// //     method: "DELETE",
// //   });




// const BASE_URL =
//   process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// // ======================================================
// // ======================= TOKEN ========================
// // ======================================================
// export const getToken = (): string | null => {
//   if (typeof window === "undefined") return null;
//   return localStorage.getItem("token");
// };

// // ======================================================
// // ====================== LOGOUT ========================
// // ======================================================
// const forceLogout = () => {
//   if (typeof window === "undefined") return;

//   localStorage.removeItem("token");
//   localStorage.removeItem("user");

//   const path = window.location.pathname;

//   if (!path.includes("/login") && !path.includes("/signup")) {
//     window.location.href = "/login";
//   }
// };

// // ======================================================
// // ================= CORE FETCH WRAPPER =================
// // ======================================================
// export const fetchAPI = async (url: string, options: any = {}) => {
//   try {
//     const token = getToken();
//     const isFormData = options.body instanceof FormData;

//     const headers: Record<string, string> = {
//       ...(options.headers || {}),
//       ...(isFormData ? {} : { "Content-Type": "application/json" }),
//       ...(token ? { Authorization: `Bearer ${token}` } : {}),
//     };

//     const res = await fetch(`${BASE_URL}${url}`, {
//       ...options,
//       headers,
//     });

//     const text = await res.text();

//     let data: any = {};
//     try {
//       data = text ? JSON.parse(text) : {};
//     } catch {
//       data = { msg: text };
//     }

//     // ================= AUTO LOGOUT =================
//     if (res.status === 401) {
//       forceLogout();
//       return { error: "Session expired" };
//     }

//     if (!res.ok) {
//       return {
//         error: data?.msg || data?.message || "API Error",
//       };
//     }

//     return data;
//   } catch (err: any) {
//     console.error("API ERROR:", err.message);
//     return { error: err.message };
//   }
// };

// // ======================================================
// // ======================== AUTH ========================
// // ======================================================
// export const registerUser = (data: any) =>
//   fetchAPI("/auth/register", {
//     method: "POST",
//     body: JSON.stringify(data),
//   });

// export const loginUser = async (data: any) => {
//   const res = await fetchAPI("/auth/login", {
//     method: "POST",
//     body: JSON.stringify(data),
//   });

//   if (res?.token && typeof window !== "undefined") {
//     localStorage.setItem("token", res.token);
//     localStorage.setItem("user", JSON.stringify(res.user || {}));
//   }

//   return res;
// };

// export const logoutUser = () => {
//   if (typeof window === "undefined") return;

//   localStorage.removeItem("token");
//   localStorage.removeItem("user");
//   window.location.href = "/login";
// };

// // ======================================================
// // ======================== ADMIN =======================
// // ======================================================
// export const getUsers = () => fetchAPI("/admin/users");

// export const getStats = () => fetchAPI("/admin/stats");

// export const updateUserRole = (id: string, role: string) =>
//   fetchAPI(`/admin/users/${id}/role`, {
//     method: "PUT",
//     body: JSON.stringify({ role }),
//   });

// export const updateUser = (id: string, data: any) =>
//   fetchAPI(`/admin/users/${id}`, {
//     method: "PUT",
//     body: JSON.stringify(data),
//   });

// // ======================================================
// // ======================== PAGES =======================
// // ======================================================
// export const getPages = () => fetchAPI("/pages");

// export const getPageBySlug = (slug: string) =>
//   fetchAPI(`/pages/${slug}`);

// export const getPageById = (id: string) =>
//   fetchAPI(`/pages/id/${id}`);

// export const createPage = (data: any) =>
//   fetchAPI("/pages", {
//     method: "POST",
//     body: JSON.stringify(data),
//   });

// export const updatePage = (id: string, data: any) =>
//   fetchAPI(`/pages/${id}`, {
//     method: "PUT",
//     body: JSON.stringify(data),
//   });

// export const deletePage = (id: string) =>
//   fetchAPI(`/pages/${id}`, {
//     method: "DELETE",
//   });

// // ======================================================
// // ======================== MEDIA =======================
// // ======================================================
// export const getMedia = () => fetchAPI("/media");

// export const uploadMedia = (file: File) => {
//   const formData = new FormData();
//   formData.append("file", file);

//   return fetchAPI("/media", {
//     method: "POST",
//     body: formData,
//   });
// };

// export const deleteMedia = (id: string) =>
//   fetchAPI(`/media/${id}`, {
//     method: "DELETE",
//   });




const BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// ======================================================
// ======================= TOKENS ========================
// ======================================================
export const getAccessToken = (): string | null => {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("accessToken");
};

export const getRefreshToken = (): string | null => {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("refreshToken");
};

// ======================================================
// ====================== SAVE AUTH ======================
// ======================================================
const saveAuth = (res: any) => {
  if (typeof window === "undefined") return;

  if (res?.accessToken) {
    localStorage.setItem("accessToken", res.accessToken);
    localStorage.setItem("refreshToken", res.refreshToken);
    localStorage.setItem("user", JSON.stringify(res.user || {}));
  }
};

// ======================================================
// ====================== LOGOUT =========================
// ======================================================
export const logoutUser = () => {
  if (typeof window === "undefined") return;

  localStorage.removeItem("accessToken");
  localStorage.removeItem("refreshToken");
  localStorage.removeItem("user");

  window.location.href = "/login";
};

// ======================================================
// ================= REFRESH TOKEN =======================
// ======================================================
const refreshAccessToken = async () => {
  const refreshToken = getRefreshToken();

  if (!refreshToken) return null;

  try {
    const res = await fetch(`${BASE_URL}/auth/refresh`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ refreshToken }),
    });

    const data = await res.json();

    if (data?.accessToken) {
      localStorage.setItem("accessToken", data.accessToken);
      return data.accessToken;
    }

    logoutUser();
    return null;
  } catch {
    logoutUser();
    return null;
  }
};

// ======================================================
// ================= CORE FETCH WRAPPER =================
// ======================================================
export const fetchAPI = async (url: string, options: any = {}) => {
  try {
    let token = getAccessToken();
    const isFormData = options.body instanceof FormData;

    let headers: Record<string, string> = {
      ...(options.headers || {}),
      ...(isFormData ? {} : { "Content-Type": "application/json" }),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };

    let res = await fetch(`${BASE_URL}${url}`, {
      ...options,
      headers,
    });

    // 🔁 AUTO REFRESH TOKEN
    if (res.status === 401) {
      const newToken = await refreshAccessToken();

      if (newToken) {
        headers.Authorization = `Bearer ${newToken}`;

        res = await fetch(`${BASE_URL}${url}`, {
          ...options,
          headers,
        });
      } else {
        return { error: "Session expired" };
      }
    }

    const text = await res.text();

    let data: any = {};
    try {
      data = text ? JSON.parse(text) : {};
    } catch {
      data = { msg: text };
    }

    if (!res.ok) {
      return {
        error: data?.msg || data?.message || "API Error",
      };
    }

    return data;
  } catch (err: any) {
    console.error("API ERROR:", err.message);
    return { error: err.message };
  }
};

// ======================================================
// ======================== AUTH =========================
// ======================================================
export const registerUser = (data: any) =>
  fetchAPI("/auth/register", {
    method: "POST",
    body: JSON.stringify(data),
  });

export const loginUser = async (data: any) => {
  const res = await fetchAPI("/auth/login", {
    method: "POST",
    body: JSON.stringify(data),
  });

  saveAuth(res); // ✅ IMPORTANT

  return res;
};

export const logout = logoutUser;

// ======================================================
// ================= EMAIL / PASSWORD ====================
// ======================================================
export const verifyEmail = (token: string) =>
  fetchAPI(`/auth/verify/${token}`);

export const forgotPassword = (email: string) =>
  fetchAPI("/auth/forgot-password", {
    method: "POST",
    body: JSON.stringify({ email }),
  });

export const resetPassword = (token: string, password: string) =>
  fetchAPI(`/auth/reset-password/${token}`, {
    method: "POST",
    body: JSON.stringify({ password }),
  });

// ======================================================
// ======================== ADMIN ========================
// ======================================================
export const getUsers = () => fetchAPI("/admin/users");

export const getStats = () => fetchAPI("/admin/stats");

export const updateUserRole = (id: string, role: string) =>
  fetchAPI(`/admin/users/${id}/role`, {
    method: "PUT",
    body: JSON.stringify({ role }),
  });

export const updateUser = (id: string, data: any) =>
  fetchAPI(`/admin/users/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });

// ======================================================
// ======================== PAGES ========================
// ======================================================
export const getPages = () => fetchAPI("/pages");

export const getPageBySlug = (slug: string) =>
  fetchAPI(`/pages/${slug}`);

export const createPage = (data: any) =>
  fetchAPI("/pages", {
    method: "POST",
    body: JSON.stringify(data),
  });

export const updatePage = (id: string, data: any) =>
  fetchAPI(`/pages/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });

export const deletePage = (id: string) =>
  fetchAPI(`/pages/${id}`, {
    method: "DELETE",
  });

// ======================================================
// ======================== MEDIA ========================
// ======================================================
export const getMedia = () => fetchAPI("/media");

export const uploadMedia = (file: File) => {
  const formData = new FormData();
  formData.append("file", file);

  return fetchAPI("/media", {
    method: "POST",
    body: formData,
  });
};

export const deleteMedia = (id: string) =>
  fetchAPI(`/media/${id}`, {
    method: "DELETE",
  });