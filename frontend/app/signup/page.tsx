// // "use client";

// // export default function Signup() {
// //   return (
// //     <div className="min-h-screen flex items-center justify-center bg-black text-white">
// //       <h1 className="text-3xl">Signup Page (Coming Soon)</h1>
// //     </div>
// //   );
// // }


// "use client";

// import { useState } from "react";
// import { useRouter } from "next/navigation";

// const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

// export default function Signup() {
//   const router = useRouter();

//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     password: "",
//   });

//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const handleSignup = async () => {
//     setError("");

//     if (!form.name || !form.email || !form.password) {
//       return setError("All fields are required");
//     }

//     try {
//       setLoading(true);

//       const res = await fetch(`${BASE_URL}/auth/register`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(form),
//       });

//       const data = await res.json();

//       if (!res.ok) {
//         throw new Error(data.msg || "Signup failed");
//       }

//       // ✅ Save token & user
//       localStorage.setItem("token", data.token);
//       localStorage.setItem("user", JSON.stringify(data.user));

//       router.push("/dashboard");

//     } catch (err: any) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-[#02040A] text-white">

//       <div className="w-full max-w-md bg-white/5 p-8 rounded-2xl backdrop-blur-xl border border-white/10">

//         <h1 className="text-2xl font-bold mb-6 text-center">
//           Create Account 🚀
//         </h1>

//         {error && (
//           <p className="text-red-400 mb-4 text-sm">{error}</p>
//         )}

//         <input
//           placeholder="Name"
//           className="w-full p-3 mb-3 bg-black border border-white/20 rounded"
//           onChange={(e) =>
//             setForm({ ...form, name: e.target.value })
//           }
//         />

//         <input
//           placeholder="Email"
//           className="w-full p-3 mb-3 bg-black border border-white/20 rounded"
//           onChange={(e) =>
//             setForm({ ...form, email: e.target.value })
//           }
//         />

//         <input
//           type="password"
//           placeholder="Password"
//           className="w-full p-3 mb-4 bg-black border border-white/20 rounded"
//           onChange={(e) =>
//             setForm({ ...form, password: e.target.value })
//           }
//         />

//         <button
//           onClick={handleSignup}
//           disabled={loading}
//           className="w-full bg-green-500 py-3 rounded hover:bg-green-600 transition"
//         >
//           {loading ? "Creating..." : "Sign Up"}
//         </button>

//         <p className="text-sm text-zinc-400 mt-4 text-center">
//           Already have an account?{" "}
//           <a href="/login" className="text-blue-400">
//             Login
//           </a>
//         </p>
//       </div>
//     </div>
//   );
// }



"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { registerUser, loginUser } from "@/services/api";
import { useAuth } from "@/hooks/useAuth";

export default function Signup() {
  const router = useRouter();
  const { login } = useAuth();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSignup = async () => {
    setError("");

    if (!form.name || !form.email || !form.password) {
      return setError("All fields are required");
    }

    try {
      setLoading(true);

      // ✅ 1. REGISTER
      const reg = await registerUser(form);

      if (reg?.error) {
        return setError(reg.error);
      }

      // ✅ 2. AUTO LOGIN
      const res = await loginUser({
        email: form.email,
        password: form.password,
      });

      if (res?.token) {
        login(res); // 🔥 central auth
        router.push("/dashboard");
      } else {
        setError("Login after signup failed");
      }

    } catch {
      setError("Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#02040A] text-white px-4">

      <div className="w-full max-w-md bg-white/5 p-8 rounded-2xl backdrop-blur-xl border border-white/10">

        <h1 className="text-2xl font-bold mb-6 text-center">
          Create Account 🚀
        </h1>

        {error && (
          <p className="text-red-400 mb-4 text-sm">{error}</p>
        )}

        <input
          placeholder="Name"
          className="w-full p-3 mb-3 bg-black border border-white/20 rounded"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />

        <input
          placeholder="Email"
          className="w-full p-3 mb-3 bg-black border border-white/20 rounded"
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 mb-4 bg-black border border-white/20 rounded"
          value={form.password}
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
        />

        <button
          onClick={handleSignup}
          disabled={loading || !form.name || !form.email || !form.password}
          className="w-full bg-green-500 py-3 rounded hover:bg-green-600 transition disabled:opacity-50"
        >
          {loading ? "Creating..." : "Sign Up"}
        </button>

        <p className="text-sm text-zinc-400 mt-4 text-center">
          Already have an account?{" "}
          <span
            onClick={() => router.push("/login")}
            className="text-blue-400 cursor-pointer hover:underline"
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
}