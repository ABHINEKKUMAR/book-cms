// // // // const { DataTypes } = require("sequelize");
// // // // const sequelize = require("../config/db");

// // // // const User = sequelize.define("User", {
// // // //   name: DataTypes.STRING,
// // // //   email: { type: DataTypes.STRING, unique: true },
// // // //   password: DataTypes.STRING,
// // // //   role: {
// // // //     type: DataTypes.STRING,
// // // //     defaultValue: "reader"
// // // //   }
// // // // });

// // // // module.exports = User;


// // // const { DataTypes } = require("sequelize");
// // // const sequelize = require("../config/db");

// // // const User = sequelize.define("User", {
// // //   name: {
// // //     type: DataTypes.STRING,
// // //     allowNull: false
// // //   },

// // //   email: {
// // //     type: DataTypes.STRING,
// // //     unique: true,
// // //     allowNull: false,
// // //     validate: {
// // //       isEmail: true
// // //     }
// // //   },

// // //   password: {
// // //     type: DataTypes.STRING,
// // //     allowNull: false
// // //   },

// // //   role: {
// // //     type: DataTypes.ENUM("admin", "editor", "reader"),
// // //     defaultValue: "reader"
// // //   },

// // //   // 🔥 NEW: TEAM SUPPORT
// // //   teamId: {
// // //     type: DataTypes.INTEGER,
// // //     allowNull: true
// // //   },

// // //   // 🔥 NEW: USER STATUS
// // //   isActive: {
// // //     type: DataTypes.BOOLEAN,
// // //     defaultValue: true
// // //   }

// // // }, {
// // //   timestamps: true
// // // });

// // // module.exports = User;





// // const { DataTypes } = require("sequelize");
// // const sequelize = require("../config/db");

// // const User = sequelize.define(
// //   "User",
// //   {
// //     // ================= BASIC INFO =================
// //     name: {
// //       type: DataTypes.STRING,
// //       allowNull: false,
// //     },

// //     email: {
// //       type: DataTypes.STRING,
// //       allowNull: false,
// //       unique: true,
// //       validate: {
// //         isEmail: true,
// //       },
// //     },

// //     password: {
// //       type: DataTypes.STRING,
// //       allowNull: false,
// //     },

// //     // ================= ROLE SYSTEM =================
// //     role: {
// //       type: DataTypes.ENUM("admin", "editor", "reader"),
// //       defaultValue: "reader",
// //       allowNull: false,
// //     },

// //     // ================= TEAM SYSTEM =================
// //     teamId: {
// //       type: DataTypes.INTEGER,
// //       allowNull: true,
// //     },

// //     // ================= STATUS =================
// //     isActive: {
// //       type: DataTypes.BOOLEAN,
// //       defaultValue: true,
// //     },

// //     // ================= FUTURE CMS SUPPORT =================
// //     permissions: {
// //       type: DataTypes.JSON,
// //       defaultValue: [],
// //     },

// //     lastLoginAt: {
// //       type: DataTypes.DATE,
// //       allowNull: true,
// //     },
// //   },
// //   {
// //     timestamps: true,

// //     // 🔥 IMPORTANT: hide password in all queries by default
// //     defaultScope: {
// //       attributes: { exclude: ["password"] },
// //     },

// //     scopes: {
// //       withPassword: {
// //         attributes: {},
// //       },
// //     },
// //   }
// // );

// // module.exports = User;



// const { DataTypes } = require("sequelize");
// const sequelize = require("../config/db");

// const User = sequelize.define(
//   "User",
//   {
//     // ================= BASIC INFO =================
//     name: {
//       type: DataTypes.STRING,
//       allowNull: false,
//     },

//     email: {
//       type: DataTypes.STRING,
//       allowNull: false,
//       unique: true,
//       validate: {
//         isEmail: true,
//       },
//       set(value) {
//         this.setDataValue("email", value.toLowerCase().trim());
//       },
//     },

