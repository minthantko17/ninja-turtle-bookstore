const CartItemModel = require('../models/cartItemModel');
const DiscountModel = require('../models/discountModel');

exports.getCartItems=async(req, res)=>{
    const userId= 1; //need to change this to retrieve from session
    const cartItem= new CartItemModel();
    const discount= new DiscountModel();

    const cartItems= await cartItem.findByUserId(userId);

    for(let item of cartItems){
        const discountData= await discount.findByBookId(item.book_id);
        if(discountData.length>0){
            item.discount=discountData[0].discount_percentage;
            // console.log("discount percentage: "+item.discount);
        }else{
            item.discount=0;
        }
    }
    
    res.render('cart', {
        title: 'Cart', 
        cartItems: cartItems 
    });
}

exports.deleteCartItem=async(req, res)=>{
    const userId=1;
    const {bookId, bookType}=req.params;
    try{
        const cartItem=new CartItemModel();
        await cartItem.deleteCartItem({
            user_id: userId,
            book_id: bookId,
            book_type: bookType
        });
        res.status(200).send("Item deleted successfully");
    }catch(err){
        console.error(err);
        res.status(500).send("Error removing item from cart");
    }

}