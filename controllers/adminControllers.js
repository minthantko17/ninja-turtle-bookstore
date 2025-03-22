const BookModel = require("../models/bookModel");
const Book = new BookModel();
const BookCategoryModel = require("../models/bookCategoryModel");
const BookCategory = new BookCategoryModel();
const CategoryModel = require("../models/categoryModel");
const Category = new CategoryModel();
const DiscountModel = require("../models/discountModel");
const Discount = new DiscountModel();
const fs = require("node:fs");
const e = require("express");

async function listBooks(req, res) {
  const category = req.params.category;
  const searchTerm = req.query.searchTerm || null;
  const successMessage = req.query.success || "";
  const errorMessage = req.query.error || "";
  const deleteMessage = req.query.delete || "";
  /** Pagination */
  const page = req.query.page || 1;
  const limit = 15;
  const offset = (page - 1) * limit;

  /** Total pages */
  let totalBooks = 0;
  let totalPages = 0;

  let books = [];
  let finalBooks = [];
  let categories = [];
  try {
    if (category) {
      books = await Book.findByCategory(category);
      books.sort((a, b) => b.title.localeCompare(a.title));
    } else if (searchTerm) {
      books = await Book.search({ searchTerm: searchTerm });
    } else {
      books = await Book.findAll();
      books.sort((a, b) => a.book_id - b.book_id);
    }
    categories = await Category.findAll();

    //add multiple categories (if any)
    finalBooks = await addCategoriesToAllBooks(books);
    totalBooks = finalBooks.length;
    totalPages = Math.ceil(totalBooks / limit);
    finalBooks = finalBooks.slice(offset, offset + limit);
  } catch (err) {
    console.log(err);
    return res.status(500).send("Internal Error.");
  }

  res.render("adminIndex", {
    layout: "adminLayout",
    headTitle: "BackOffice - Books",
    books: finalBooks,
    categories: categories,
    isList: true,
    title: "Books",
    needFilter: true,
    createPath: "createBook",
    categoryHeader: category ? category : null,
    successMessage: successMessage.length > 0 ? successMessage : null,
    errorMessage: errorMessage.length > 0 ? errorMessage : "",
    deleteMessage: deleteMessage.length > 0 ? deleteMessage : "",
    searchTitle: searchTerm ? "Search results" : null,
    originalUrl: req.originalUrl,
    currentPageNo: page,
    totalPages: totalPages,
  });
}

async function viewBookDetails(req, res) {
  let updateSuccess = req.query.updateSuccess || "";
  let updateError = req.query.updateError || "";
  const book_id = req.params.id;
  let books = await Book.findById(book_id);
  const bookDetails = books[0];
  await addCategoriesToBookDetail(bookDetails);
  const markedCategories = await markCategories(bookDetails.categories);
  let [discount] = await Discount.findByBookId(book_id);
  bookDetails.discount = discount ? discount.discount_percentage : null;

  //modify date format
  const dateStr = bookDetails.publication_date + "";
  const date = new Date(dateStr);
  const formattedDate = `${date.getFullYear()}-${(date.getMonth() + 1)
    .toString()
    .padStart(2, "0")}-${date.getDate().toString().padStart(2, "0")}`;
  bookDetails.publication_date = formattedDate;
  // console.log(bookDetails);

  res.render("adminBookDetail", {
    layout: "adminLayout",
    headTitle: "BackOffice - Book Detail",
    bookDetail: bookDetails,
    isList: false,
    showImage: true,
    categories: markedCategories,
    updateSuccess: updateSuccess.length > 0 ? updateSuccess : null,
    updateError: updateError.length > 0 ? updateError : null,
  });
}

async function updateBookDetail(req, res) {
  const bookId = req.params.id;
  const updateFormData = req.body;
  let updateSuccess;
  let updateError;
  const data = {
    title: updateFormData.title,
    author: updateFormData.author,
    page_count: updateFormData.page_count,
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
    updateSuccess = `Successfully updated book ID: ${bookId}`;
  } catch (err) {
    updateError = `Error in updating book ID:${bookId}`;
    console.log("Error in updating book_category table.");
  }

  res
    .status(200)
    .redirect(
      `/BookDetail/${bookId}?updateSuccess=${
        updateSuccess ? updateSuccess : ""
      }&updateError=${updateError ? updateError : ""}`
    );
}

