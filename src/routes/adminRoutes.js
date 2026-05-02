// // // const router = require("express").Router();
// // // const User = require("../models/User");
// // // const Page = require("../models/Page");
// // // const auth = require("../middleware/auth");
// // // const role = require("../middleware/role");


// // // // 📊 STATS
// // // router.get("/stats", auth, role(["admin"]), async (req, res) => {
// // //   const users = await User.count();
// // //   const pages = await Page.count();

// // //   res.json({ users, pages });
// // // });


// // // // 👥 USERS
// // // router.get("/users", auth, role(["admin"]), async (req, res) => {
// // //   const users = await User.findAll();
// // //   res.json(users);
// // // });


// // // // 🔁 UPDATE ROLE
// // // router.put("/users/:id", auth, role(["admin"]), async (req, res) => {
// // //   await User.update(
// // //     { role: req.body.role },
// // //     { where: { id: req.params.id } }
// // //   );

// // //   res.json({ msg: "Role updated" });
// // // });

// // // module.exports = router;


// // const router = require("express").Router();
// // const User = require("../models/User");
// // const Page = require("../models/Page");

// // const auth = require("../middleware/auth");
// // const role = require("../middleware/role");


// // // 📊 STATS (ADMIN ONLY)
// // router.get("/stats", auth, role("admin"), async (req, res) => {
// //   try {
// //     const users = await User.count();
// //     const pages = await Page.count();

// //     res.json({ users, pages });
// //   } catch (err) {
// //     res.status(500).json({ msg: "Error fetching stats" });
// //   }
// // });


// // // 👥 USERS (ADMIN ONLY)
// // router.get("/users", auth, role("admin"), async (req, res) => {
// //   try {
// //     const users = await User.findAll({
// //       attributes: ["id", "name", "email", "role"] // 🔥 hide password
// //     });

// //     res.json(users);
// //   } catch (err) {
// //     res.status(500).json({ msg: "Error fetching users" });
// //   }
// // });


// // // 🔁 UPDATE ROLE (ADMIN ONLY)
// // router.put("/users/:id", auth, role("admin"), async (req, res) => {
// //   try {
// //     const { role: newRole } = req.body;

// //     // 🔥 VALIDATE ROLE
// //     const allowedRoles = ["admin", "editor", "reader"];
// //     if (!allowedRoles.includes(newRole)) {
// //       return res.status(400).json({ msg: "Invalid role" });
// //     }

// //     // 🔥 PREVENT SELF-DEMOTION (VERY IMPORTANT)
// //     if (req.user.id == req.params.id) {
// //       return res.status(400).json({ msg: "You cannot change your own role" });
// //     }

// //     await User.update(
// //       { role: newRole },
// //       { where: { id: req.params.id } }
// //     );

// //     res.json({ msg: "Role updated" });

// //   } catch (err) {
// //     res.status(500).json({ msg: "Error updating role" });
// //   }
// // });

// // module.exports = router;

// const router = require("express").Router();
// const User = require("../models/User");
// const Page = require("../models/Page");

// const auth = require("../middleware/auth");
// const role = require("../middleware/role");

// // ================= STATS =================
// // 📊 ADMIN ONLY (TEAM SCOPED)
// router.get("/stats", auth, role(["admin"]), async (req, res) => {
//   try {
//     const users = await User.count({
//       where: { teamId: req.user.teamId }
//     });

//     const pages = await Page.count({
//       where: { teamId: req.user.teamId }
//     });

//     res.json({ users, pages });
//   } catch (err) {
//     console.error("❌ STATS ERROR:", err);
//     res.status(500).json({ msg: "Error fetching stats" });
//   }
// });


// // ================= USERS =================
// // 👥 ADMIN ONLY (TEAM USERS ONLY)
// router.get("/users", auth, role(["admin"]), async (req, res) => {
//   try {
//     const users = await User.findAll({
//       where: { teamId: req.user.teamId }, // 🔥 MULTI-TENANT FIX
//       attributes: ["id", "name", "email", "role", "isActive"]
//     });

