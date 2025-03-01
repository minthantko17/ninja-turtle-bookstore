// ==============PRODUCT DETAILS-==============
const bookCoverItems= $(".productDetails-container .pdp-cover-item");
const bookConditionChoices= $(".productDetails-container .pdp-condition-item");
let price= $(".productDetails-container .pdp-price").text();
let bookType="soft_new";


// book cover selection
bookCoverItems[1].classList.add("pdp-seletctedProductChoice");
let selectedCover = bookCoverItems[1].innerText;
bookCoverItems.on("click", function() {
    bookCoverItems.removeClass("pdp-seletctedProductChoice");
    $(this).addClass("pdp-seletctedProductChoice");
    selectedCover = $(this).text();
    updatePrice();
});

//book condition selection
bookConditionChoices[0].classList.add("pdp-seletctedProductChoice");
let selectedCondition = bookConditionChoices[0].innerText;
bookConditionChoices.on("click", function() {
    bookConditionChoices.removeClass("pdp-seletctedProductChoice");
    $(this).addClass("pdp-seletctedProductChoice");
    selectedCondition = $(this).text();
    updatePrice();
});

function updatePrice(){
    bookType=`${selectedCover.toLowerCase()} ${selectedCondition.toLowerCase()}`;
    console.log(bookType);
    
    switch(bookType){
        case "hard cover new":
            price = bookDetail.hard_new_price;
            break;
        case "hard cover used":
            price = bookDetail.hard_used_price;
            // console.log(price);
            break;
        case "soft cover new":
            price = bookDetail.soft_new_price;
            break;
        case "soft cover used":
            price = bookDetail.soft_used_price;
            break;
        default:
            price = bookDetail.soft_new_price;
    }

    $(".productDetails-container .pdp-price").text(`$ ${price}`);
}

// Function for Add to cart button remains -- need to POST data to cartItems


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