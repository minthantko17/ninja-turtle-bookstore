const BookModel= require("../models/bookModel");

exports.getHomePageDetails= async (req, res) => {
    const bookModel= new BookModel();

    //change book of the week here
    const bookOfTheWeekId=3;
    const bookOfTheWeek= await bookModel.findById(bookOfTheWeekId); //calculation for discount will not be included since we will not display price there
    
    const books= await bookModel.findAll();

    const recommendedBooks=[];
    const recommendedBooksId=[18,2,3,4,5];
    for(let i=0;i<recommendedBooksId.length;i++){
        const book= await bookModel.findById(recommendedBooksId[i]);
        recommendedBooks.push(book[0]);
    }

    const newReleases=[];
    const newReleasesId=[11,21,31,41,51];
    for(let i=0;i<newReleasesId.length;i++){
        const book= await bookModel.findById(newReleasesId[i]);
        newReleases.push(book[0]);
    }

    const bestSellers=[];
    const bestSellersId=[81,22,32,41,61];
    for(let i=0;i<bestSellersId.length;i++){
        const book= await bookModel.findById(bestSellersId[i]);
        bestSellers.push(book[0]);
    }

    res.render("index",{
        title: "Home",
        bookOfTheWeek: bookOfTheWeek[0],
        recommendedBooks: recommendedBooks,
        newReleases: newReleases,
        bestSellers: bestSellers
    })

};