const BaseModel = require("./baseModel");

class CategoryModel extends BaseModel {
  constructor() {
    super("categories");
  }
  async findById(id) {
    return super.findById(id, "category_");
  }

  async update(id, data) {
    return super.update(id, data, "category_");
  }

  async delete(id) {
    return super.delete(id, "category_");
  }
}

//const categoryModel = new CategoryModel();

// categoryModel.findAllByKey("name", "Comedy").then((result) => {
//   console.log(result);
// });

// categoryModel.create({
//   name: "Mythical Adventure",
//   description: "Lorem ipsum...",
// });

//categoryModel.update(10, { name: "Mythics", description: "Here we go.." });

//categoryModel.delete(10);
module.exports = CategoryModel;
