// // // "use client";

// // // import { useState } from "react";
// // // import { loginUser } from "@/services/api";
// // // import { useRouter } from "next/navigation";

// // // export default function Login() {
// // //   const router = useRouter();
// // //   const [form, setForm] = useState({ email: "", password: "" });

// // //   const handleLogin = async () => {
// // //     const res = await loginUser(form);

// // //     if (res.token) {
// // //       localStorage.setItem("token", res.token);
// // //       localStorage.setItem("user", JSON.stringify(res.user));
// // //       router.push("/dashboard");
// // //     } else {
// // //       alert("Login failed");
// // //     }
// // //   };

// // //   return (
// // //     <div className="flex justify-center items-center h-screen bg-black text-white">
// // //       <div className="space-y-4 w-80">
// // //         <h1 className="text-xl">Login</h1>

// // //         <input
// // //           className="w-full p-2 text-black"
// // //           placeholder="Email"
// // //           onChange={(e) =>
// // //             setForm({ ...form, email: e.target.value })
// // //           }
// // //         />

// // //         <input
// // //           type="password"
// // //           className="w-full p-2 text-black"
// // //           placeholder="Password"
// // //           onChange={(e) =>
// // //             setForm({ ...form, password: e.target.value })
// // //           }
// // //         />

// // //         <button
// // //           onClick={handleLogin}
// // //           className="bg-blue-500 w-full p-2"
// // //         >
// // //           Login
// // //         </button>
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // "use client";

// // import { useState } from "react";
// // import { loginUser } from "@/services/api";
// // import { useRouter } from "next/navigation";

// // export default function Login() {
// //   const router = useRouter();

// //   const [form, setForm] = useState({
// //     email: "",
// //     password: "",
// //   });

// //   const [loading, setLoading] = useState(false);
// //   const [error, setError] = useState("");

// //   const handleLogin = async () => {
// //     setError("");

// //     // ✅ Basic validation
// //     if (!form.email || !form.password) {
// //       setError("Please enter email and password");
// //       return;
// //     }

// //     try {
// //       setLoading(true);

// //       const res = await loginUser(form);

// //       // ✅ Check token properly
// //       if (res?.token) {
// //         localStorage.setItem("token", res.token);
// //         localStorage.setItem("user", JSON.stringify(res.user || {}));

