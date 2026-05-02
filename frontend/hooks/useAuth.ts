// // // // // frontend/hooks/useAuth.ts

// // // // "use client";

// // // // import { useEffect, useState } from "react";

// // // // export const useAuth = () => {
// // // //   const [user, setUser] = useState<any>(null);
// // // //   const [loading, setLoading] = useState(true);

// // // //   useEffect(() => {
// // // //     const token = localStorage.getItem("token");

// // // //     if (!token) {
// // // //       setLoading(false);
// // // //       return;
// // // //     }

// // // //     try {
// // // //       // decode JWT (simple)
// // // //       const payload = JSON.parse(atob(token.split(".")[1]));
// // // //       setUser(payload);
// // // //     } catch (err) {
// // // //       console.error("Invalid token");
// // // //       localStorage.removeItem("token");
// // // //     }

// // // //     setLoading(false);
// // // //   }, []);

// // // //   return { user, loading };
// // // // };



// // // "use client";

// // // import { useEffect, useState } from "react";
// // // import { useRouter } from "next/navigation";

// // // type User = {
// // //   id?: string;
// // //   email?: string;
// // //   role?: string;
// // //   exp?: number;
// // // };

// // // export const useAuth = () => {
// // //   const [user, setUser] = useState<User | null>(null);
// // //   const [loading, setLoading] = useState(true);

// // //   const router = useRouter();

// // //   useEffect(() => {
// // //     const token = localStorage.getItem("token");

// // //     if (!token) {
// // //       setLoading(false);
// // //       return;
// // //     }

// // //     try {
// // //       const payload: User = JSON.parse(atob(token.split(".")[1]));

// // //       // ⛔ CHECK TOKEN EXPIRY
// // //       if (payload.exp && payload.exp * 1000 < Date.now()) {
// // //         logout();
// // //         return;
// // //       }

// // //       setUser(payload);
// // //     } catch (err) {
// // //       console.error("Invalid token");
// // //       logout();
// // //     }

// // //     setLoading(false);
// // //   }, []);

// // //   const logout = () => {
// // //     localStorage.removeItem("token");
// // //     localStorage.removeItem("user");
// // //     setUser(null);
// // //     router.push("/login");
// // //   };

// // //   return { user, loading, logout };
// // // };





// // "use client";

// // import { useEffect, useState } from "react";
// // import { useRouter } from "next/navigation";

// // export const useAuth = () => {
// //   const [user, setUser] = useState<any>(null);
// //   const [loading, setLoading] = useState(true);

// //   const router = useRouter();

// //   useEffect(() => {
// //     const token = localStorage.getItem("token");

// //     if (!token) {
// //       setLoading(false);
// //       return;
// //     }

// //     try {
// //       const payload = JSON.parse(atob(token.split(".")[1]));
// //       setUser(payload);
// //     } catch (err) {
// //       console.error("Invalid token");
// //       localStorage.removeItem("token");
// //       setUser(null);
// //     }

// //     setLoading(false);
// //   }, []);

// //   const logout = () => {
// //     localStorage.clear();
// //     router.push("/login");
// //   };

// //   return { user, loading, logout };
// // };


// "use client";

// import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";

// export const useAuth = () => {
//   const [user, setUser] = useState<any>(null);
//   const [loading, setLoading] = useState(true);

//   const router = useRouter();

//   // 🔥 INIT AUTH STATE
//   useEffect(() => {
//     try {
//       const token = localStorage.getItem("token");
//       const storedUser = localStorage.getItem("user");

//       if (token && storedUser) {
//         setUser(JSON.parse(storedUser)); // ✅ reliable
//       } else {
//         setUser(null);
//       }
//     } catch (err) {
//       console.error("Auth parse error");
//       localStorage.clear();
//       setUser(null);
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   // ✅ LOGIN (used by login + signup)
//   const login = (data: any) => {
//     localStorage.setItem("token", data.token);
//     localStorage.setItem("user", JSON.stringify(data.user));
//     setUser(data.user);
//   };

//   // ✅ LOGOUT
//   const logout = () => {
//     localStorage.clear();
//     setUser(null);
//     router.push("/login");
//   };

//   return { user, loading, login, logout };
// };


"use client";

import { useEffect, useState } from "react";

export const useAuth = () => {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // 🔥 INIT AUTH STATE
  useEffect(() => {
    const loadUser = () => {
      try {
        const token = localStorage.getItem("token");
        const storedUser = localStorage.getItem("user");

        if (!token || !storedUser) {
          setUser(null);
          return;
        }

        // ✅ Decode token
        const payload = JSON.parse(atob(token.split(".")[1]));

        // 🔥 Check expiry
        if (payload.exp * 1000 < Date.now()) {
          localStorage.clear();
          setUser(null);
          return;
        }

        setUser(JSON.parse(storedUser));
      } catch (err) {
        console.error("Auth error");
        localStorage.clear();
        setUser(null);
      }
    };

    loadUser();

    // 🔥 Sync across tabs
    window.addEventListener("storage", loadUser);

    setLoading(false);

    return () => window.removeEventListener("storage", loadUser);
  }, []);

  // ✅ LOGIN (used by login + signup)
  const login = (data: any) => {
    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));
    setUser(data.user);
  };

  // ✅ LOGOUT
  const logout = () => {
    localStorage.clear();
    setUser(null);
    window.location.href = "/login"; // 🔥 force redirect
  };

  return { user, loading, login, logout };
};