//     password: {
//       type: DataTypes.STRING,
//       allowNull: false,
//     },

//     // ================= ROLE SYSTEM =================
//     role: {
//       type: DataTypes.ENUM("admin", "editor", "reader"),
//       defaultValue: "reader",
//       allowNull: false,
//     },

//     // ================= TEAM SYSTEM =================
//     teamId: {
//       type: DataTypes.INTEGER,
//       allowNull: true,
//     },

//     // ================= STATUS =================
//     isActive: {
//       type: DataTypes.BOOLEAN,
//       defaultValue: true,
//     },

//     // ================= PERMISSIONS =================
//     permissions: {
//       type: DataTypes.JSON,
//       defaultValue: [],
//     },

//     // ================= TRACKING =================
//     lastLoginAt: {
//       type: DataTypes.DATE,
//       allowNull: true,
//     },

//     // ======================================================
//     // 🔐 AUTH SYSTEM EXTENSIONS (VERY IMPORTANT)
//     // ======================================================

//     // 📧 EMAIL VERIFICATION
//     emailVerified: {
//       type: DataTypes.BOOLEAN,
//       defaultValue: false,
//     },

//     emailToken: {
//       type: DataTypes.STRING,
//       allowNull: true,
//     },

//     // 🔁 PASSWORD RESET
//     resetToken: {
//       type: DataTypes.STRING,
//       allowNull: true,
//     },

//     resetTokenExpiry: {
//       type: DataTypes.DATE,
//       allowNull: true,
//     },

//     // 🔄 REFRESH TOKEN
//     refreshToken: {
//       type: DataTypes.STRING,
//       allowNull: true,
//     },
//   },
//   {
//     timestamps: true,

//     // 🔥 HIDE PASSWORD + TOKENS BY DEFAULT
//     defaultScope: {
//       attributes: {
//         exclude: [
//           "password",
//           "emailToken",
//           "resetToken",
//           "refreshToken",
//         ],
//       },
//     },

//     scopes: {
//       withPassword: {
//         attributes: {},
//       },
//     },
//   }
// );

// module.exports = User;



const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const User = sequelize.define(
  "User",
  {
    // ================= BASIC INFO =================
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        len: [2, 100],
      },
    },

    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true,
      },
      set(value) {
        this.setDataValue("email", value.toLowerCase().trim());
      },
    },

    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    // ================= ROLE SYSTEM =================
    role: {
      type: DataTypes.ENUM("admin", "editor", "reader"),
      defaultValue: "reader",
      allowNull: false,
    },

    // ================= TEAM SYSTEM =================
    teamId: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },

    // ================= STATUS =================
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },

    // ================= PERMISSIONS =================
    permissions: {
      type: DataTypes.JSON,
      defaultValue: [],
    },

    // ================= TRACKING =================
    lastLoginAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },

    // ======================================================
    // 🔐 AUTH SYSTEM EXTENSIONS
    // ======================================================

    // 📧 EMAIL VERIFICATION
    emailVerified: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },

    emailToken: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    // 🔁 PASSWORD RESET
    resetToken: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    resetTokenExpiry: {
      type: DataTypes.DATE,
      allowNull: true,
    },

    // 🔄 REFRESH TOKEN
    refreshToken: {
      type: DataTypes.TEXT, // 🔥 FIX (was STRING → better as TEXT)
      allowNull: true,
    },
  },
  {
    timestamps: true,

    indexes: [
      {
        unique: true,
        fields: ["email"],
      },
      {
        fields: ["teamId"],
      },
    ],

    // 🔥 SECURITY: HIDE SENSITIVE DATA
    defaultScope: {
      attributes: {
        exclude: [
          "password",
          "emailToken",
          "resetToken",
          "resetTokenExpiry",
          "refreshToken",
        ],
      },
    },

    scopes: {
      withPassword: {
        attributes: {}, // include all fields
      },
    },
  }
);

module.exports = User;