const BaseModel = require("./baseModel");

class BookModel extends BaseModel {
  constructor() {
    super("books");
  }
  async findById(id) {
    return super.findById(id, "book_");
  }
  async update(id, data) {
    return super.update(id, data, "book_");
  }

  async delete(id) {
    return super.delete(id, "book_");
  }

  async search(data) {
    const searchTerm = data.searchTerm;
    const query = `SELECT * FROM books WHERE title LIKE ? OR author LIKE ?;`;
    const values = [`%${searchTerm}%`, `%${searchTerm}%`];
    const result = await this.executeQuery(query, values);
    return result;
  }

  async findByCategory(category) {
    const query = `SELECT * 
    FROM books as b 
    JOIN book_categories as bc ON b.book_id = bc.book_id
    JOIN categories as c ON bc.category_id = c.category_id
    WHERE c.name = ?;`;
    const result = await this.executeQuery(query, [category]);
    return result;
  }

  async findByAllCategory() {
    const query = `SELECT * 
    FROM books as b 
    JOIN book_categories as bc ON b.book_id = bc.book_id
    JOIN categories as c ON bc.category_id = c.category_id;`;
    const result = await this.executeQuery(query);
    return result;
  }
}

module.exports = BookModel;

// bookModel.findAllByKey("book_id", 1).then((result) => {
//   console.log(result);
// });

// bookModel.create({
//   title: "Test Book",
//   author: "Test Author",
//   stock: 10,
//   descriptions: "Lorem...",
//   image_url: "test.png",
//   page_count: 232,
//   isbn: 232412241423232,
//   languages: "En",
// });

//bookModel.update(128, { title: "Test Book Updated", dimension: "23131" });
// bookModel.delete(128);