async function getCreateBookPage(req, res) {
  const categories = await markCategories([]);
  res.render("adminCreateBookForm", {
    layout: "adminLayout",
    headTitle: "BackOffice - Create Book Form",
    isList: false,
    categories: categories,
  });
}

async function createBook(req, res) {
  const createFormData = req.body;
  let bookId;
  let errorMessage = "";
  let successMessage = "";
  const data = {
    title: createFormData.title,
    author: createFormData.author,
    page_count: createFormData.page_count,
    stock: createFormData.stock,
    isbn: createFormData.isbn,
    dimension: createFormData.dimension,
    languages: createFormData.language,
    publisher: createFormData.publisher,
    publication_date: createFormData.publication_date,
    descriptions: createFormData.description,
    soft_new_price: createFormData.soft_new_price || 0,
    soft_used_price: createFormData.soft_used_price || 0,
    hard_new_price: createFormData.hard_new_price || 0,
    hard_used_price: createFormData.hard_used_price || 0,
  };

  if (req.file) {
    data.image_url = req.file.filename;
  }

  try {
    bookId = await Book.create(data);
    console.log("Created BookId:" + bookId);
  } catch (err) {
    console.log("Error in creating book.");
    errorMessage = "Error in creating book.";
    console.log(err);
  }
  /**Inserting into book_category table */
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
    successMessage = `Success fully created book id:${bookId}`;
  } catch (err) {
    console.log("Error in inserting data into  book_category table.");
    errorMessage = "Error in creating a new book.";
  }
  res.redirect(`/backOffice?success=${successMessage}&error=${errorMessage}`);
}

async function deleteBook(req, res) {
  const bookId = req.params.id;
  let deleteMessage = "";
  try {
    //delete image first
    const result_image = await Book.findById(bookId);
    const original_image_url = result_image[0].image_url;
    fs.unlink(`./public/img/${original_image_url}`, (err) => {
      if (err) console.log(err);
    });
    //delete book
    const result = await Book.delete(bookId);

    console.log(result);
    deleteMessage = `Successfully deleted bookId:${bookId}.`;
  } catch (err) {
    console.log(err);
  }

  res.redirect(`/backOffice?delete=${deleteMessage}`);
}

async function bulkDelete(req, res) {
  const bookIds = req.body.bookIds;
  let deleteMessage = "";
  let errorMessage = "";
  if (bookIds && bookIds.length > 0) {
    try {
      const result = await Book.bulkDelete(bookIds, "book_");
      console.log(result);
      deleteMessage = `Successfully deleted bookIds:${bookIds}.`;
    } catch (err) {
      console.log(err);
      errorMessage = "Error in deleting books.";
    }
  } else {
    errorMessage = "No books selected to delete.";
  }
  console.log("Bulk delete ids:", bookIds);
  return res.redirect(
    `/backOffice?delete=${deleteMessage}&error=${errorMessage}`
  );
}

module.exports = {
  listBooks,
  viewBookDetails,
  updateBookDetail,
  deleteBook,
  getCreateBookPage,
  createBook,
  bulkDelete,
};

//Helper functions
async function addCategoriesToBookDetail(bookDetail) {
  const categories = await BookCategory.findByBookId(bookDetail.book_id);
  bookDetail.categories = categories.map((e) => e.category_name);
  return bookDetail;
}

async function addCategoriesToAllBooks(books) {
  return Promise.all(books.map(addCategoriesToBookDetail));
}

async function markCategories(categories) {
  let allCategories = await Category.findAll();
  if (categories.length > 0) {
    allCategories = allCategories.map((category) => {
      categories.forEach((bc) => {
        if (bc == category.name) {
          category.marked = true;
        }
      });
      return category;
    });
  }
  return allCategories;
}

//markCategories(["Comedy", "Romance"]);
