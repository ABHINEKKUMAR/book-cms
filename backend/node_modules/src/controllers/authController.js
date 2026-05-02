// // // // // // // // const User = require("../models/User");
// // // // // // // // const bcrypt = require("bcryptjs");
// // // // // // // // const jwt = require("jsonwebtoken");

// // // // // // // // // // REGISTER
// // // // // // // // // exports.register = async (req, res) => {
// // // // // // // // //   try {
// // // // // // // // //     const { name, email, password } = req.body;

// // // // // // // // //     const hash = await bcrypt.hash(password, 10);

// // // // // // // // //     const user = await User.create({
// // // // // // // // //       name,
// // // // // // // // //       email,
// // // // // // // // //       password: hash
// // // // // // // // //     });

// // // // // // // // //     res.json(user);
// // // // // // // // //   } catch (err) {
// // // // // // // // //     res.status(500).json({ msg: "Register error" });
// // // // // // // // //   }
// // // // // // // // // };

// // // // // // // // // REGISTER
// // // // // // // // exports.register = async (req, res) => {
// // // // // // // //   try {
// // // // // // // //     const { name, email, password } = req.body;

// // // // // // // //     const hash = await bcrypt.hash(password, 10);

// // // // // // // //     const user = await User.create({
// // // // // // // //       name,
// // // // // // // //       email,
// // // // // // // //       password: hash
// // // // // // // //     });

// // // // // // // //     res.json(user);

// // // // // // // //   } catch (err) {
// // // // // // // //     console.error("❌ REGISTER ERROR:", err);   // 👈 ADD THIS
// // // // // // // //     res.status(500).json({ msg: err.message }); // 👈 SHOW REAL ERROR
// // // // // // // //   }
// // // // // // // // };

// // // // // // // // // LOGIN
// // // // // // // // exports.login = async (req, res) => {
// // // // // // // //   try {
// // // // // // // //     const { email, password } = req.body;

// // // // // // // //     const user = await User.findOne({ where: { email } });
// // // // // // // //     if (!user) return res.status(400).json({ msg: "User not found" });

// // // // // // // //     const match = await bcrypt.compare(password, user.password);
// // // // // // // //     if (!match) return res.status(400).json({ msg: "Wrong password" });

// // // // // // // //     const token = jwt.sign(
// // // // // // // //       { id: user.id, role: user.role },
// // // // // // // //       process.env.JWT_SECRET
// // // // // // // //     );

// // // // // // // //     res.json({ token, user });
// // // // // // // //   } catch (err) {
// // // // // // // //     res.status(500).json({ msg: "Login error" });
// // // // // // // //   }
// // // // // // // // };



// // // // // // // const User = require("../models/User");
// // // // // // // const bcrypt = require("bcryptjs");
// // // // // // // const jwt = require("jsonwebtoken");


// // // // // // // // 🔐 REGISTER
// // // // // // // exports.register = async (req, res) => {
// // // // // // //   try {
// // // // // // //     const { name, email, password } = req.body;

// // // // // // //     // ❗ VALIDATION
// // // // // // //     if (!name || !email || !password) {
// // // // // // //       return res.status(400).json({ msg: "All fields are required" });
// // // // // // //     }

// // // // // // //     // ❗ CHECK IF USER EXISTS
// // // // // // //     const existingUser = await User.findOne({ where: { email } });
// // // // // // //     if (existingUser) {
// // // // // // //       return res.status(400).json({ msg: "Email already registered" });
// // // // // // //     }

// // // // // // //     // 🔒 HASH PASSWORD
// // // // // // //     const hash = await bcrypt.hash(password, 10);

// // // // // // //     // 👤 CREATE USER
// // // // // // //     const user = await User.create({
// // // // // // //       name,
// // // // // // //       email,
// // // // // // //       password: hash,
// // // // // // //       role: "reader" // default role
// // // // // // //     });

// // // // // // //     // ❌ REMOVE PASSWORD FROM RESPONSE
// // // // // // //     const userData = user.toJSON();
// // // // // // //     delete userData.password;

// // // // // // //     res.json(userData);

// // // // // // //   } catch (err) {
// // // // // // //     console.error("❌ REGISTER ERROR:", err);
// // // // // // //     res.status(500).json({ msg: "Register error" });
// // // // // // //   }
// // // // // // // };



// // // // // // // // 🔐 LOGIN
// // // // // // // exports.login = async (req, res) => {
// // // // // // //   try {
// // // // // // //     const { email, password } = req.body;

