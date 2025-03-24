const BaseModel = require("./baseModel");

class CartItemModel extends BaseModel {
  constructor() {
    super("cartitems");
  }

  //make sure controller properly validate data before passing into the method
  async create(data) {
    const query =
      "Insert into cartItems(user_id,book_id,quantity,book_type) values(?,?,?,?)ON DUPLICATE KEY UPDATE quantity = quantity + ?;";
    const result = await this.executeQuery(query, [
      data.user_id,
      data.book_id,
      data.quantity || 1,
      data.book_type || "soft_new",
      data.quantity || 1,
    ]);
    return result;
  }

  //this won't return discount for books , need to fetch discounts separately and process in controller.
  async findByUserId(id) {
    const cartItems = await this.executeQuery(
      `select c.id as cartId ,u.id as userId, u.name ,b.book_id, b.title, b.soft_new_price ,b.soft_used_price, b.hard_new_price, b.hard_used_price ,b.image_url, c.quantity, c.book_type, c.is_selected 
  from users u 
  join cartItems as c on c.user_id = u.id
  join books as b on c.book_id =b.book_id
  where u.id = ?;`,
      [id]
    );
    return cartItems;
  }

  async deleteCartItem(data){
    const query='DELETE FROM cartItems WHERE user_id=? AND book_id=? AND book_type=?;';
    const result = await this.executeQuery(query, [data.user_id,data.book_id,data.book_type]);
    return result;
  }

  async deleteCheckoutItem(data){
    const query='DELETE FROM cartItems WHERE is_selected=1 AND user_id=?;';
    const result = await this.executeQuery(query, [data.user_id]);
    return result;
  }

  async unselectAll(data){
    const query = 'UPDATE cartItems SET is_selected=0 where user_id=?';
    const result = await this.executeQuery(query, [data.user_id]);
    return result;
  };

  async selectTargetBook(data){
    const query = 'UPDATE cartItems SET is_selected=1 where user_id=? AND book_id=? AND book_type=?';
    const result = await this.executeQuery(query, [data.user_id, data.book_id, data.book_type]);
    return result;
  }

  async updateCartItem(data){
    const query='UPDATE cartItems SET quantity=?, is_selected=? WHERE user_id=? AND book_id=? AND book_type=?;';
    const result = await this.executeQuery(query, [
      data.quantity,
      data.isSelected,
      data.user_id,
      data.book_id,
      data.book_type
    ]);
    return result;
  }

}

module.exports = CartItemModel;
