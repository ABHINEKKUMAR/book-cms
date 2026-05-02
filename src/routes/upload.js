// import express from "express";
// import multer from "multer";
// import { v4 as uuidv4 } from "uuid";
// import path from "path";

// const router = express.Router();

// // STORAGE CONFIG
// const storage = multer.diskStorage({
//   destination: "uploads/",
//   filename: (req, file, cb) => {
//     const ext = path.extname(file.originalname);
//     cb(null, uuidv4() + ext);
//   },
// });

// const upload = multer({ storage });

// // 🚀 UPLOAD API
// router.post("/", upload.single("file"), (req, res) => {
//   const fileUrl = `/uploads/${req.file.filename}`;

//   res.json({
//     url: fileUrl,
//   });
// });

// export default router;




const router = require("express").Router();
const multer = require("multer");
const { v4: uuidv4 } = require("uuid");
const path = require("path");

const auth = require("../middleware/auth");
const role = require("../middleware/role");

// ================= STORAGE =================
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },

  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, uuidv4() + ext);
  },
});

// ================= FILE FILTER =================
const fileFilter = (req, file, cb) => {
  const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/webp",
    "image/gif",
  ];

  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Only image files allowed"), false);
  }
};

// ================= MULTER =================
const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB
  },
});

// ================= UPLOAD =================
// 🔐 ADMIN + EDITOR ONLY
router.post(
  "/",
  auth,
  role(["admin", "editor"]),
  upload.single("file"),
  (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ msg: "No file uploaded" });
      }

      const fileUrl = `/uploads/${req.file.filename}`;

      res.json({
        msg: "Upload successful",
        url: fileUrl,
        file: {
          name: req.file.originalname,
          size: req.file.size,
        },
      });
    } catch (err) {
      console.error("❌ UPLOAD ERROR:", err);
      res.status(500).json({ msg: "Upload failed" });
    }
  }
);

module.exports = router;