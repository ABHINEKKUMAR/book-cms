// // const router = require("express").Router();
// // const auth = require("../middleware/auth");

// // router.get("/protected", auth, (req, res) => {
// //   res.json({
// //     msg: "You are authenticated",
// //     user: req.user
// //   });
// // });

// // module.exports = router;


// const router = require("express").Router();
// const auth = require("../middleware/auth");
// const role = require("../middleware/role");

// // ✅ normal protected route
// router.get("/protected", auth, (req, res) => {
//   res.json({
//     msg: "You are authenticated",
//     user: req.user
//   });
// });

// // ✅ ADMIN ONLY ROUTE (ADD HERE)
// router.get("/admin", auth, role(["admin"]), (req, res) => {
//   res.json({ msg: "Admin only" });
// });

// module.exports = router;



const router = require("express").Router();
const auth = require("../middleware/auth");
const role = require("../middleware/role");
const User = require("../models/User");

// existing routes...

// ✅ MAKE ADMIN ROUTE (TEMP)
router.get("/make-admin", async (req, res) => {
  const user = await User.findByPk(1); // first user

  if (!user) {
    return res.json({ msg: "User not found" });
  }

  user.role = "admin";
  await user.save();

  res.json({ msg: "User is now admin", user });
});

module.exports = router;