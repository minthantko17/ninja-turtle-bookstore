const BaseModel = require("./baseModel");
class DiscountModel extends BaseModel {
  constructor() {
    super("discounts");
  }
  async findById(id) {
    return super.findById(id, "discount_");
  }

  async findByBookId(bookId) {
    return super.findById(bookId, "book_");
  }

  async update(id, data) {
    return super.update(id, data, "discount_");
  }

  async delete(id) {
    return super.delete(id, "discount_");
  }
  async deleteByBookId(bookId) {
    return this.executeQuery(
      `DELETE FROM ${this.tableName} WHERE book_id = ?`,
      [bookId]
    );
  }
}

module.exports = DiscountModel;

// discountModel.update(9, { discount_percentage: 8 });
