// // const router = require("express").Router();
// // const { register, login } = require("../controllers/authController");

// // router.post("/register", register);
// // router.post("/login", login);

// // module.exports = router;



// const router = require("express").Router();
// const rateLimit = require("express-rate-limit");

// const authController = require("../controllers/authController");

// // ================= RATE LIMIT =================
// const loginLimiter = rateLimit({
//   windowMs: 15 * 60 * 1000, // 15 min
//   max: 5,
//   message: {
//     msg: "Too many login attempts, try again later",
//   },
// });

// // ======================================================
// // ======================= AUTH ==========================
// // ======================================================

// // 🔐 REGISTER
// router.post("/register", authController.register);

// // 🔐 LOGIN (RATE LIMITED)
// router.post("/login", loginLimiter, authController.login);

// // ======================================================
// // ================= EMAIL VERIFICATION =================
// // ======================================================

// // 📧 VERIFY EMAIL
// router.get("/verify/:token", authController.verifyEmail);

// // ======================================================
// // ================= PASSWORD RESET =====================
// // ======================================================

// // 🔁 REQUEST RESET LINK
// router.post("/forgot-password", authController.forgotPassword);

// // 🔑 RESET PASSWORD
// router.post("/reset-password/:token", authController.resetPassword);

// // ======================================================
// // ================= TOKEN REFRESH ======================
// // ======================================================

// // 🔄 REFRESH ACCESS TOKEN
// router.post("/refresh", authController.refreshToken);

// module.exports = router;


const router = require("express").Router();
const rateLimit = require("express-rate-limit");

const authController = require("../controllers/authController");

// ================= RATE LIMIT =================
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: {
    msg: "Too many login attempts, try again later",
  },
});

// ================= SAFETY HELPER =================
// prevents "handler must be a function" crash
const safe = (fn) => (req, res, next) => {
  if (typeof fn !== "function") {
    console.error("❌ Route handler is undefined");
    return res.status(500).json({
      msg: "Server misconfiguration: handler missing",
    });
  }
  return fn(req, res, next);
};

// ======================================================
// ======================= AUTH ==========================
// ======================================================

// 🔐 REGISTER
router.post("/register", safe(authController.register));

// 🔐 LOGIN (RATE LIMITED)
router.post("/login", loginLimiter, safe(authController.login));

// ======================================================
// ================= EMAIL VERIFICATION =================
// ======================================================

// 📧 VERIFY EMAIL
router.get("/verify/:token", safe(authController.verifyEmail));

// ======================================================
// ================= PASSWORD RESET =====================
// ======================================================

// 🔁 REQUEST RESET LINK
router.post("/forgot-password", safe(authController.forgotPassword));

// 🔑 RESET PASSWORD
router.post("/reset-password/:token", safe(authController.resetPassword));

// ======================================================
// ================= TOKEN REFRESH ======================
// ======================================================

// 🔄 REFRESH ACCESS TOKEN
router.post("/refresh", safe(authController.refreshToken));

module.exports = router;