// // // // const jwt = require("jsonwebtoken");

// // // // module.exports = (req, res, next) => {
// // // //   const token = req.headers.authorization;

// // // //   if (!token) {
// // // //     return res.status(401).json({ msg: "No token" });
// // // //   }

// // // //   try {
// // // //     const decoded = jwt.verify(token, process.env.JWT_SECRET);
// // // //     req.user = decoded;
// // // //     next();
// // // //   } catch {
// // // //     return res.status(401).json({ msg: "Invalid token" });
// // // //   }
// // // // };




// // // const jwt = require("jsonwebtoken");

// // // module.exports = (req, res, next) => {
// // //   const authHeader = req.headers.authorization;

// // //   if (!authHeader || !authHeader.startsWith("Bearer ")) {
// // //     return res.status(401).json({ msg: "No token" });
// // //   }

// // //   const token = authHeader.split(" ")[1];

// // //   try {
// // //     const decoded = jwt.verify(token, process.env.JWT_SECRET);

// // //     req.user = decoded; // { id, role }
// // //     next();
// // //   } catch {
// // //     return res.status(401).json({ msg: "Invalid token" });
// // //   }
// // // };


// // const jwt = require("jsonwebtoken");

// // module.exports = (req, res, next) => {
// //   const authHeader = req.headers.authorization;

// //   const token =
// //     authHeader?.startsWith("Bearer ")
// //       ? authHeader.split(" ")[1]
// //       : req.headers["x-auth-token"];

// //   if (!token) {
// //     return res.status(401).json({ msg: "No token" });
// //   }

// //   try {
// //     const decoded = jwt.verify(token, process.env.JWT_SECRET);

// //     req.user = decoded; // { id, role }
// //     next();
// //   } catch (err) {
// //     return res.status(401).json({ msg: "Invalid token" });
// //   }
// // };


// const jwt = require("jsonwebtoken");

// module.exports = (req, res, next) => {
//   try {
//     // 🔍 Extract token from multiple sources
//     const authHeader = req.headers.authorization;
//     const token =
//       authHeader?.startsWith("Bearer ")
//         ? authHeader.split(" ")[1]
//         : req.headers["x-auth-token"];

//     // ❌ No token
//     if (!token) {
//       return res.status(401).json({ msg: "No token provided" });
//     }

//     // 🔐 Verify token
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);

//     // ✅ Attach user to request
//     req.user = {
//       id: decoded.id,
//       role: decoded.role,
//       email: decoded.email,
//     };

//     next();
//   } catch (err) {
//     console.error("❌ AUTH ERROR:", err.message);

//     return res.status(401).json({
//       msg: "Invalid or expired token",
//     });
//   }
// };


const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  try {
    // ================= TOKEN EXTRACTION =================
    const authHeader = req.headers.authorization;

    let token = null;

    if (authHeader && authHeader.startsWith("Bearer ")) {
      token = authHeader.split(" ")[1];
    } else if (req.headers["x-auth-token"]) {
      token = req.headers["x-auth-token"];
    }

    // ❌ NO TOKEN
    if (!token) {
      return res.status(401).json({
        success: false,
        error: "NO_TOKEN",
        message: "No token provided",
      });
    }

    // ================= VERIFY TOKEN =================
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // ❌ INVALID STRUCTURE
    if (!decoded || !decoded.id) {
      return res.status(401).json({
        success: false,
        error: "INVALID_TOKEN",
        message: "Invalid token structure",
      });
    }

    // ================= ATTACH USER =================
    req.user = {
      id: decoded.id,
      role: decoded.role || "reader",
      email: decoded.email || null,
      teamId: decoded.teamId || null,            // 🔥 IMPORTANT FIX
      permissions: decoded.permissions || [],    // 🔥 IMPORTANT FIX
    };

    next();

  } catch (err) {
    console.error("❌ AUTH ERROR:", err.message);

    let message = "Invalid or expired token";

    if (err.name === "TokenExpiredError") {
      message = "Token expired";
    } else if (err.name === "JsonWebTokenError") {
      message = "Invalid token";
    }

    return res.status(401).json({
      success: false,
      error: "AUTH_FAILED",
      message,
    });
  }
};