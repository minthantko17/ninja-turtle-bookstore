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

// Function for Buy Now button remains.

$(document).on('click',".productDetails-container .pdp-add-to-cart", async function(event){
    const bookId= bookDetail.book_id;
    quantity=parseInt( $(".productDetails-container .quantity-selector-btn-number").text());
    // console.log(bookId, bookType, quantity);
    addToCart(bookId, bookType, quantity);
});

// ============================================

// ---------------CART PAGE-------------------
function updateSingularBooktypeSubtotal(bookId, bookType, unitPrice, quantity, discount) {
    let subtotal = unitPrice * quantity;
    if(discount>0){
        console.log("subtotal: "+subtotal);
        $(`#book-original-price-${bookId}-${bookType}`).text(`$ ${subtotal.toFixed(2)}`);
        const unitDiscountAmount=(unitPrice*(discount/100));
        const discountAmount= unitDiscountAmount*quantity;
        subtotal=subtotal-discountAmount;
    }
    $(`#book-subtotal-${bookId}-${bookType}`).text(`$ ${subtotal.toFixed(2)}`);
}

//if loading is slow, remove document.ready
$(document).ready(function(){
    if($("#cart-page")){
        $(".cart-list-item").each(function(i){
            const bookId= cartItems[i].book_id;
            const bookType= cartItems[i].book_type;
            const unitPrice= cartItems[i][`${bookType}_price`];
            const quantity= cartItems[i].quantity;
            const discount= cartItems[i].discount;
            updateSingularBooktypeSubtotal(bookId, bookType, unitPrice, quantity, discount);
        })
    }
});

$(document).on('click', '.cart-book-delete-btn-container', function(event){
    event.preventDefault();
    const bookId = $(this).data("bookid");
    const bookType = $(this).data("booktype");
    fetch(`/cart/${bookId}/${bookType}`, {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json",
        }
    }).then(response => {
        if(response.status === 200){
            $(`#cart-item-${bookId}-${bookType}`).remove();
            console.log("Successfully deleted from cart.");
        }else{
            console.log("Failed to delete from cart.");
        }
    });
})



// ============================================

// =================PARTIALS===================
// ----------Quantity Selector-------------
let quantity=1;

$(document).on('click', '.quantity-selector .quantity-selector-btn-minus', function(event){
    event.preventDefault();
    const bookId = $(this).data("bookid");
    const bookType=$(this).data("booktype");
    const index= $(this).data("index");
    const unitPrice= checkBookPrice(bookType, index);
    const quantityWithIdType = $(`#quantity-${bookId}-${bookType}`);
    quantity = parseInt(quantityWithIdType.text());
    if(isNaN(quantity) || quantity == undefined  || quantity == null){
        quantity = 1;
    }
    if(quantity > 1){
        quantity--;
        quantityWithIdType.text(quantity);
        const discount=  cartItems? cartItems[index].discount : 0;
        updateSingularBooktypeSubtotal(bookId, bookType, unitPrice, quantity, discount);
    }
});

$(document).on('click', '.quantity-selector .quantity-selector-btn-plus', function(event){
    event.preventDefault();
    const bookId = $(this).data("bookid");
    const bookType=$(this).data("booktype");
    const index= $(this).data("index");
    const unitPrice= checkBookPrice(bookType, index);
    const quantityWithIdType = $(`#quantity-${bookId}-${bookType}`);
    quantity = parseInt(quantityWithIdType.text());
    if(isNaN(quantity) || quantity == undefined  || quantity == null){
        quantity = 1;
    }
    quantity++;
    quantityWithIdType.text(quantity);
    const discount=  cartItems? cartItems[index].discount : 0;
    console.log("discount: "+discount);
    updateSingularBooktypeSubtotal(bookId, bookType, unitPrice, quantity, discount);
});

function checkBookPrice(bookType, index){
    if(index!=="" && index!==undefined && index!==null){
        console.log("here")
        console.log(index)
        switch(bookType){
            case "hard_new":
                return cartItems[index].hard_new_price;
            case "hard_used":
                return cartItems[index].hard_used_price;
            case "soft_new":
                return cartItems[index].soft_new_price;
            case "soft_used":
                return cartItems[index].soft_used_price;
            default:
                return cartItems[index].soft_new_price;
        }
    }else{
        switch(bookType){
            case "hard_new":
                return bookDetail.hard_new_price;
            case "hard_used":
                return bookDetail.hard_used_price;
            case "soft_new":
                return bookDetail.soft_new_price;
            case "soft_used":
                return bookDetail.soft_used_price;
            default:
                return bookDetail.soft_new_price;
        }
    }

}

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

function addToCart(bookId, bookType, quantity) {
    // console.log(`Adding to cart: bookId=${bookId}, bookType=${bookType}, quantity=${quantity}`);
    fetch("/cart", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ 
            bookId: bookId, 
            bookType: bookType,
            quantity: quantity,
        }),
    }).then(console.log(JSON.stringify({ 
        bookId: bookId, 
        bookType: bookType,
        quantity: quantity,
    })))
    .then(response => {
        // console.log(bookId, bookType, quantity);
        console.log(response.status);
        if (response.status === 200) {
            console.log("Successfully added to cart.");
            alert("Item added to cart successfully.");
        } else {
            console.log("Please login to add to cart.");
            alert("Please login to add to cart.");
        }
    }).catch(err => {
        console.error(err);
        alert("Unexpected error occurred. Please try again.😭");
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
        addToCart(bookId, "soft_new", 1);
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
});

$(window).resize(function() {
    $(".book-image").each(function() {
        adjustBookImage(this);
    });
});


// ====================================