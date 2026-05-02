// // require("dotenv").config();
// // const sequelize = require("./src/config/db");
// // const app = require("./src/app");

// // sequelize.sync().then(() => {
// //   console.log("✅ DB Ready");

// //   app.listen(process.env.PORT, () => {
// //     console.log("🚀 Server running on port 5000");
// //   });
// // });


// require("dotenv").config();
// const sequelize = require("./src/config/db");
// const app = require("./src/app");

// sequelize.sync({ alter: true }).then(() => {
//   console.log("✅ DB Ready");

//   app.listen(process.env.PORT, () => {
//     console.log("🚀 Server running on port 5000");
//   });
// });




require("dotenv").config();

const sequelize = require("./src/config/db");
const app = require("./src/app");

const PORT = process.env.PORT || 5000;

// 🚀 START SERVER FUNCTION
const startServer = async () => {
  try {
    // ✅ CONNECT DB + SYNC
    await sequelize.sync({ alter: true });
    console.log("✅ Database synced");

    // ✅ START EXPRESS SERVER
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });

  } catch (error) {
    console.error("❌ Failed to start server:", error);
  }
};

// ▶️ RUN
startServer();