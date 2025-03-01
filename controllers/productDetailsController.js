const BookModel= require("../models/bookModel");
const BookCategoryModel= require("../models/bookCategoryModel");
const BookDiscountModel= require("../models/discountModel");

exports.getBookDetails = async (req, res) => {
    const book= new BookModel();
    const category= new BookCategoryModel();
    const discount= new BookDiscountModel();

    const bookDetail=await book.findById(req.params.id);
    const bookCategory= await category.findByBookId(req.params.id);
    const bookDiscount= await discount.findByBookId(req.params.id);

    const originalPrice={
        soft_new_price: bookDetail[0].soft_new_price,
        soft_used_price: bookDetail[0].soft_used_price,
        hard_new_price: bookDetail[0].hard_new_price,
        hard_used_price: bookDetail[0].hard_used_price
    }

    bookDetail[0].publication_date= bookDetail[0].publication_date.toString().slice(4,15);    
    if(bookDiscount.length>0){
        const discountPercentage= bookDiscount[0].discount_percentage;
        bookDetail[0].soft_new_price=applyDiscount(bookDetail[0].soft_new_price, discountPercentage);
        bookDetail[0].soft_used_price=applyDiscount(bookDetail[0].soft_used_price, discountPercentage);
        bookDetail[0].hard_new_price=applyDiscount(bookDetail[0].hard_new_price, discountPercentage);
        bookDetail[0].hard_used_price=applyDiscount(bookDetail[0].hard_used_price, discountPercentage);
    }

    res.render("productDetails", {
        title: "Product Details", 
        bookDetail:bookDetail[0],
        bookCategory:bookCategory,
        bookDiscount:bookDiscount,
        originalPrice:originalPrice
    });    
};

function applyDiscount(originalPrice, discountPercentage){
    const result= parseFloat(originalPrice - (originalPrice*discountPercentage/100)).toFixed(2);
    return result;
}