// // // // // // //     // ❗ VALIDATION
// // // // // // //     if (!email || !password) {
// // // // // // //       return res.status(400).json({ msg: "Email and password required" });
// // // // // // //     }

// // // // // // //     // 🔍 FIND USER
// // // // // // //     const user = await User.findOne({ where: { email } });
// // // // // // //     if (!user) {
// // // // // // //       return res.status(400).json({ msg: "User not found" });
// // // // // // //     }

// // // // // // //     // 🔑 CHECK PASSWORD
// // // // // // //     const match = await bcrypt.compare(password, user.password);
// // // // // // //     if (!match) {
// // // // // // //       return res.status(400).json({ msg: "Wrong password" });
// // // // // // //     }

// // // // // // //     // 🎟️ CREATE TOKEN
// // // // // // //     const token = jwt.sign(
// // // // // // //       { id: user.id, role: user.role },
// // // // // // //       process.env.JWT_SECRET,
// // // // // // //       { expiresIn: "7d" } // better for production
// // // // // // //     );

// // // // // // //     // ❌ REMOVE PASSWORD
// // // // // // //     const userData = user.toJSON();
// // // // // // //     delete userData.password;

// // // // // // //     res.json({
// // // // // // //       token,
// // // // // // //       user: userData
// // // // // // //     });

// // // // // // //   } catch (err) {
// // // // // // //     console.error("❌ LOGIN ERROR:", err);
// // // // // // //     res.status(500).json({ msg: "Login error" });
// // // // // // //   }
// // // // // // // };



// // // // // // const User = require("../models/User");
// // // // // // const bcrypt = require("bcryptjs");
// // // // // // const jwt = require("jsonwebtoken");

// // // // // // // 🔐 REGISTER
// // // // // // exports.register = async (req, res) => {
// // // // // //   try {
// // // // // //     const { name, email, password, role } = req.body;

// // // // // //     if (!name || !email || !password) {
// // // // // //       return res.status(400).json({ msg: "All fields are required" });
// // // // // //     }

// // // // // //     const existingUser = await User.findOne({ where: { email } });
// // // // // //     if (existingUser) {
// // // // // //       return res.status(400).json({ msg: "Email already registered" });
// // // // // //     }

// // // // // //     const hash = await bcrypt.hash(password, 10);

// // // // // //     const user = await User.create({
// // // // // //       name,
// // // // // //       email,
// // // // // //       password: hash,
// // // // // //       role: role || "reader", // 🔥 allow role override (admin creation)
// // // // // //     });

// // // // // //     const userData = user.toJSON();
// // // // // //     delete userData.password;

// // // // // //     res.status(201).json({
// // // // // //       msg: "User created",
// // // // // //       user: userData
// // // // // //     });

// // // // // //   } catch (err) {
// // // // // //     console.error("❌ REGISTER ERROR:", err);
// // // // // //     res.status(500).json({ msg: "Register error" });
// // // // // //   }
// // // // // // };

// // // // // // // 🔐 LOGIN
// // // // // // exports.login = async (req, res) => {
// // // // // //   try {
// // // // // //     const { email, password } = req.body;

// // // // // //     if (!email || !password) {
// // // // // //       return res.status(400).json({ msg: "Email and password required" });
// // // // // //     }

// // // // // //     const user = await User.findOne({ where: { email } });
// // // // // //     if (!user) {
// // // // // //       return res.status(400).json({ msg: "User not found" });
// // // // // //     }

// // // // // //     const match = await bcrypt.compare(password, user.password);
// // // // // //     if (!match) {
// // // // // //       return res.status(400).json({ msg: "Wrong password" });
// // // // // //     }

// // // // // //     // 🔥 Better token payload
// // // // // //     const token = jwt.sign(
// // // // // //       {
// // // // // //         id: user.id,
// // // // // //         role: user.role,
// // // // // //         email: user.email
// // // // // //       },
// // // // // //       process.env.JWT_SECRET,
// // // // // //       { expiresIn: "7d" }
// // // // // //     );

// // // // // //     const userData = user.toJSON();
// // // // // //     delete userData.password;

// // // // // //     res.json({
// // // // // //       token,
// // // // // //       user: userData
// // // // // //     });

// // // // // //   } catch (err) {
// // // // // //     console.error("❌ LOGIN ERROR:", err);
// // // // // //     res.status(500).json({ msg: "Login error" });
// // // // // //   }
// // // // // // };


// // // // // const User = require("../models/User");
// // // // // const Team = require("../models/Team"); // 🔥 NEW
// // // // // const bcrypt = require("bcryptjs");
// // // // // const jwt = require("jsonwebtoken");

