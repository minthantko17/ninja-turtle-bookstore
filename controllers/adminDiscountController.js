const discountModel = require("../models/discountModel");
const Discount = new discountModel();
const bookModel = require("../models/bookModel");
const Book = new bookModel();

async function getCreateDiscountForm(req, res) {
  let books;
  try {
    books = await Book.findAll();
    res.render("adminCreateDiscountForm", {
      layout: "adminLayout",
      headTitle: "BackOffice - Create Discount Form",
      isList: false,
      books: books,
    });
  } catch (err) {
    console.log(err);
    return res.status(500).send("Internal Error");
  }
}

async function createDiscount(req, res) {
  const { book_id, discount_percentage, start_date, end_date } = req.body;
  try {
    const book = await Book.findById(book_id);
    if (book && book.length > 0) {
      await Discount.deleteByBookId(book_id);
    }
    await Discount.create({
      book_id,
      discount_percentage,
      start_date,
      end_date,
    });
    res.redirect("/backOffice");
  } catch (err) {
    console.log(err);
    return res.status(500).send("Internal Error");
  }
}

module.exports = {
  getCreateDiscountForm,
  createDiscount,
};
