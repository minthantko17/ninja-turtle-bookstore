const CartItemModel = require('../models/cartItemModel');
const DiscountModel = require('../models/discountModel');

exports.getCartItems=async(req, res)=>{
    const userId= req.session.userId; //need to change this to retrieve from session
    const checkoutItem= new CartItemModel();
    const discount= new DiscountModel();

    const checkoutItems= await cartItem.findByUserId(userId);

    for(let item of checkoutItems){
        const discountData= await discount.findByBookId(item.book_id);
        if(discountData.length>0){
            item.discount=discountData[0].discount_percentage;
            // console.log("discount percentage: "+item.discount);
        }else{
            item.discount=0;
            item.finalPrice
        }
    }
    
    res.render('cart', {
        title: 'Cart', 
        cartItems: cartItems 
    });
}