// // // // // // ================= REGISTER =================
// // // // // exports.register = async (req, res) => {
// // // // //   try {
// // // // //     const { name, email, password } = req.body;

// // // // //     // ❗ VALIDATION
// // // // //     if (!name || !email || !password) {
// // // // //       return res.status(400).json({ msg: "All fields are required" });
// // // // //     }

// // // // //     // ❗ CHECK EXISTING
// // // // //     const existingUser = await User.findOne({ where: { email } });
// // // // //     if (existingUser) {
// // // // //       return res.status(400).json({ msg: "Email already registered" });
// // // // //     }

// // // // //     // 🔒 HASH PASSWORD
// // // // //     const hash = await bcrypt.hash(password, 10);

// // // // //     // 👤 CREATE USER (NO ROLE OVERRIDE ❌)
// // // // //     const user = await User.create({
// // // // //       name,
// // // // //       email,
// // // // //       password: hash,
// // // // //       role: "admin" // 🔥 First user becomes admin of their team
// // // // //     });

// // // // //     // 🏢 CREATE TEAM
// // // // //     const team = await Team.create({
// // // // //       name: `${name}'s Team`,
// // // // //       ownerId: user.id
// // // // //     });

// // // // //     // 🔗 LINK USER → TEAM
// // // // //     user.teamId = team.id;
// // // // //     await user.save();

// // // // //     // ❌ REMOVE PASSWORD
// // // // //     const userData = user.toJSON();
// // // // //     delete userData.password;

// // // // //     res.status(201).json({
// // // // //       msg: "User registered",
// // // // //       user: userData
// // // // //     });

// // // // //   } catch (err) {
// // // // //     console.error("❌ REGISTER ERROR:", err);
// // // // //     res.status(500).json({ msg: "Register error" });
// // // // //   }
// // // // // };

// // // // // // ================= LOGIN =================
// // // // // exports.login = async (req, res) => {
// // // // //   try {
// // // // //     const { email, password } = req.body;

// // // // //     // ❗ VALIDATION
// // // // //     if (!email || !password) {
// // // // //       return res.status(400).json({ msg: "Email and password required" });
// // // // //     }

// // // // //     // 🔍 FIND USER
// // // // //     const user = await User.findOne({ where: { email } });
// // // // //     if (!user) {
// // // // //       return res.status(400).json({ msg: "User not found" });
// // // // //     }

// // // // //     // 🔒 CHECK ACTIVE
// // // // //     if (!user.isActive) {
// // // // //       return res.status(403).json({ msg: "Account disabled" });
// // // // //     }

// // // // //     // 🔑 CHECK PASSWORD
// // // // //     const match = await bcrypt.compare(password, user.password);
// // // // //     if (!match) {
// // // // //       return res.status(400).json({ msg: "Wrong password" });
// // // // //     }

// // // // //     // 🎟️ TOKEN (🔥 INCLUDE teamId)
// // // // //     const token = jwt.sign(
// // // // //       {
// // // // //         id: user.id,
// // // // //         role: user.role,
// // // // //         teamId: user.teamId,
// // // // //         email: user.email
// // // // //       },
// // // // //       process.env.JWT_SECRET,
// // // // //       { expiresIn: "7d" }
// // // // //     );

// // // // //     // ❌ REMOVE PASSWORD
// // // // //     const userData = user.toJSON();
// // // // //     delete userData.password;

// // // // //     res.json({
// // // // //       token,
// // // // //       user: userData
// // // // //     });

// // // // //   } catch (err) {
// // // // //     console.error("❌ LOGIN ERROR:", err);
// // // // //     res.status(500).json({ msg: "Login error" });
// // // // //   }
// // // // // };





// // // // const User = require("../models/User");
// // // // const Team = require("../models/Team");
// // // // const bcrypt = require("bcryptjs");
// // // // const jwt = require("jsonwebtoken");
// // // // const sequelize = require("../config/db");

// // // // // ================= REGISTER =================
// // // // exports.register = async (req, res) => {
// // // //   const transaction = await sequelize.transaction();

// // // //   try {
// // // //     const { name, email, password } = req.body;

// // // //     // ❗ VALIDATION
// // // //     if (!name || !email || !password) {
// // // //       await transaction.rollback();
// // // //       return res.status(400).json({ msg: "All fields are required" });
// // // //     }

