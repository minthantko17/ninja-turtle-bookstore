const CartItemModel = require('../models/cartItemModel');

exports.getCartItems=async(req, res)=>{
    const userId= 1; //need to change this to retrieve from session
    const cartItem= new CartItemModel();
    const cartItems= await cartItem.findByUserId(userId);
    
    res.render('cart', {
        title: 'Cart', 
        cartItems: cartItems 
    });
}