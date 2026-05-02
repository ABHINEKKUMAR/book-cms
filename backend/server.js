// // // // require("dotenv").config();
// // // // const sequelize = require("./src/config/db");
// // // // const app = require("./src/app");

// // // // sequelize.sync().then(() => {
// // // //   console.log("✅ DB Ready");

// // // //   app.listen(process.env.PORT, () => {
// // // //     console.log("🚀 Server running on port 5000");
// // // //   });
// // // // });


// // // require("dotenv").config();
// // // const sequelize = require("./src/config/db");
// // // const app = require("./src/app");

// // // sequelize.sync({ alter: true }).then(() => {
// // //   console.log("✅ DB Ready");

// // //   app.listen(process.env.PORT, () => {
// // //     console.log("🚀 Server running on port 5000");
// // //   });
// // // });




// // require("dotenv").config();

// // const sequelize = require("./src/config/db");
// // const app = require("./src/app");

// // const PORT = process.env.PORT || 5000;

// // // 🚀 START SERVER FUNCTION
// // const startServer = async () => {
// //   try {
// //     // ✅ CONNECT DB + SYNC
// //     await sequelize.sync({ alter: true });
// //     console.log("✅ Database synced");

// //     // ✅ START EXPRESS SERVER
// //     app.listen(PORT, () => {
// //       console.log(`🚀 Server running on http://localhost:${PORT}`);
// //     });

// //   } catch (error) {
// //     console.error("❌ Failed to start server:", error);
// //   }
// // };

// // // ▶️ RUN
// // startServer();


// require("dotenv").config();

// const sequelize = require("./src/config/db");
// const app = require("./src/app");

// // ✅ Render provides PORT automatically
// const PORT = process.env.PORT || 5000;

// // 🚀 START SERVER FUNCTION
// const startServer = async () => {
//   try {
//     // ✅ Connect DB (safe for production)
//     await sequelize.authenticate();
//     console.log("✅ Database connection established");

//     // ⚠️ Sync WITHOUT alter in production (safe mode)
//     await sequelize.sync();
//     console.log("✅ Database synced");

//     // 🚀 Start Express server
//     app.listen(PORT, () => {
//       console.log(`🚀 Server running on port ${PORT}`);
//     });

//   } catch (error) {
//     console.error("❌ Failed to start server:", error);
//     process.exit(1);
//   }
// };

// // ▶️ Run server
// startServer();


require("dotenv").config();

const sequelize = require("./src/config/db");
const app = require("./src/app");

// ✅ Render provides PORT automatically
const PORT = process.env.PORT || 10000;

// 🚀 START SERVER FUNCTION
const startServer = async () => {
  try {
    // 🔌 Test DB connection first
    await sequelize.authenticate();
    console.log("✅ Database connection established");

    // ⚠️ Sync only in development (SAFE FOR PRODUCTION)
    if (process.env.NODE_ENV !== "production") {
      await sequelize.sync();
      console.log("✅ Database synced (dev mode)");
    }

    // 🚀 Start Express server
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });

  } catch (error) {
    console.error("❌ Failed to start server:", error);
    process.exit(1);
  }
};

startServer();