// // // //     // ❗ CHECK EXISTING USER
// // // //     const existingUser = await User.findOne({ where: { email } });
// // // //     if (existingUser) {
// // // //       await transaction.rollback();
// // // //       return res.status(400).json({ msg: "Email already registered" });
// // // //     }

// // // //     // 🔒 HASH PASSWORD
// // // //     const hash = await bcrypt.hash(password, 10);

// // // //     // 👤 CREATE USER (SAFE DEFAULT ROLE)
// // // //     const user = await User.create({
// // // //       name,
// // // //       email,
// // // //       password: hash,
// // // //       role: "reader", // ✅ SAFE DEFAULT
// // // //       isActive: true,
// // // //     }, { transaction });

// // // //     // 🏢 CREATE TEAM
// // // //     const team = await Team.create({
// // // //       name: `${name}'s Team`,
// // // //       ownerId: user.id,
// // // //     }, { transaction });

// // // //     // 🔗 LINK USER → TEAM
// // // //     user.teamId = team.id;

// // // //     // 🔥 FIRST USER OF TEAM → ADMIN
// // // //     user.role = "admin";

// // // //     await user.save({ transaction });

// // // //     await transaction.commit();

// // // //     // ❌ REMOVE PASSWORD
// // // //     const userData = user.toJSON();
// // // //     delete userData.password;

// // // //     res.status(201).json({
// // // //       msg: "User registered",
// // // //       user: userData,
// // // //     });

// // // //   } catch (err) {
// // // //     await transaction.rollback();
// // // //     console.error("❌ REGISTER ERROR:", err);

// // // //     res.status(500).json({ msg: "Register error" });
// // // //   }
// // // // };


// // // // // ================= LOGIN =================
// // // // exports.login = async (req, res) => {
// // // //   try {
// // // //     const { email, password } = req.body;

// // // //     // ❗ VALIDATION
// // // //     if (!email || !password) {
// // // //       return res.status(400).json({ msg: "Email and password required" });
// // // //     }

// // // //     // 🔍 FIND USER
// // // //     const user = await User.findOne({ where: { email } });
// // // //     if (!user) {
// // // //       return res.status(400).json({ msg: "User not found" });
// // // //     }

// // // //     // 🔒 CHECK ACTIVE
// // // //     if (!user.isActive) {
// // // //       return res.status(403).json({ msg: "Account disabled" });
// // // //     }

// // // //     // 🔑 CHECK PASSWORD
// // // //     const match = await bcrypt.compare(password, user.password);
// // // //     if (!match) {
// // // //       return res.status(400).json({ msg: "Wrong password" });
// // // //     }

// // // //     // 🎟️ TOKEN (🔥 COMPLETE PAYLOAD)
// // // //     const token = jwt.sign(
// // // //       {
// // // //         id: user.id,
// // // //         role: user.role,
// // // //         teamId: user.teamId,
// // // //         email: user.email,
// // // //         permissions: user.permissions || [],
// // // //       },
// // // //       process.env.JWT_SECRET,
// // // //       { expiresIn: "7d" }
// // // //     );

// // // //     // ❌ REMOVE PASSWORD
// // // //     const userData = user.toJSON();
// // // //     delete userData.password;

// // // //     res.json({
// // // //       token,
// // // //       user: userData,
// // // //     });

// // // //   } catch (err) {
// // // //     console.error("❌ LOGIN ERROR:", err);
// // // //     res.status(500).json({ msg: "Login error" });
// // // //   }
// // // // };




// // // const User = require("../models/User");
// // // const Team = require("../models/Team");
// // // const bcrypt = require("bcryptjs");
// // // const jwt = require("jsonwebtoken");
// // // const sequelize = require("../config/db");

// // // // ======================================================
// // // // ===================== REGISTER =======================
// // // // ======================================================
// // // exports.register = async (req, res) => {
// // //   const transaction = await sequelize.transaction();

// // //   try {
// // //     const { name, email, password } = req.body;

// // //     // ❗ VALIDATION
// // //     if (!name || !email || !password) {
// // //       await transaction.rollback();
// // //       return res.status(400).json({ msg: "All fields are required" });
// // //     }

// // //     // ❗ CHECK EXISTING USER
// // //     const existingUser = await User.findOne({ where: { email } });

// // //     if (existingUser) {
// // //       await transaction.rollback();
// // //       return res.status(400).json({ msg: "Email already registered" });
// // //     }

// // //     // 🔒 HASH PASSWORD
// // //     const hash = await bcrypt.hash(password, 10);

