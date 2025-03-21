const discountModel = require("../models/discountModel");
const Discount = new discountModel();
const bookModel = require("../models/bookModel");
const Book = new bookModel();

async function listDiscounts(req, res) {
  let discounts = await discountsWithBookName();
  const successMessage = req.query.success || "";
  const errorMessage = req.query.error || "";
  const deleteMessage = req.query.delete || "";

  res.render("adminDiscounts", {
    layout: "adminLayout",
    headTitle: "BackOffice - Discount",
    discounts: discounts,
    isList: true,
    title: "Discounts",
    needFilter: false,
    createPath: "adminCreateDiscount",
    successMessage: successMessage.length > 0 ? successMessage : null,
    errorMessage: errorMessage.length > 0 ? errorMessage : null,
    deleteMessage: deleteMessage.length > 0 ? deleteMessage : null,
    queryObj: req.query,
  });
}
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
  let { book_id, discount_percentage, start_date, end_date } = req.body;
  let errorMessage = "";
  let successMessage = "";
  try {
    const book = await Book.findById(book_id);
    if (book && book.length > 0) {
      await Discount.deleteByBookId(book_id);
    }
    start_date = changeInsertDateFormat(start_date);
    end_date = changeInsertDateFormat(end_date);
    const resultId = await Discount.create({
      book_id,
      discount_percentage,
      start_date,
      end_date,
    });
    successMessage = `Successfully added discount ID:${resultId}`;
  } catch (err) {
    console.log(err);
    errorMessage = "Fields cannot be empty.";
  }
  res.redirect(
    `/adminDiscounts?success=${successMessage}&error=${errorMessage}`
  );
}

async function discountDetails(req, res) {
  const discount_id = req.params.id;
  let discount;
  let bookTitle;
  try {
    [discount] = await Discount.findById(discount_id);
    const [book] = await Book.findById(discount.book_id);
    bookTitle = book.title;
    discount.start_date = changeDateFormat(discount.start_date);
    discount.end_date = changeDateFormat(discount.end_date);
    discount.bookTitle = bookTitle;
  } catch (err) {
    console.log(err);
  }

  res.render("adminDiscountDetail", {
    layout: "adminLayout",
    headTitle: "BackOffice - Discount Detail",
    isList: false,
    discount: discount,
    queryObj: req.query,
  });
}

async function updateDiscount(req, res) {
  const discount_id = req.params.id;
  let successMessage = "";
  let errorMessage = "";
  const { discount_percentage, start_date, end_date } = req.body;
  console.log("Update start_date:" + start_date);
  try {
    const result = await Discount.update(discount_id, {
      discount_percentage,
      start_date,
      end_date,
    });
    successMessage = `Successfully updated discount id:${discount_id}`;
  } catch (err) {
    console.log(err);
    errorMessage = `Error in updating discount.`;
  }

  res.redirect(
    `/adminDiscountDetail/${discount_id}?success=${successMessage}&error=${errorMessage}`
  );
}

async function deleteDiscount(req, res) {
  const discountId = req.params.id;
  let deleteMessage = "";
  let deleteError = "";
  try {
    const result = await Discount.delete(discountId);
    deleteMessage = `Successfully deleted discount ID:${discountId}`;
  } catch (err) {
    console.log(err);
    deleteError = "Error in deleting discount.";
  }
  res.redirect(
    `/adminDiscounts?delete=${deleteMessage}&deleteError=${deleteError}`
  );
}

async function bulkDelete(req, res) {
  const discountIds = req.body.discountIds;
  let deleteMessage = "";
  let errorMessage = "";
  if (discountIds && discountIds.length > 0) {
    try {
      const result = await Discount.bulkDelete(discountIds, "discount_");
      console.log(result);
      deleteMessage = `Successfully deleted discountIds:${discountIds}.`;
    } catch (err) {
      console.log(err);
      errorMessage = "Error in deleting discounts.";
    }
  } else {
    errorMessage = "No discounts selected to delete.";
  }
  console.log("Bulk delete ids:", discountIds);
  return res.redirect(
    `/adminDiscounts?delete=${deleteMessage}&error=${errorMessage}`
  );
}
async function discountsWithBookName() {
  try {
    const discounts = await Discount.findAll();
    const discountWithBookname = await Promise.all(
      discounts.map(async (discount) => {
        const [book] = await Book.findById(discount.book_id);
        const title = book.title;
        discount.bookTitle = title;
        return discount;
      })
    );
    return discountWithBookname;
  } catch (err) {
    console.log(err);
  }
}

function changeDateFormat(dateString) {
  const dateStr = dateString + "";
  const date = new Date(dateStr);
  const formattedDate = `${date.getFullYear()}-${(date.getMonth() + 1)
    .toString()
    .padStart(2, "0")}-${date.getDate().toString().padStart(2, "0")}`;

  console.log("Unprocess date:" + dateStr);
  console.log("Processed Date:" + formattedDate);
  return formattedDate;
}

function changeInsertDateFormat(dateString) {
  console.log("Normal date string:" + dateString);
  const date = new Date(dateString); // Convert string to Date
  const utcDate = date.toISOString().split("T")[0];
  console.log("Processed datestring:" + utcDate);
  return utcDate;
}

module.exports = {
  getCreateDiscountForm,
  createDiscount,
  listDiscounts,
  discountDetails,
  updateDiscount,
  deleteDiscount,
  bulkDelete,
};
