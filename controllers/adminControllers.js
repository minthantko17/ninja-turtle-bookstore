const BookModel = require("../models/bookModel");
const Book = new BookModel();

async function listBooks(req, res) {
  const books = await Book.findByAllCategory();
  res.render("adminIndex", {
    layout: "adminLayout",
    books: books,
  });
}

module.exports = {
  listBooks,
};
