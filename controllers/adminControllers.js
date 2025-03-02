const BookModel = require("../models/bookModel");
const Book = new BookModel();
const BookCategoryModel = require("../models/bookCategoryModel");
const BookCategory = new BookCategoryModel();
const CategoryModel = require("../models/categoryModel");
const Category = new CategoryModel();
const fs = require("node:fs");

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
  // console.log(bookDetails);

  res.render("adminBookDetail", {
    layout: "adminLayout",
    bookDetail: bookDetails,
    isList: false,
    showImage: true,
    categories: markedCategories,
  });
}

async function updateBookDetail(req, res) {
  const bookId = req.params.id;
  const updateFormData = req.body;
  const data = {
    title: updateFormData.title,
    author: updateFormData.author,
    stock: updateFormData.stock,
    isbn: updateFormData.isbn,
    dimension: updateFormData.dimension,
    languages: updateFormData.language,
    publisher: updateFormData.publisher,
    publication_date: updateFormData.publication_date,
    descriptions: updateFormData.description,
    soft_new_price: updateFormData.soft_new_price,
    soft_used_price: updateFormData.soft_used_price,
    hard_new_price: updateFormData.hard_new_price,
    hard_used_price: updateFormData.hard_used_price,
    bookOftheWeek: updateFormData.bookOftheWeek ? 1 : 0,
  };

  if (req.file) {
    data.image_url = req.file.filename;
    const result = await Book.findById(bookId);
    const original_image_url = result[0].image_url;

    /* delete original image if updated*/
    fs.unlink(`./public/img/${original_image_url}`, (err) => {
      if (err) console.log(err);
    });
  }

  try {
    await Book.update(bookId, data);
    await BookCategory.delete({ book_id: bookId });
  } catch (err) {
    console.log("Error in updating book details");
  }

  //Update Categories related to book
  const categories = req.body.categories;
  const categoryBookData = [];
  try {
    if (Array.isArray(categories)) {
      categories.forEach(async (category) => {
        categoryBookData.push({ book_id: bookId, category_id: category });
      });
      await BookCategory.insertMultipleRows(categoryBookData);
    } else {
      await BookCategory.create({ book_id: bookId, category_id: categories });
    }
  } catch (err) {
    console.log("Error in updating book_category table.");
  }

  res.status(200).redirect(`/BookDetail/${bookId}`);
}

module.exports = {
  listBooks,
  viewBookDetails,
  updateBookDetail,
};

//Helper functions
async function addCategoriesToBookDetail(bookDetail) {
  const categories = await BookCategory.findByBookId(bookDetail.book_id);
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