// // //     // 👤 CREATE USER (DEFAULT ROLE SAFE)
// // //     const user = await User.create(
// // //       {
// // //         name,
// // //         email,
// // //         password: hash,
// // //         role: "reader", // default safe role
// // //         isActive: true,
// // //       },
// // //       { transaction }
// // //     );

// // //     // 🏢 CREATE TEAM
// // //     const team = await Team.create(
// // //       {
// // //         name: `${name}'s Team`,
// // //         ownerId: user.id,
// // //       },
// // //       { transaction }
// // //     );

// // //     // 🔗 LINK USER → TEAM (IMPORTANT FIX)
// // //     user.teamId = team.id;

// // //     // 🔥 FIRST USER BECOMES ADMIN
// // //     // (only if no other admin exists in team system)
// // //     const adminExists = await User.count({
// // //       where: { role: "admin" },
// // //       transaction,
// // //     });

// // //     if (adminExists === 0) {
// // //       user.role = "admin";
// // //     }

// // //     await user.save({ transaction });

// // //     await transaction.commit();

// // //     // ❌ REMOVE PASSWORD BEFORE RESPONSE
// // //     const userData = user.toJSON();
// // //     delete userData.password;

// // //     return res.status(201).json({
// // //       msg: "User registered successfully",
// // //       user: userData,
// // //     });
// // //   } catch (err) {
// // //     await transaction.rollback();
// // //     console.error("❌ REGISTER ERROR:", err);

// // //     return res.status(500).json({
// // //       msg: "Register error",
// // //     });
// // //   }
// // // };

// // // // ======================================================
// // // // ======================= LOGIN ========================
// // // // ======================================================
// // // exports.login = async (req, res) => {
// // //   try {
// // //     const { email, password } = req.body;

// // //     // ❗ VALIDATION
// // //     if (!email || !password) {
// // //       return res.status(400).json({ msg: "Email and password required" });
// // //     }

// // //     // 🔍 FIND USER
// // //     const user = await User.findOne({ where: { email } });

// // //     if (!user) {
// // //       return res.status(400).json({ msg: "User not found" });
// // //     }

// // //     // 🔒 CHECK ACTIVE STATUS
// // //     if (!user.isActive) {
// // //       return res.status(403).json({ msg: "Account disabled" });
// // //     }

// // //     // 🔑 PASSWORD CHECK
// // //     const match = await bcrypt.compare(password, user.password);

// // //     if (!match) {
// // //       return res.status(400).json({ msg: "Wrong password" });
// // //     }

// // //     // 🎟️ JWT TOKEN
// // //     const token = jwt.sign(
// // //       {
// // //         id: user.id,
// // //         role: user.role,
// // //         teamId: user.teamId,
// // //         email: user.email,
// // //         permissions: user.permissions || [],
// // //       },
// // //       process.env.JWT_SECRET,
// // //       { expiresIn: "7d" }
// // //     );

// // //     // ❌ REMOVE PASSWORD
// // //     const userData = user.toJSON();
// // //     delete userData.password;

// // //     return res.json({
// // //       token,
// // //       user: userData,
// // //     });
// // //   } catch (err) {
// // //     console.error("❌ LOGIN ERROR:", err);

// // //     return res.status(500).json({
// // //       msg: "Login error",
// // //     });
// // //   }
// // // };




// // const User = require("../models/User");
// // const Team = require("../models/Team");
// // const bcrypt = require("bcryptjs");
// // const jwt = require("jsonwebtoken");
// // const sequelize = require("../config/db");

// // // ======================================================
// // // ===================== REGISTER =======================
// // // ======================================================
// // exports.register = async (req, res) => {
// //   const transaction = await sequelize.transaction();

// //   try {
// //     let { name, email, password } = req.body;

// //     // ================= VALIDATION =================
// //     if (!name || !email || !password) {
// //       await transaction.rollback();
// //       return res.status(400).json({ msg: "All fields are required" });
// //     }

// //     // normalize email
// //     email = email.toLowerCase().trim();

// //     // basic password check
// //     if (password.length < 6) {
// //       await transaction.rollback();
// //       return res.status(400).json({
// //         msg: "Password must be at least 6 characters",
// //       });
// //     }

// //     // ================= CHECK USER =================
// //     const existingUser = await User.findOne({ where: { email } });

// //     if (existingUser) {
// //       await transaction.rollback();
// //       return res.status(400).json({ msg: "Email already registered" });
// //     }

// //     // ================= HASH =================
// //     const hash = await bcrypt.hash(password, 10);

