const DiscountModel = require("../models/discountModel");
const BookModel = require("../models/bookModel");
const bookModel = new BookModel();
const discountModel = new DiscountModel();

const getTitle = (category) => {
    switch (category) {
        case "family&children": return "Family & Children";
        case "education": return "Education";
        case "romance": return "Romance";
        case "mystery": return "Mystery";
        case "horror": return "Horror";
        case "history": return "History";
        case "health": return "Health";
        case "comedy": return "Comedy";
        case "": return "All Products";
    }
};

const selectSideMenu = (category) => {
    const selected = {};
    const keys = ["allProducts", "categories", "family&children", "education", "romance", "mystery", "horror", "history", "health", "comedy"];
    keys.forEach((key) => {
        selected[key] = key === category ? "selected" : "";
    });
    if (category === "") {
        selected.allProducts = "selected";
        selected.categories = "";
    } else {
        selected.categories = "selected";
    }
    return selected;
};

const getBooks = async (category) => {
    const categories = {
        "family&children": "FamilyAndChildren",
        "education": "Education",
        "romance": "Romance",
        "mystery": "Mystery",
        "horror": "Horror",
        "history": "History",
        "health": "Health",
        "comedy": "Comedy",
    };
    let books;
    if (category === "") {
        books = await bookModel.findAll();
    } else {
        books = await bookModel.findByCategory(categories[category]);
    }
    return books;
};

function calculateDiscount(price, discount) {
    return (price - (price * discount / 100)).toFixed(2);
}

async function addDiscount(books) {
    for (const book of books) {
        const discount = await discountModel.findByBookId(book.book_id);
        if (discount.length > 0) {
            const discountRate = discount[0].discount_percentage;
            book.discounted_price = calculateDiscount(book.soft_new_price, discountRate);
            book.discount_display = "inline";
        } else {
            book.discounted_price = book.soft_new_price;
            book.discount_display = "none";
        }
    }
}

function sortBooks(sortby, books) {
    books.sort((a, b) => {
        switch (sortby) {
            case "name-asc": return a.title.localeCompare(b.title);
            case "name-desc": return b.title.localeCompare(a.title);
            case "price-asc": return a.discounted_price - b.discounted_price;
            case "price-desc": return b.discounted_price - a.discounted_price;
            case "newest": return new Date(b.publication_date) - new Date(a.publication_date);
            case "oldest": return new Date(a.publication_date) - new Date(b.publication_date);
            default: return a.title.localeCompare(b.title);
        }
    });
}

const getSortByTitle = (sortby) => {
    switch (sortby) {
        case "name-asc": return "Name (A-Z)";
        case "name-desc": return "Name (Z-A)";
        case "price-asc": return "Price (Lowest)";
        case "price-desc": return "Price (Highest)";
        case "newest": return "Newest";
        case "oldest": return "Oldest";
        default: return "Name (A-Z)";
    }
}

const getNeightborPages = (currentPage, lastPage) => {
    let neighborPages = [];
    let start = parseInt(currentPage) - 2;
    let end = parseInt(currentPage) + 2;
    for (let i = start; i <= end; i++) {
        if (i >= 1 && i <= lastPage) {
            neighborPages.push(i);
        } else if (i < 1) {
            end++;
        } else if (i > lastPage) {
            neighborPages.push(start + (lastPage - i));
        }
    }
    neighborPages.sort((a, b) => a - b);
    neighborPages = neighborPages.filter((page) => page >= 1 && page <= lastPage);
    return neighborPages;
}

const getProducts = async (req, res) => {
    let { category } = req.params;
    const sortby = req.query.sort;
    let page = req.query.page;
    const search = req.query.search;
    if (!category)
        category = "";
    if (!page)
        page = 1;
    const title = getTitle(category);
    const selected = selectSideMenu(category);
    let books;
    if (search) {
        const searchTerm = search.toLowerCase();
        books = await bookModel.search({ searchTerm });
    } else {
        books = await getBooks(category);
    }
    const booksPerPage = 12;
    const lastPage = Math.ceil(books.length / booksPerPage);
    const neighborPages = getNeightborPages(page, lastPage);
    await addDiscount(books);
    sortBooks(sortby, books);
    const selectedBooks = books.slice((page - 1) * booksPerPage, page * booksPerPage);
    res.render("products", {
        title: search ? `Search Results for "${search}"` : title,
        selected: selected,
        books: selectedBooks,
        sortbyTitle: getSortByTitle(sortby),
        page: page,
        lastPage: lastPage,
        neighborPages: neighborPages,
    });
};

const searchProducts = async (req, res) => {
    const search = req.body.search;
    res.redirect(`/products?search=${search}`);
};

module.exports = {
    getProducts,
    searchProducts,
};