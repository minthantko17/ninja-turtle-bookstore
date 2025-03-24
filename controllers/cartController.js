const CartItemModel = require('../models/cartItemModel');
const DiscountModel = require('../models/discountModel');

exports.getCartItems=async(req, res)=>{
    const userId= req.session.userId; //need to change this to retrieve from session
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

exports.addToCart = async(req, res) => {
    const userId=req.session.userId; //need to change this to retrieve from session
    console.log("user id: "+userId);
    const bookId=req.body.bookId;
    const bookType=req.body.bookType;
    const quantity=req.body.quantity;
    console.log("bookId: "+bookId+" bookType: "+bookType+" quantity: "+quantity);
    try{
        const cartItem=new CartItemModel();
        await cartItem.create({
            user_id: userId,
            book_id: bookId, // i got a problem with this
            book_type: bookType,
            quantity: quantity
        })
        res.status(201).send("Item added to cart successfully");
    }catch(err){
        console.error(err);
        res.status(500).send(`Error adding item to cart`);
    }
};

exports.deleteCartItem=async(req, res)=>{
    const userId=req.session.userId;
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

//update cart items according to quantity change -- for all cart items from cartlist
exports.updateCart=async(req, res)=>{
    try{
        const userId=req.session.userId;
        const cartItem=new CartItemModel();
        const cartItems=req.body.updatedCartItems;
        for(let item of cartItems){
            item.user_id=userId;
            await cartItem.updateCartItem(item);
        }
        res.status(200).send("Cart updated successfully");      
    }catch(err){
        console.error(err);
        res.status(500).send("Error updating cart");
    }
}