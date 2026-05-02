// // const router = require("express").Router();
// // const Page = require("../models/Page");
// // const auth = require("../middleware/auth");
// // const role = require("../middleware/role");


// // // 🌐 PUBLIC → GET PAGE BY SLUG
// // router.get("/:slug", async (req, res) => {
// //   const page = await Page.findOne({
// //     where: { slug: req.params.slug }
// //   });

// //   if (!page) return res.status(404).json({ msg: "Page not found" });

// //   res.json(page);
// // });


// // // 📋 ADMIN → GET ALL PAGES
// // router.get("/", auth, role(["admin"]), async (req, res) => {
// //   const pages = await Page.findAll();
// //   res.json(pages);
// // });


// // // ➕ CREATE PAGE
// // router.post("/", auth, role(["admin"]), async (req, res) => {
// //   const page = await Page.create(req.body);
// //   res.json(page);
// // });


// // // ✏️ UPDATE PAGE
// // router.put("/:id", auth, role(["admin"]), async (req, res) => {
// //   await Page.update(req.body, {
// //     where: { id: req.params.id }
// //   });

// //   res.json({ msg: "Page updated" });
// // });


// // // ❌ DELETE PAGE
// // router.delete("/:id", auth, role(["admin"]), async (req, res) => {
// //   await Page.destroy({ where: { id: req.params.id } });
// //   res.json({ msg: "Page deleted" });
// // });

// // module.exports = router;




// const router = require("express").Router();
// const Page = require("../models/Page");

// const auth = require("../middleware/auth");
// const role = require("../middleware/role");


// // ================= PUBLIC =================
// // 🌐 GET PAGE BY SLUG
// router.get("/:slug", async (req, res) => {
//   try {
//     const page = await Page.findOne({
//       where: { slug: req.params.slug },
//     });

//     if (!page) {
//       return res.status(404).json({ msg: "Page not found" });
//     }

//     res.json(page);
//   } catch (err) {
//     console.error("❌ GET PAGE ERROR:", err);
//     res.status(500).json({ msg: "Error fetching page" });
//   }
// });


// // ================= GET ALL PAGES =================
// // ✅ ALLOW ALL LOGGED USERS
// router.get("/", auth, role("admin", "editor", "reader"), async (req, res) => {
//   try {
//     const pages = await Page.findAll({
//       where: { teamId: req.user.teamId },
//       order: [["createdAt", "DESC"]],
//     });

//     res.json(pages);
//   } catch (err) {
//     console.error("❌ GET PAGES ERROR:", err);
//     res.status(500).json({ msg: "Error fetching pages" });
//   }
// });


// // ================= CREATE PAGE =================
// router.post("/", auth, role("admin", "editor"), async (req, res) => {
//   try {
//     const page = await Page.create({
//       ...req.body,
//       teamId: req.user.teamId,
//     });

//     res.json(page);
//   } catch (err) {
//     console.error("❌ CREATE PAGE ERROR:", err);
//     res.status(500).json({ msg: "Error creating page" });
//   }
// });


// // ================= UPDATE PAGE =================
// router.put("/:id", auth, role("admin", "editor"), async (req, res) => {
//   try {
//     const page = await Page.findOne({
//       where: {
//         id: req.params.id,
//         teamId: req.user.teamId,
//       },
//     });

//     if (!page) {
//       return res.status(404).json({ msg: "Page not found" });
//     }

//     await page.update(req.body);

//     res.json({ msg: "Page updated", page });
//   } catch (err) {
//     console.error("❌ UPDATE PAGE ERROR:", err);
//     res.status(500).json({ msg: "Error updating page" });
//   }
// });


// // ================= DELETE PAGE =================
// router.delete("/:id", auth, role("admin"), async (req, res) => {
//   try {
//     const page = await Page.findOne({
//       where: {
//         id: req.params.id,
//         teamId: req.user.teamId,
//       },
//     });

//     if (!page) {
//       return res.status(404).json({ msg: "Page not found" });
//     }

//     await page.destroy();

//     res.json({ msg: "Page deleted" });
//   } catch (err) {
//     console.error("❌ DELETE PAGE ERROR:", err);
//     res.status(500).json({ msg: "Error deleting page" });
//   }
// });

// module.exports = router;



const router = require("express").Router();
const Page = require("../models/Page");

const auth = require("../middleware/auth");
const role = require("../middleware/role");

// ================= GET ALL PAGES =================
// ✅ ALL LOGGED USERS
router.get("/", auth, role(["admin", "editor", "reader"]), async (req, res) => {
  try {
    const pages = await Page.findAll({
      where: { teamId: req.user.teamId },
      order: [["createdAt", "DESC"]],
    });

    res.json(pages);
  } catch (err) {
    console.error("❌ GET PAGES ERROR:", err);
    res.status(500).json({ msg: "Error fetching pages" });
  }
});

// ================= CREATE PAGE =================
router.post("/", auth, role(["admin", "editor"]), async (req, res) => {
  try {
    const page = await Page.create({
      ...req.body,
      teamId: req.user.teamId,
    });

    res.json(page);
  } catch (err) {
    console.error("❌ CREATE PAGE ERROR:", err);
    res.status(500).json({ msg: "Error creating page" });
  }
});

// ================= UPDATE PAGE =================
router.put("/:id", auth, role(["admin", "editor"]), async (req, res) => {
  try {
    const page = await Page.findOne({
      where: {
        id: req.params.id,
        teamId: req.user.teamId,
      },
    });

    if (!page) {
      return res.status(404).json({ msg: "Page not found" });
    }

    await page.update(req.body);

    res.json({ msg: "Page updated", page });
  } catch (err) {
    console.error("❌ UPDATE PAGE ERROR:", err);
    res.status(500).json({ msg: "Error updating page" });
  }
});

// ================= DELETE PAGE =================
router.delete("/:id", auth, role(["admin"]), async (req, res) => {
  try {
    const page = await Page.findOne({
      where: {
        id: req.params.id,
        teamId: req.user.teamId,
      },
    });

    if (!page) {
      return res.status(404).json({ msg: "Page not found" });
    }

    await page.destroy();

    res.json({ msg: "Page deleted" });
  } catch (err) {
    console.error("❌ DELETE PAGE ERROR:", err);
    res.status(500).json({ msg: "Error deleting page" });
  }
});

// ================= PUBLIC =================
// 🌐 GET PAGE BY SLUG (KEEP LAST)
router.get("/:slug", async (req, res) => {
  try {
    const page = await Page.findOne({
      where: { slug: req.params.slug },
    });

    if (!page) {
      return res.status(404).json({ msg: "Page not found" });
    }

    res.json(page);
  } catch (err) {
    console.error("❌ GET PAGE ERROR:", err);
    res.status(500).json({ msg: "Error fetching page" });
  }
});

module.exports = router;