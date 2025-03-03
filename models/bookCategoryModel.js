const BaseModel = require("./baseModel");

class BookCategoryModel extends BaseModel {
  constructor() {
    super("book_categories");
    delete this.update;
    delete this.delete;
  }
  async findByBookId(bookId) {
    const query = `SELECT b.book_id , c.name as category_name FROM books b JOIN book_categories as bc ON bc.book_id=b.book_id JOIN categories as c ON c.category_id = bc.category_id WHERE b.book_id=?;`;
    const result = await this.executeQuery(query, [bookId]);
    return result;
  }
  // skipcq: JS-0116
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
