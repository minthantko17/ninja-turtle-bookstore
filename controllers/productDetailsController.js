const BookModel= require("../models/bookModel");
const BookCategoryModel= require("../models/bookCategoryModel");

exports.getBookDetails = async (req, res) => {
    const book= new BookModel();
    const category= new BookCategoryModel();

    const bookDetail=await book.findById(req.params.id);
    const bookCategory= await category.findByBookId(req.params.id);

    bookDetail[0].publication_date= bookDetail[0].publication_date.toString().slice(4,15);
    res.render("productDetails", {
        title: "Product Details", 
        bookDetail:bookDetail[0],
        bookCategory:bookCategory
    });    
};