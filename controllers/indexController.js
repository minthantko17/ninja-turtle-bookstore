const BookModel= require("../models/bookModel");

exports.getHomePageDetails= async (req, res) => {
    const bookModel= new BookModel();

    //change book of the week here
    const bookOfTheWeekId=2;
    const bookOfTheWeek= await bookModel.findById(bookOfTheWeekId); //calculation for discount will not be included since we will not display price there
    
    res.render("index",{
        title: "Home",
        bookOfTheWeek: bookOfTheWeek[0]
    })

};