// //     // ================= CREATE USER =================
// //     const user = await User.create(
// //       {
// //         name,
// //         email,
// //         password: hash,
// //         role: "reader",
// //         isActive: true,
// //       },
// //       { transaction }
// //     );

// //     // ================= CREATE TEAM =================
// //     const team = await Team.create(
// //       {
// //         name: `${name}'s Team`,
// //         ownerId: user.id,
// //       },
// //       { transaction }
// //     );

// //     // ================= LINK TEAM =================
// //     user.teamId = team.id;

// //     // 🔥 FIRST USER OF TEAM = ADMIN
// //     user.role = "admin";

// //     await user.save({ transaction });

// //     await transaction.commit();

// //     // ================= TOKEN =================
// //     const token = jwt.sign(
// //       {
// //         id: user.id,
// //         role: user.role,
// //         teamId: user.teamId,
// //         email: user.email,
// //         permissions: user.permissions || [],
// //       },
// //       process.env.JWT_SECRET,
// //       { expiresIn: "7d" }
// //     );

// //     // ================= RESPONSE =================
// //     const userData = user.toJSON();
// //     delete userData.password;

// //     return res.status(201).json({
// //       msg: "User registered successfully",
// //       token, // 🔥 auto login
// //       user: userData,
// //     });

// //   } catch (err) {
// //     await transaction.rollback();
// //     console.error("❌ REGISTER ERROR:", err);

// //     return res.status(500).json({
// //       msg: "Register error",
// //     });
// //   }
// // };


// // // ======================================================
// // // ======================= LOGIN ========================
// // // ======================================================
// // exports.login = async (req, res) => {
// //   try {
// //     let { email, password } = req.body;

// //     // ================= VALIDATION =================
// //     if (!email || !password) {
// //       return res.status(400).json({
// //         msg: "Email and password required",
// //       });
// //     }

// //     email = email.toLowerCase().trim();

// //     // ================= FIND USER =================
// //     const user = await User.findOne({ where: { email } });

// //     if (!user) {
// //       return res.status(400).json({ msg: "User not found" });
// //     }

// //     // ================= STATUS =================
// //     if (!user.isActive) {
// //       return res.status(403).json({
// //         msg: "Account disabled",
// //       });
// //     }

// //     // ================= PASSWORD =================
// //     const match = await bcrypt.compare(password, user.password);

// //     if (!match) {
// //       return res.status(400).json({ msg: "Wrong password" });
// //     }

// //     // ================= TOKEN =================
// //     const token = jwt.sign(
// //       {
// //         id: user.id,
// //         role: user.role,
// //         teamId: user.teamId,
// //         email: user.email,
// //         permissions: user.permissions || [],
// //       },
// //       process.env.JWT_SECRET,
// //       { expiresIn: "7d" }
// //     );

// //     // ================= RESPONSE =================
// //     const userData = user.toJSON();
// //     delete userData.password;

// //     return res.json({
// //       token,
// //       user: userData,
// //     });

// //   } catch (err) {
// //     console.error("❌ LOGIN ERROR:", err);

// //     return res.status(500).json({
// //       msg: "Login error",
// //     });
// //   }
// // };



// const User = require("../models/User");
// const Team = require("../models/Team");
// const bcrypt = require("bcryptjs");
// const jwt = require("jsonwebtoken");
// const sequelize = require("../config/db");
// const crypto = require("crypto");
// const { sendEmail } = require("../utils/sendEmail");

// // ======================================================
// // ===================== REGISTER =======================
// // ======================================================
// exports.register = async (req, res) => {
//   const transaction = await sequelize.transaction();

//   try {
//     let { name, email, password } = req.body;

//     if (!name || !email || !password) {
//       await transaction.rollback();
//       return res.status(400).json({ msg: "All fields are required" });
//     }

//     email = email.toLowerCase().trim();

//     if (password.length < 6) {
//       await transaction.rollback();
//       return res.status(400).json({
//         msg: "Password must be at least 6 characters",
//       });
//     }

//     const existingUser = await User.findOne({ where: { email } });

//     if (existingUser) {
//       await transaction.rollback();
//       return res.status(400).json({ msg: "Email already registered" });
//     }

//     const hash = await bcrypt.hash(password, 10);

//     // 🔐 EMAIL TOKEN
//     const emailToken = crypto.randomBytes(32).toString("hex");

//     const user = await User.create(
//       {
//         name,
//         email,
//         password: hash,
//         role: "reader",
//         emailToken,
//       },
//       { transaction }
//     );

//     const team = await Team.create(
//       {
//         name: `${name}'s Team`,
//         ownerId: user.id,
//       },
//       { transaction }
//     );