//     res.json(users);
//   } catch (err) {
//     console.error("❌ USERS ERROR:", err);
//     res.status(500).json({ msg: "Error fetching users" });
//   }
// });


// // ================= UPDATE ROLE =================
// // 🔁 ADMIN ONLY
// router.put("/users/:id/role", auth, role(["admin"]), async (req, res) => {
//   try {
//     const { role: newRole } = req.body;

//     const allowedRoles = ["admin", "editor", "reader"];
//     if (!allowedRoles.includes(newRole)) {
//       return res.status(400).json({ msg: "Invalid role" });
//     }

//     const user = await User.findOne({
//       where: {
//         id: req.params.id,
//         teamId: req.user.teamId
//       }
//     });

//     if (!user) {
//       return res.status(404).json({ msg: "User not found" });
//     }

//     // 🚫 Prevent self role change
//     if (user.id === req.user.id) {
//       return res.status(400).json({
//         msg: "You cannot change your own role"
//       });
//     }

//     // 🔥 Prevent removing last admin
//     if (user.role === "admin") {
//       const adminCount = await User.count({
//         where: {
//           teamId: req.user.teamId,
//           role: "admin"
//         }
//       });

//       if (adminCount <= 1 && newRole !== "admin") {
//         return res.status(400).json({
//           msg: "At least one admin required"
//         });
//       }
//     }

//     user.role = newRole;
//     await user.save();

//     res.json({ msg: "Role updated", user });

//   } catch (err) {
//     console.error("❌ UPDATE ROLE ERROR:", err);
//     res.status(500).json({ msg: "Error updating role" });
//   }
// });


// // ================= TOGGLE ACTIVE =================
// // 🔥 ENABLE / DISABLE USER
// router.put("/users/:id/status", auth, role(["admin"]), async (req, res) => {
//   try {
//     const user = await User.findOne({
//       where: {
//         id: req.params.id,
//         teamId: req.user.teamId
//       }
//     });

//     if (!user) {
//       return res.status(404).json({ msg: "User not found" });
//     }

//     if (user.id === req.user.id) {
//       return res.status(400).json({
//         msg: "You cannot disable yourself"
//       });
//     }

//     user.isActive = !user.isActive;
//     await user.save();

//     res.json({
//       msg: "User status updated",
//       isActive: user.isActive
//     });

//   } catch (err) {
//     console.error("❌ STATUS ERROR:", err);
//     res.status(500).json({ msg: "Error updating status" });
//   }
// });


// // ================= DELETE USER =================
// // 🔥 ADMIN ONLY (SAFE DELETE)
// router.delete("/users/:id", auth, role(["admin"]), async (req, res) => {
//   try {
//     const user = await User.findOne({
//       where: {
//         id: req.params.id,
//         teamId: req.user.teamId
//       }
//     });

//     if (!user) {
//       return res.status(404).json({ msg: "User not found" });
//     }

//     if (user.id === req.user.id) {
//       return res.status(400).json({
//         msg: "You cannot delete yourself"
//       });
//     }

//     // 🔥 Prevent deleting last admin
//     if (user.role === "admin") {
//       const adminCount = await User.count({
//         where: {
//           teamId: req.user.teamId,
//           role: "admin"
//         }
//       });

//       if (adminCount <= 1) {
//         return res.status(400).json({
//           msg: "Cannot delete last admin"
//         });
//       }
//     }

//     await user.destroy();

//     res.json({ msg: "User deleted" });

//   } catch (err) {
//     console.error("❌ DELETE ERROR:", err);
//     res.status(500).json({ msg: "Error deleting user" });
//   }
// });

// module.exports = router;




const router = require("express").Router();
const User = require("../models/User");
const Page = require("../models/Page");

