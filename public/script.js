// ==============PRODUCT DETAILS-==============
const bookCoverItems= $(".productDetails-container .pdp-cover-item");
const bookConditionChoices= $(".productDetails-container .pdp-condition-item");
let price= $(".productDetails-container .pdp-price").text();
let priceOrigin= $(".productDetails-container .pdp-original-price").text();
let bookType="soft_new";
let selectedCover;
let selectedCondition;


// book cover selection
if(bookCoverItems.length>0){ //check conditon of existance while loading in other pages...grrrr
    bookCoverItems[1].classList.add("pdp-seletctedProductChoice");
    selectedCover = bookCoverItems[1].innerText;
    bookCoverItems.on("click", function() {
        bookCoverItems.removeClass("pdp-seletctedProductChoice");
        $(this).addClass("pdp-seletctedProductChoice");
        selectedCover = $(this).text();
        updatePrice();
    });
}


//book condition selection
if(bookConditionChoices.length>0){
    bookConditionChoices[0].classList.add("pdp-seletctedProductChoice");
    selectedCondition = bookConditionChoices[0].innerText;
    bookConditionChoices.on("click", function() {
        bookConditionChoices.removeClass("pdp-seletctedProductChoice");
        $(this).addClass("pdp-seletctedProductChoice");
        selectedCondition = $(this).text();
        updatePrice();
    });
}


function updatePrice(){
    bookType=`${selectedCover.toLowerCase()} ${selectedCondition.toLowerCase()}`;
    console.log(bookType);
    
    switch(bookType){
        case "hard cover new":
            price = bookDetail.hard_new_price;
            priceOrigin=originalPrice.hard_new_price;
            bookType = "hard_new";
            break;
        case "hard cover used":
            price = bookDetail.hard_used_price;
            priceOrigin=originalPrice.hard_used_price;
            bookType = "hard_used";
            // console.log(price);
            break;
        case "soft cover new":
            price = bookDetail.soft_new_price;
            priceOrigin=originalPrice.soft_new_price;
            bookType = "soft_new";
            break;
        case "soft cover used":
            price = bookDetail.soft_used_price;
            priceOrigin=originalPrice.soft_used_price;
            bookType = "soft_used";
            break;
        default:
            price = bookDetail.soft_new_price;
            priceOrigin=originalPrice.soft_new_price;
            bookType = "soft_new";
    }

    $(".productDetails-container .pdp-price").text(`$ ${price}`);
    $(".productDetails-container .pdp-original-price").text(`$ ${priceOrigin}`);
}

// Function for Add to cart button remains -- need to POST data to cartItems
// Function for Buy Now button remains.

// ============================================


// =================PARTIALS===================
// ----------Quantity Selector-------------
$(document).on('click', '.quantity-selector .quantity-selector-btn-minus', function(event){
    event.preventDefault();
    const bookId = $(this).data("bookid");
    const quantityWithId = $(`#quantity-${bookId}`);
    let quantity = parseInt(quantityWithId.text());
    if(quantity > 1){
        quantity--;
        quantityWithId.text(quantity);
    }
});

$(document).on('click', '.quantity-selector .quantity-selector-btn-plus', function(event){
    event.preventDefault();
    console.log("clicked");
    const bookId = $(this).data("bookid");
    console.log(bookId);
    const quantityWithId = $(`#quantity-${bookId}`);
    console.log(quantityWithId);
    let quantity = parseInt(quantityWithId.text());
    quantity++;
    quantityWithId.text(quantity);
});
// ============================================


// -------------Products Page----------------
function adjustBookName() {
    $(".book-name").each(function() {
        if ($(this).text().length > 32) {
            $(this).text($(this).text().substring(0, 32) + "...");
        }
    });

    $(".author").each(function() {
        if ($(this).text().length > 25) {
            $(this).text($(this).text().substring(0, 25) + "...");
        }
    });
}

function addToCart(bookId) {
    fetch("/carts/", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            bookId: bookId,
        }),
        }).then(response => {
        data = response;
        console.log(data.status);
        if (data.status === 200) {
            console.log("Added to cart successfully");
            alert("Added to cart successfully");
        } else {
            console.log("Failed to add to cart");
            alert("Please login to add books to the cart");
            window.location.href = `/login`;
        }
    });
}