// //         router.push("/dashboard");
// //       } else {
// //         setError(res?.message || "Invalid credentials");
// //       }
// //     } catch (err) {
// //       setError("Server error. Try again.");
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   return (
// //     <div className="flex justify-center items-center min-h-screen bg-black text-white">
// //       <div className="space-y-5 w-80 bg-white/10 p-6 rounded-xl backdrop-blur">
// //         <h1 className="text-2xl font-semibold text-center">Login</h1>

// //         {/* ❌ Error Message */}
// //         {error && (
// //           <p className="text-red-400 text-sm text-center">{error}</p>
// //         )}

// //         {/* 📧 Email */}
// //         <input
// //           className="w-full p-2 rounded bg-black border border-white/20"
// //           placeholder="Email"
// //           value={form.email}
// //           onChange={(e) =>
// //             setForm({ ...form, email: e.target.value })
// //           }
// //         />

// //         {/* 🔒 Password */}
// //         <input
// //           type="password"
// //           className="w-full p-2 rounded bg-black border border-white/20"
// //           placeholder="Password"
// //           value={form.password}
// //           onChange={(e) =>
// //             setForm({ ...form, password: e.target.value })
// //           }
// //         />

// //         {/* 🚀 Button */}
// //         <button
// //           onClick={handleLogin}
// //           disabled={loading}
// //           className="bg-blue-500 w-full p-2 rounded hover:bg-blue-600 transition disabled:opacity-50"
// //         >
// //           {loading ? "Logging in..." : "Login"}
// //         </button>
// //       </div>
// //     </div>
// //   );
// // }


// "use client";

// import { useState } from "react";
// import { loginUser } from "@/services/api";
// import { useRouter } from "next/navigation";

// export default function Login() {
//   const router = useRouter();

//   const [form, setForm] = useState({
//     email: "",
//     password: "",
//   });

//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const handleLogin = async () => {
//     setError("");

//     if (!form.email || !form.password) {
//       setError("Please enter email and password");
//       return;
//     }

//     try {
//       setLoading(true);

//       const res = await loginUser(form);

//       if (res?.token) {
//         localStorage.setItem("token", res.token);
//         localStorage.setItem("user", JSON.stringify(res.user || {}));

//         router.push("/dashboard");
//       } else {
//         setError(res?.message || "Invalid credentials");
//       }
//     } catch (err) {
//       setError("Server error. Try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#05070F] via-[#060A14] to-[#02040A] text-white px-4">

//       {/* 🔵 BACKGROUND GLOW */}
//       <div className="absolute w-96 h-96 bg-blue-500/20 blur-3xl rounded-full top-10 left-10"></div>
//       <div className="absolute w-96 h-96 bg-purple-500/20 blur-3xl rounded-full bottom-10 right-10"></div>

//       {/* 🧾 LOGIN CARD */}
//       <div className="relative w-full max-w-md p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl shadow-xl">

//         {/* TITLE */}
//         <h1 className="text-3xl font-bold text-center mb-2">
//           Welcome Back
//         </h1>

//         <p className="text-center text-zinc-400 text-sm mb-6">
//           Login to your CMS dashboard
//         </p>

//         {/* ERROR */}
//         {error && (
//           <div className="mb-4 text-sm text-red-400 bg-red-500/10 border border-red-500/20 p-2 rounded">
//             {error}
//           </div>
//         )}

//         {/* EMAIL */}
//         <input
//           className="w-full mb-3 p-3 rounded-lg bg-black/40 border border-white/10 focus:border-blue-500 outline-none transition"
//           placeholder="Email address"
//           value={form.email}
//           onChange={(e) =>
//             setForm({ ...form, email: e.target.value })
//           }
//         />

//         {/* PASSWORD */}
//         <input
//           type="password"
//           className="w-full mb-5 p-3 rounded-lg bg-black/40 border border-white/10 focus:border-blue-500 outline-none transition"
//           placeholder="Password"
//           value={form.password}
//           onChange={(e) =>
//             setForm({ ...form, password: e.target.value })
//           }
//         />

//         {/* BUTTON */}
//         <button
//           onClick={handleLogin}
//           disabled={loading}
//           className="w-full p-3 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 hover:opacity-90 transition font-medium disabled:opacity-50 flex items-center justify-center"
//         >
//           {loading ? (
//             <span className="animate-pulse">Logging in...</span>
//           ) : (
//             "Login"
//           )}
//         </button>

//         {/* FOOTER TEXT */}
//         <p className="text-xs text-center text-zinc-500 mt-6">
//           Secure CMS Access • v1.0
//         </p>

//       </div>
//     </div>
//   );
// }




"use client";

import { useState } from "react";
import { loginUser } from "@/services/api";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";

export default function Login() {
  const router = useRouter();
  const { login } = useAuth();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async () => {
    setError("");

    if (!form.email || !form.password) {
      setError("Please enter email and password");
      return;
    }

    try {
      setLoading(true);

      const res = await loginUser(form);

      if (res?.token) {
        login(res); // ✅ CENTRALIZED AUTH
        router.push("/dashboard");
      } else {
        setError(res?.error || "Invalid credentials");
      }
    } catch {
      setError("Server error. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#05070F] via-[#060A14] to-[#02040A] text-white px-4">

      {/* 🔵 BACKGROUND GLOW */}
      <div className="absolute w-96 h-96 bg-blue-500/20 blur-3xl rounded-full top-10 left-10"></div>
      <div className="absolute w-96 h-96 bg-purple-500/20 blur-3xl rounded-full bottom-10 right-10"></div>

      {/* 🧾 LOGIN CARD */}
      <div className="relative w-full max-w-md p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl shadow-xl">

        {/* TITLE */}
        <h1 className="text-3xl font-bold text-center mb-2">
          Welcome Back
        </h1>

        <p className="text-center text-zinc-400 text-sm mb-6">
          Login to your CMS dashboard
        </p>

        {/* ERROR */}
        {error && (
          <div className="mb-4 text-sm text-red-400 bg-red-500/10 border border-red-500/20 p-2 rounded">
            {error}
          </div>
        )}

        {/* EMAIL */}
        <input
          className="w-full mb-3 p-3 rounded-lg bg-black/40 border border-white/10 focus:border-blue-500 outline-none transition"
          placeholder="Email address"
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
          onKeyDown={(e) => e.key === "Enter" && handleLogin()}
        />

        {/* PASSWORD */}
        <input
          type="password"
          className="w-full mb-5 p-3 rounded-lg bg-black/40 border border-white/10 focus:border-blue-500 outline-none transition"
          placeholder="Password"
          value={form.password}
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
          onKeyDown={(e) => e.key === "Enter" && handleLogin()}
        />

        {/* BUTTON */}
        <button
          onClick={handleLogin}
          disabled={loading || !form.email || !form.password}
          className="w-full p-3 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 hover:opacity-90 transition font-medium disabled:opacity-50 flex items-center justify-center"
        >
          {loading ? (
            <span className="animate-pulse">Logging in...</span>
          ) : (
            "Login"
          )}
        </button>

        {/* SIGNUP LINK */}
        <p className="text-sm text-center text-zinc-400 mt-5">
          Don’t have an account?{" "}
          <span
            onClick={() => router.push("/signup")}
            className="text-blue-400 cursor-pointer hover:underline"
          >
            Signup
          </span>
        </p>

        {/* FOOTER */}
        <p className="text-xs text-center text-zinc-500 mt-6">
          Secure CMS Access • v1.0
        </p>

      </div>
    </div>
  );
}