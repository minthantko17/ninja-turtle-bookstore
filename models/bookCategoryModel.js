const BaseModel = require("./baseModel");

class BookCategoryModel extends BaseModel {
  constructor() {
    super("book_categories");
    delete this.update;
    delete this.delete;
  }

  async update(id) {
    throw new Error("Operation not allowed");
  }
  async delete(data) {
    const keys = Object.keys(data);
    const values = Object.values(data);
    let placeholder = "";
    keys.forEach((key) => {
      placeholder += key + "=? AND ";
    });
    //trim last comma
    placeholder = placeholder.slice(0, placeholder.length - 4);
    const query = `DELETE FROM book_categories WHERE ${placeholder};`;
    const result = await this.executeQuery(query, values);
    return result.affectedRows;
  }
}

module.exports = BookCategoryModel;
