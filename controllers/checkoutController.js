const CartItemModel = require('../models/cartItemModel');
const DiscountModel = require('../models/discountModel');
const UserModel = require("../models/userModel");
const userModel = new UserModel();
function checkBookPrice(book, bookType){
        switch(bookType){
            case "hard_new":
                return book.hard_new_price;
            case "hard_used":
                return book.hard_used_price;
            case "soft_new":
                return book.soft_new_price;
            case "soft_used":
                return book.soft_used_price;
            default:
                return book.soft_new_price;
    }
}

exports.getCheckoutItems=async(req, res)=>{
    const userId= req.session.userId; //need to change this to retrieve from session
    //const userId= 2; //need to change this to retrieve from session
    const checkoutItem= new CartItemModel();
    const discount= new DiscountModel();

    const temp_checkoutItems= await checkoutItem.findByUserId(userId);
    const checkoutItems= temp_checkoutItems.filter(item=>item.is_selected==1);

    for(let item of checkoutItems){
        const discountData= await discount.findByBookId(item.book_id);
        item.unitPrice = checkBookPrice(item, item.book_type);
        if(discountData.length>0){
            item.discount=discountData[0].discount_percentage;
            item.finalPrice = item.unitPrice * item.quantity * (1 - item.discount/100);
            // console.log("discount percentage: "+item.discount);
        }else{
            item.discount=0;
            item.finalPrice = item.unitPrice * item.quantity;
        }
        
    }

    const uid = req.session.userId;
    let userData = await userModel.findById(uid);
    if (!userData) {
        res.status(404).send("User not found");
        return;
    }
    userData = userData[0];
    res.render('checkout', {
        title: 'Checkout', 
        checkoutItems: checkoutItems,
        uid: uid,
        userData: userData,
    });
}

exports.getDirectCheckoutBook=async (req, res) => {
	const userId=req.session.userId;
	const buyNowBookId=req.params.id;
	const buyNowBookType=req.params.booktype;
	
	const checkoutItem=new CartItemModel();
	const discount=new DiscountModel();

	await checkoutItem.unselectAll({user_id: userId});
    await checkoutItem.selectTargetBook({user_id: userId, book_id: buyNowBookId, book_type: buyNowBookType});

	const tempCheckoutItems= await checkoutItem.findByUserId(userId);
    console.log("bookId: "+buyNowBookId+" bookType: "+buyNowBookType);

	//filter is_selected=1 item
	const checkoutItems= tempCheckoutItems.filter(item => item.is_selected==1);
    console.log("checkoutItems: "+checkoutItems);
	const filteredBook=checkoutItems[0];
    console.log("filteredBook: "+filteredBook);
    filteredBook.unitPrice= checkBookPrice(filteredBook, filteredBook.book_type);


    const discountData= await discount.findByBookId(buyNowBookId);
	if(discountData.length>0){
		filteredBook.discount=discountData[0].discount_percentage;
        filteredBook.finalPrice= filteredBook.unitPrice * filteredBook.quantity * (1 - filteredBook.discount/100);
	}else{
		filteredBook.discount=0;
		filteredBook.finalPrice= filteredBook.unitPrice * filteredBook.quantity;
	}
    console.log("filteredBook: "+filteredBook.title);

    const uid = req.session.userId;
    let userData = await userModel.findById(uid);
    if (!userData) {
        res.status(404).send("User not found");
        return;
    }
    userData = userData[0];

	
	res.render('checkout',{
		title: 'Checkout',
		checkoutItems: [filteredBook],
        uid: uid,
        userData: userData,
	})
};

exports.deleteCheckoutItem=async(req, res)=>{
    const userId=req.session.userId;
    try{
        const checkoutItem=new CartItemModel();
        await checkoutItem.deleteCheckoutItem({
            user_id: userId
        });
        res.status(200).send("Item deleted successfully");
    }catch(err){
        console.error(err);
        res.status(500).send("Error removing item from cart");
    }

}