const BookModel = require("../models/bookModel");
const Book = new BookModel();
const BookCategoryModel = require("../models/bookCategoryModel");
const BookCategory = new BookCategoryModel();
const CategoryModel = require("../models/categoryModel");
const Category = new CategoryModel();

async function listBooks(req, res) {
  const books = await Book.findByAllCategory();
  res.render("adminIndex", {
    layout: "adminLayout",
    books: books,
    isList: true,
  });
}

async function viewBookDetails(req, res) {
  const book_id = req.params.id;
  let books = await Book.findById(book_id);
  const bookDetails = books[0];
  await addCategoriesToBookDetail(bookDetails);
  const markedCategories = await markCategories(bookDetails.categories);

  //modify date format
  const dateStr = bookDetails.publication_date + "";
  const date = new Date(dateStr);
  const formattedDate = `${date.getUTCFullYear()}-${(date.getUTCMonth() + 1)
    .toString()
    .padStart(2, "0")}-${date.getUTCDate().toString().padStart(2, "0")}`;
  bookDetails.publication_date = formattedDate;
  console.log(bookDetails);

  res.render("adminBookDetail", {
    layout: "adminLayout",
    bookDetail: bookDetails,
    isList: false,
    showImage: true,
    categories: markedCategories,
  });
}

module.exports = {
  listBooks,
  viewBookDetails,
};

//Helper functions
async function addCategoriesToBookDetail(bookDetail) {
  const categories = await BookCategory.findByBookId(2);
  bookDetail.categories = categories.map((e) => e.category_name);
  return bookDetail;
}

async function markCategories(categories) {
  let allCategories = await Category.findAll();
  allCategories = allCategories.map((category) => {
    categories.forEach((bc) => {
      if (bc == category.name) {
        category.marked = true;
      }
    });
    return category;
  });
  return allCategories;
}

//markCategories(["Comedy", "Romance"]);