//     user.teamId = team.id;
//     user.role = "admin";

//     await user.save({ transaction });

//     await transaction.commit();

//     // 📧 SEND EMAIL
//     const verifyURL = `${process.env.CLIENT_URL}/verify/${emailToken}`;

//     await sendEmail(
//       user.email,
//       "Verify Email",
//       `<h3>Verify your email</h3><a href="${verifyURL}">${verifyURL}</a>`
//     );

//     const userData = user.toJSON();
//     delete userData.password;

//     return res.status(201).json({
//       msg: "Registered successfully. Please verify email.",
//       user: userData,
//     });

//   } catch (err) {
//     await transaction.rollback();
//     console.error("❌ REGISTER ERROR:", err);

//     return res.status(500).json({ msg: "Register error" });
//   }
// };


// // ======================================================
// // ======================= LOGIN ========================
// // ======================================================
// exports.login = async (req, res) => {
//   try {
//     let { email, password } = req.body;

//     if (!email || !password) {
//       return res.status(400).json({
//         msg: "Email and password required",
//       });
//     }

//     email = email.toLowerCase().trim();

//     // 🔥 FIXED (IMPORTANT)
//     const user = await User.scope("withPassword").findOne({
//       where: { email },
//     });

//     if (!user) {
//       return res.status(400).json({ msg: "User not found" });
//     }

//     if (!user.isActive) {
//       return res.status(403).json({ msg: "Account disabled" });
//     }

//     // 🔐 EMAIL CHECK
//     if (!user.emailVerified) {
//       return res.status(403).json({
//         msg: "Please verify your email",
//       });
//     }

//     const match = await bcrypt.compare(password, user.password);

//     if (!match) {
//       return res.status(400).json({ msg: "Wrong password" });
//     }

//     // ================= TOKENS =================
//     const payload = {
//       id: user.id,
//       role: user.role,
//       teamId: user.teamId,
//       email: user.email,
//       permissions: user.permissions || [],
//     };

//     const accessToken = jwt.sign(payload, process.env.JWT_SECRET, {
//       expiresIn: "15m",
//     });

//     const refreshToken = jwt.sign(
//       payload,
//       process.env.JWT_REFRESH_SECRET,
//       { expiresIn: "7d" }
//     );

//     user.refreshToken = refreshToken;
//     user.lastLoginAt = new Date();

//     await user.save();

//     const userData = user.toJSON();
//     delete userData.password;

//     return res.json({
//       accessToken,
//       refreshToken,
//       user: userData,
//     });

//   } catch (err) {
//     console.error("❌ LOGIN ERROR:", err);
//     return res.status(500).json({ msg: "Login error" });
//   }
// };

const User = require("../models/User");
const Team = require("../models/Team");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const sequelize = require("../config/db");
const crypto = require("crypto");
const { sendEmail } = require("../utils/sendEmail");

// ======================================================
// ===================== REGISTER =======================
// ======================================================
exports.register = async (req, res) => {
  const transaction = await sequelize.transaction();

  try {
    let { name, email, password } = req.body;

    if (!name || !email || !password) {
      await transaction.rollback();
      return res.status(400).json({ msg: "All fields are required" });
    }

    email = email.toLowerCase().trim();

    if (password.length < 6) {
      await transaction.rollback();
      return res.status(400).json({
        msg: "Password must be at least 6 characters",
      });
    }

    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      await transaction.rollback();
      return res.status(400).json({ msg: "Email already registered" });
    }

    const hash = await bcrypt.hash(password, 10);
    const emailToken = crypto.randomBytes(32).toString("hex");

    const user = await User.create(
      {
        name,
        email,
        password: hash,
        role: "reader",
        emailToken,
      },
      { transaction }
    );

    const team = await Team.create(
      {
        name: `${name}'s Team`,
        ownerId: user.id,
      },
      { transaction }
    );

    user.teamId = team.id;
    user.role = "admin";

    await user.save({ transaction });
    await transaction.commit();

    const verifyURL = `${process.env.CLIENT_URL}/verify/${emailToken}`;

    await sendEmail(
      user.email,
      "Verify Email",
      `<h3>Verify your email</h3><a href="${verifyURL}">${verifyURL}</a>`
    );

    const userData = user.toJSON();
    delete userData.password;

    return res.status(201).json({
      msg: "Registered successfully. Please verify email.",
      user: userData,
    });

  } catch (err) {
    await transaction.rollback();
    console.error("❌ REGISTER ERROR:", err);
    return res.status(500).json({ msg: "Register error" });
  }
};