const auth = require("../middleware/auth");
const role = require("../middleware/role");

// ================= STATS =================
// 📊 ADMIN + EDITOR
router.get("/stats", auth, role("admin", "editor"), async (req, res) => {
  try {
    const users = await User.count({
      where: { teamId: req.user.teamId },
    });

    const pages = await Page.count({
      where: { teamId: req.user.teamId },
    });

    res.json({ users, pages });
  } catch (err) {
    console.error("❌ STATS ERROR:", err);
    res.status(500).json({ msg: "Error fetching stats" });
  }
});


// ================= USERS =================
// 👥 ADMIN ONLY
router.get("/users", auth, role("admin"), async (req, res) => {
  try {
    const users = await User.findAll({
      where: { teamId: req.user.teamId },
      attributes: ["id", "name", "email", "role", "isActive"],
    });

    res.json(users);
  } catch (err) {
    console.error("❌ USERS ERROR:", err);
    res.status(500).json({ msg: "Error fetching users" });
  }
});


// ================= UPDATE ROLE =================
router.put("/users/:id/role", auth, role("admin"), async (req, res) => {
  try {
    const { role: newRole } = req.body;

    const allowedRoles = ["admin", "editor", "reader"];
    if (!allowedRoles.includes(newRole)) {
      return res.status(400).json({ msg: "Invalid role" });
    }

    const user = await User.findOne({
      where: {
        id: req.params.id,
        teamId: req.user.teamId,
      },
    });

    if (!user) {
      return res.status(404).json({ msg: "User not found" });
    }

    if (user.id === req.user.id) {
      return res.status(400).json({
        msg: "You cannot change your own role",
      });
    }

    if (user.role === "admin") {
      const adminCount = await User.count({
        where: {
          teamId: req.user.teamId,
          role: "admin",
        },
      });

      if (adminCount <= 1 && newRole !== "admin") {
        return res.status(400).json({
          msg: "At least one admin required",
        });
      }
    }

    user.role = newRole;
    await user.save();

    res.json({ msg: "Role updated", user });
  } catch (err) {
    console.error("❌ UPDATE ROLE ERROR:", err);
    res.status(500).json({ msg: "Error updating role" });
  }
});


// ================= TOGGLE ACTIVE =================
router.put("/users/:id/status", auth, role("admin"), async (req, res) => {
  try {
    const user = await User.findOne({
      where: {
        id: req.params.id,
        teamId: req.user.teamId,
      },
    });

    if (!user) {
      return res.status(404).json({ msg: "User not found" });
    }

    if (user.id === req.user.id) {
      return res.status(400).json({
        msg: "You cannot disable yourself",
      });
    }

    user.isActive = !user.isActive;
    await user.save();

    res.json({
      msg: "User status updated",
      isActive: user.isActive,
    });
  } catch (err) {
    console.error("❌ STATUS ERROR:", err);
    res.status(500).json({ msg: "Error updating status" });
  }
});


// ================= DELETE USER =================
router.delete("/users/:id", auth, role("admin"), async (req, res) => {
  try {
    const user = await User.findOne({
      where: {
        id: req.params.id,
        teamId: req.user.teamId,
      },
    });

    if (!user) {
      return res.status(404).json({ msg: "User not found" });
    }

    if (user.id === req.user.id) {
      return res.status(400).json({
        msg: "You cannot delete yourself",
      });
    }

    if (user.role === "admin") {
      const adminCount = await User.count({
        where: {
          teamId: req.user.teamId,
          role: "admin",
        },
      });

      if (adminCount <= 1) {
        return res.status(400).json({
          msg: "Cannot delete last admin",
        });
      }
    }

    await user.destroy();

    res.json({ msg: "User deleted" });
  } catch (err) {
    console.error("❌ DELETE ERROR:", err);
    res.status(500).json({ msg: "Error deleting user" });
  }
});

module.exports = router;