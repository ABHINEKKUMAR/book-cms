const router = require("express").Router();
const Book = require("../models/Book");
const auth = require("../middleware/auth");
const role = require("../middleware/role");


// 📚 GET ALL BOOKS (PUBLIC)
router.get("/", async (req, res) => {
  const books = await Book.findAll();
  res.json(books);
});


// ➕ ADD BOOK (ADMIN ONLY)
router.post("/", auth, role(["admin"]), async (req, res) => {
  const book = await Book.create(req.body);
  res.json(book);
});


// ❌ DELETE BOOK (ADMIN ONLY)
router.delete("/:id", auth, role(["admin"]), async (req, res) => {
  await Book.destroy({ where: { id: req.params.id } });
  res.json({ msg: "Book deleted" });
});

module.exports = router;