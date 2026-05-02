// const express = require("express");
// const cors = require("cors");

// const app = express();
// app.use("/api/auth", require("./routes/authRoutes"));
// app.use(express.json());
// app.use(cors());

// app.get("/", (req, res) => {
//   res.send("CMS Running");
// });

// module.exports = app;






const express = require("express");
const cors = require("cors");

const app = express();

// ✅ FIRST: middleware
app.use(express.json());
app.use(cors());

// ✅ THEN: routes
app.use("/api/auth", require("./routes/authRoutes"));

app.use("/api/test", require("./routes/testRoutes"));
//test   routes 
app.use("/api/test", require("./routes/testRoutes"));


//book
app.use("/api/books", require("./routes/bookRoutes"));

//page
app.use("/api/pages", require("./routes/pageRoutes"));

//admin
app.use("/api/admin", require("./routes/adminRoutes"));


app.use("/uploads", express.static("uploads"));

// ✅ test route
app.get("/", (req, res) => {
  res.send("CMS Running");
});

module.exports = app;