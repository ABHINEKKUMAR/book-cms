// // // // // module.exports = (roles) => {
// // // // //   return (req, res, next) => {
// // // // //     if (!roles.includes(req.user.role)) {
// // // // //       return res.status(403).json({ msg: "Access denied" });
// // // // //     }
// // // // //     next();
// // // // //   };
// // // // // };


// // // // module.exports = (roles = []) => {
// // // //   return (req, res, next) => {
// // // //     const user = req.user;

// // // //     if (!user || !roles.includes(user.role)) {
// // // //       return res.status(403).json({ msg: "Access denied" });
// // // //     }

// // // //     next();
// // // //   };
// // // // };


// // // module.exports = (...roles) => {
// // //   return (req, res, next) => {
// // //     if (!req.user) {
// // //       return res.status(401).json({ msg: "Unauthorized" });
// // //     }

// // //     if (!roles.includes(req.user.role)) {
// // //       return res.status(403).json({ msg: "Access denied" });
// // //     }

// // //     next();
// // //   };
// // // };



// // module.exports = (...allowedRoles) => {
// //   return (req, res, next) => {
// //     try {
// //       // 🔐 Check auth
// //       if (!req.user) {
// //         return res.status(401).json({
// //           success: false,
// //           error: "UNAUTHORIZED",
// //           message: "User not authenticated",
// //         });
// //       }

// //       // 🧠 If no roles passed → allow all authenticated users
// //       if (allowedRoles.length === 0) {
// //         return next();
// //       }

// //       // 🚫 Role check
// //       if (!allowedRoles.includes(req.user.role)) {
// //         return res.status(403).json({
// //           success: false,
// //           error: "FORBIDDEN",
// //           message: "Access denied",
// //         });
// //       }

// //       // ✅ Allowed
// //       next();

// //     } catch (err) {
// //       console.error("ROLE MIDDLEWARE ERROR:", err);

// //       return res.status(500).json({
// //         success: false,
// //         error: "SERVER_ERROR",
// //         message: "Something went wrong",
// //       });
// //     }
// //   };
// // };



// module.exports = (allowedRoles = [], requiredPermissions = []) => {
//   return (req, res, next) => {
//     try {
//       // 🔐 1. Auth check
//       if (!req.user) {
//         return res.status(401).json({
//           success: false,
//           error: "UNAUTHORIZED",
//           message: "User not authenticated",
//         });
//       }

//       const userRole = req.user.role;

//       // 🧠 2. SUPER ADMIN BYPASS
//       if (userRole === "superadmin") {
//         return next();
//       }

//       // 🎭 3. ROLE CHECK
//       if (allowedRoles.length > 0 && !allowedRoles.includes(userRole)) {
//         return res.status(403).json({
//           success: false,
//           error: "FORBIDDEN",
//           message: `Role '${userRole}' not allowed`,
//         });
//       }

//       // 🔑 4. PERMISSION CHECK (future-ready)
//       if (requiredPermissions.length > 0) {
//         const userPermissions = req.user.permissions || [];

//         const hasPermission = requiredPermissions.every((perm) =>
//           userPermissions.includes(perm)
//         );

//         if (!hasPermission) {
//           return res.status(403).json({
//             success: false,
//             error: "FORBIDDEN",
//             message: "Permission denied",
//           });
//         }
//       }

//       // ✅ PASS
//       next();

//     } catch (err) {
//       console.error("❌ ROLE MIDDLEWARE ERROR:", err.message);

//       return res.status(500).json({
//         success: false,
//         error: "SERVER_ERROR",
//         message: "Something went wrong",
//       });
//     }
//   };
// };




module.exports = (allowedRoles = [], requiredPermissions = []) => {
  return (req, res, next) => {
    try {
      // 🔐 1. AUTH CHECK
      if (!req.user) {
        return res.status(401).json({
          success: false,
          error: "UNAUTHORIZED",
          message: "User not authenticated",
        });
      }

      const userRole = req.user.role;

      // 🧠 2. SUPER ADMIN BYPASS
      if (userRole === "superadmin") {
        return next();
      }

      // 🔧 3. NORMALIZE INPUT (IMPORTANT FIX)
      // allows both role("admin") and role(["admin"])
      const rolesArray = Array.isArray(allowedRoles)
        ? allowedRoles
        : [allowedRoles];

      const permissionsArray = Array.isArray(requiredPermissions)
        ? requiredPermissions
        : [requiredPermissions];

      // 🎭 4. ROLE CHECK
      if (
        rolesArray.length > 0 &&
        !rolesArray.includes(userRole)
      ) {
        return res.status(403).json({
          success: false,
          error: "FORBIDDEN",
          message: `Role '${userRole}' not allowed`,
        });
      }

      // 🔑 5. PERMISSION CHECK
      if (permissionsArray.length > 0) {
        const userPermissions = req.user.permissions || [];

        const hasPermission = permissionsArray.every((perm) =>
          userPermissions.includes(perm)
        );

        if (!hasPermission) {
          return res.status(403).json({
            success: false,
            error: "FORBIDDEN",
            message: "Permission denied",
          });
        }
      }

      // ✅ PASS
      next();

    } catch (err) {
      console.error("❌ ROLE MIDDLEWARE ERROR:", err.message);

      return res.status(500).json({
        success: false,
        error: "SERVER_ERROR",
        message: "Something went wrong",
      });
    }
  };
};