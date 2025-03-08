const { query } = require("express");
const CategoryModel = require("../models/categoryModel");
const Category = new CategoryModel();

async function listCategories(req, res) {
  let categories = [];
  const successMessage = req.query.success || "";
  const errorMessage = req.query.error || "";
  const deleteMessage = req.query.delete || "";
  try {
    categories = await Category.findAll();
    categories.sort((a, b) => a.name.localeCompare(b.name));
  } catch (err) {
    console.log(err);
    return res.status(500).send("Internal Error");
  }

  res.render("adminCategory", {
    layout: "adminLayout",
    headTitle: "BackOffice - Category",
    categories: categories,
    isList: true,
    title: "Categories",
    needFilter: false,
    createPath: "createCategory",
    successMessage: successMessage.length > 0 ? successMessage : null,
    errorMessage: errorMessage.length > 0 ? errorMessage : null,
    deleteMessage: deleteMessage.length > 0 ? deleteMessage : null,
    queryObj: req.query,
  });
}

async function viewCateforyDetails(req, res) {
  const category_id = req.params.id;
  let category;
  try {
    [category] = await Category.findById(category_id);
  } catch (err) {
    console.log(err);
  }
  res.render("adminCategoryDetail", {
    layout: "adminLayout",
    headTitle: "BackOffice - Category Detail",
    isList: false,
    category: category,
    queryObj: req.query,
  });
}

async function getCreateCategoryPage(req, res) {
  res.render("adminCreateCategoryForm", {
    layout: "adminLayout",
    headTitle: "BackOffice - Create Category Form",
    isList: false,
  });
}

async function createCategory(req, res) {
  let { category_name, description } = req.body;
  let errorMessage = "";
  let successMessage = "";
  if (category_name && description) {
    try {
      const resultId = await Category.create({
        name: category_name,
        description,
      });
      successMessage = `Successfully added category ID:${resultId}`;
    } catch (err) {
      console.log(err);
      errorMessage = `Category name already exists.`;
    }
  } else {
    errorMessage = `Fields cannot be empty.`;
  }
  res.redirect(
    `/adminCategory?success=${successMessage}&error=${errorMessage}`
  );
}

async function updateCategory(req, res) {
  const category_id = req.params.id;
  let successMessage = "";
  let errorMessage = "";
  const { category_name, description } = req.body;
  try {
    const result = await Category.update(category_id, {
      name: category_name,
      description,
    });
    successMessage = `Successfully updated category id:${category_id}`;
  } catch (err) {
    console.log(err);
    errorMessage = `Error in updating category.`;
  }

  res.redirect(
    `/categoryDetail/${category_id}?success=${successMessage}&error=${errorMessage}`
  );
}

async function deleteCategory(req, res) {
  const categoryId = req.params.id;
  let deleteMessage = "";
  let deleteError = "";
  try {
    const result = await Category.delete(categoryId);
    deleteMessage = `Successfully deleted category ID:${categoryId}`;
  } catch (err) {
    console.log(err);
    deleteError = "Error in deleting category.";
  }
  res.redirect(
    `/adminCategory?delete=${deleteMessage}&deleteError=${deleteError}`
  );
}
async function bulkDelete(req, res) {
  const catIds = req.body.categoryIds;
  let deleteMessage = "";
  let errorMessage = "";
  if (catIds && catIds.length > 0) {
    try {
      const result = await Category.bulkDelete(catIds, "category_");
      console.log(result);
      deleteMessage = `Successfully deleted bookIds:${catIds}.`;
    } catch (err) {
      console.log(err);
      errorMessage = "Error in deleting books.";
    }
  } else {
    errorMessage = "No books selected to delete.";
  }
  console.log("Bulk delete ids:", catIds);
  return res.redirect(
    `/adminCategory?delete=${deleteMessage}&error=${errorMessage}`
  );
}
module.exports = {
  listCategories,
  viewCateforyDetails,
  getCreateCategoryPage,
  createCategory,
  updateCategory,
  deleteCategory,
  bulkDelete,
};