// ======================================================
// ======================= LOGIN ========================
// ======================================================
exports.login = async (req, res) => {
  try {
    let { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        msg: "Email and password required",
      });
    }

    email = email.toLowerCase().trim();

    const user = await User.scope("withPassword").findOne({
      where: { email },
    });

    if (!user) return res.status(400).json({ msg: "User not found" });

    if (!user.isActive)
      return res.status(403).json({ msg: "Account disabled" });

    if (!user.emailVerified)
      return res.status(403).json({ msg: "Please verify your email" });

    const match = await bcrypt.compare(password, user.password);
    if (!match)
      return res.status(400).json({ msg: "Wrong password" });

    const payload = {
      id: user.id,
      role: user.role,
      teamId: user.teamId,
      email: user.email,
      permissions: user.permissions || [],
    };

    const accessToken = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: "15m",
    });

    const refreshToken = jwt.sign(
      payload,
      process.env.JWT_REFRESH_SECRET,
      { expiresIn: "7d" }
    );

    user.refreshToken = refreshToken;
    user.lastLoginAt = new Date();
    await user.save();

    const userData = user.toJSON();
    delete userData.password;

    return res.json({
      accessToken,
      refreshToken,
      user: userData,
    });

  } catch (err) {
    console.error("❌ LOGIN ERROR:", err);
    return res.status(500).json({ msg: "Login error" });
  }
};

// ======================================================
// ================= EMAIL VERIFY =======================
// ======================================================
exports.verifyEmail = async (req, res) => {
  try {
    const { token } = req.params;

    const user = await User.findOne({ where: { emailToken: token } });

    if (!user) {
      return res.status(400).json({ msg: "Invalid or expired token" });
    }

    user.emailVerified = true;
    user.emailToken = null;

    await user.save();

    return res.json({ msg: "Email verified successfully" });

  } catch (err) {
    console.error("❌ VERIFY ERROR:", err);
    return res.status(500).json({ msg: "Verification error" });
  }
};

// ======================================================
// ================= FORGOT PASSWORD ====================
// ======================================================
exports.forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ where: { email } });

    if (!user) return res.json({ msg: "If email exists, link sent" });

    const resetToken = crypto.randomBytes(32).toString("hex");

    user.resetToken = resetToken;
    user.resetTokenExpiry = Date.now() + 1000 * 60 * 15; // 15 min

    await user.save();

    const resetURL = `${process.env.CLIENT_URL}/reset/${resetToken}`;

    await sendEmail(
      user.email,
      "Reset Password",
      `<h3>Reset your password</h3><a href="${resetURL}">${resetURL}</a>`
    );

    return res.json({ msg: "Reset link sent" });

  } catch (err) {
    console.error("❌ FORGOT ERROR:", err);
    return res.status(500).json({ msg: "Error sending reset link" });
  }
};

// ======================================================
// ================= RESET PASSWORD =====================
// ======================================================
exports.resetPassword = async (req, res) => {
  try {
    const { token } = req.params;
    const { password } = req.body;

    const user = await User.findOne({
      where: { resetToken: token },
    });

    if (!user || user.resetTokenExpiry < Date.now()) {
      return res.status(400).json({ msg: "Invalid or expired token" });
    }

    const hash = await bcrypt.hash(password, 10);

    user.password = hash;
    user.resetToken = null;
    user.resetTokenExpiry = null;

    await user.save();

    return res.json({ msg: "Password reset successful" });

  } catch (err) {
    console.error("❌ RESET ERROR:", err);
    return res.status(500).json({ msg: "Reset error" });
  }
};

// ======================================================
// ================= REFRESH TOKEN ======================
// ======================================================
exports.refreshToken = async (req, res) => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      return res.status(401).json({ msg: "No token provided" });
    }

    const decoded = jwt.verify(
      refreshToken,
      process.env.JWT_REFRESH_SECRET
    );

    const user = await User.findByPk(decoded.id);

    if (!user || user.refreshToken !== refreshToken) {
      return res.status(403).json({ msg: "Invalid token" });
    }

    const payload = {
      id: user.id,
      role: user.role,
      teamId: user.teamId,
      email: user.email,
      permissions: user.permissions || [],
    };

    const newAccessToken = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: "15m",
    });

    return res.json({ accessToken: newAccessToken });

  } catch (err) {
    console.error("❌ REFRESH ERROR:", err);
    return res.status(403).json({ msg: "Token expired" });
  }
};