function adjustBookImage(bookImage) {
    const imageWidth = $(bookImage).width();
    const imageHeight = $(bookImage).height();
    const containerWidth = $(bookImage).parent().width();
    if (imageWidth > containerWidth) {
        $(bookImage).css("width", "100%");
        $(bookImage).css("height", "auto");
        const marginY = (220 - $(bookImage).height()) / 2;
        $(bookImage).css("margin", marginY + "px 0");
    }
    if (imageHeight > 200) {
        $(bookImage).css("height", "200px");
        $(bookImage).css("width", "auto");
        $(bookImage).css("margin", "10px auto");
    }
}

function responsivePaginationSize() {
    const paginationWidth = $(".nav-pagination").width();
    const ulWidth = $("ul.pagination").width();
    const diff = paginationWidth - ulWidth;
    $("ul.pagination li").css("margin", `0.5rem ${diff / 50}px`);
}

$(document).ready(function() {
    // Side bar navigation
    $(".side-bar ul li").on("click", function (event) {
        window.location.href = `/products/${$(this).attr("id")}`;
    });
    $("#allProducts").on("click", function (event) {
        window.location.href = `/products/`;
    });

    adjustBookName();
    $(".book-image").each(function() {
        adjustBookImage(this);
    });

    // Add to cart button
    $(".add-to-cart-btn").on("click", function(event) {
        event.preventDefault();
        const bookId = $(this).attr("data-book-id");
        addToCart(bookId);
    });

    // Sort by dropdown
    $(".sort-button .dropdown-item").on("click", function() {
        const sortBy = $(this).attr("id");
        let url = window.location.href.split("?")[0];
        if (url[url.length - 1] === "/") {
            url = url.slice(0, -1);
        }
        window.location.href = `${url}?sort=${sortBy}`;
    });

    // Pagination
    responsivePaginationSize();
    $(".pagination").on("click", ".page-link", function(event) {
        event.preventDefault();
        const id = $(this).attr("id");
        let page;
        if (id === "prev") {
            page = parseInt($(".active").text()) - 1;
            if (page <= 0) {
                return;
            }
        } else if (id === "next") {
            page = parseInt($(".active").text()) + 1;
            if (page > parseInt($(".last-page").text())) {
                return;
            }
        } else {
            page = parseInt(id);
        }
        let url = window.location.href.split("?")[0];
        if (url[url.length - 1] === "/") {
            url = url.slice(0, -1);
        }
        let queries = window.location.href.split("?")[1];
        let newQuery = url + `?page=${page}`;
        if (queries) {
            queries = queries.split("&");
            queries.forEach((query) => {
                if (!query.includes("page")) {
                    newQuery += `&${query}`;
                }
            })
        }
        window.location.href = newQuery;
    });
});

$(window).resize(function() {
    $(".book-image").each(function() {
        adjustBookImage(this);
        responsivePaginationSize();
    });
});
// ====================================

// --------------- Contact Us Page ---------------
if ($(".address-box").length > 0)
    $(".address-box")[0].classList.add("active");
if ($(".map-container").length > 0)
    $(".map-container iframe").attr("src", "/map/0");

function alertPopup(type, message) {
    const alert = $(`<div class="alert alert-${type} fade show" role="alert">${message}</div>`);
    $(".contact-us-container .alert-container").prepend(alert);
    setTimeout(() => {
        alert.alert("close");
    }, 3000);
}

$(document).ready(function() {
    $(".address-box").on("click", function() {
        $(".address-box").removeClass("active");
        $(this).addClass("active");

        // change the map
        const id = $(".address-box").index(this);
        $(".map-container iframe").attr("src", `/map/${id}`);
        $('html, body').animate({
            scrollTop: $(".map-container").offset().top - $(".navbar").height() - 30
        }, 150);
    });

    $(".contact-form-container form").on("submit", function(event) {
        event.preventDefault();
        console.log("submitting");
        $(".contact-form-container #send-message-btn").attr("disabled", true);
        $(".contact-form-container #send-message-btn").text("Sending...");
        const formData = new FormData(this);
        const data = {};
        formData.forEach((value, key) => {
            data[key] = value;
        });
        fetch("/sendEmail", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(data),
        }).then(response => response.json())
        .then(response => {
            if (response.message == "success") {
                alertPopup("success", "Email sent successfully");
                $(".contact-form-container form input").val("");
                $(".contact-form-container form textarea").val("");
            } else {
                alertPopup("danger", "Failed to send email");
            }
        })
        .finally (() => {
            $(".contact-form-container #send-message-btn").attr("disabled", false);
            $(".contact-form-container #send-message-btn").text("Send Message");
        });
    });
});
// ===============================================