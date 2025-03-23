$(document).ready(function () {
    const fadeInElements = document.querySelectorAll('.fade-in');

    const handleScroll = () => {
        fadeInElements.forEach((element) => {
            const rect = element.getBoundingClientRect();
            const windowHeight = window.innerHeight;

            if (rect.top <= windowHeight - 70 && rect.bottom >= 100) {
                element.classList.add('visible');
            } else {
                element.classList.remove('visible');
            }
        });
    };

    // Run on scroll and on page load
    window.addEventListener('scroll', handleScroll);
    handleScroll();
});

// ----------------Index Page----------------
$(document).ready(function() {
    if($('.home-container').length>0){
        console.log("home page loaded");

        // Book of the week functions
        $(".book-of-the-week-add-to-cart").on("click", function(event) {
            const bookOfTheWeekBookId= $(this).data("bookid");
            addToCart(bookOfTheWeekBookId, "soft_new", 1);
        });

        const bookOfTheWeekReadMoreBtn=$('.home-container .book-of-the-week-read-more-btn');
        bookOfTheWeekReadMoreBtn.on('click',function(){
            const description=$('.home-container .book-of-the-week-book-description');
            if(description.height()===210){
                description.css('height','auto');
                bookOfTheWeekReadMoreBtn.text('Read Less');
            }else{
                description.css('height','210px');
                bookOfTheWeekReadMoreBtn.text('Read More');
            }
        });

        // redirect to respective category page
        $('#home-category-familyAndChildren').on("click",function(){
            window.location.href=`./products/family&children`;
        });
        $('#home-category-education').on("click",function(){
            window.location.href=`./products/education`;
        }); 
        $('#home-category-romance').on("click",function(){
            window.location.href=`./products/romance`;
        });
        $('#home-category-mystery').on("click",function(){
            window.location.href=`./products/mystery`;
        });
        $('#home-category-horror').on("click",function(){
            window.location.href=`./products/horror`;
        });
        $('#home-category-history').on("click",function(){
            window.location.href=`./products/history`;
        });
        $('#home-category-health').on("click",function(){
            window.location.href=`./products/health`;
        });
        $('#home-category-comedy').on("click",function(){
            window.location.href=`./products/comedy`;
        });

    }
});

// ==========================================

//-----------------NAVBAR--------------------
$(document).on('click', '.cartBtn', function(event){
    event.preventDefault();
    sessionStorage.setItem('prevUrl', window.location.href);
    window.location.href = "/cart";
});

// ==============PRODUCT DETAILS-==============
const bookCoverItems= $(".productDetails-container .pdp-cover-item");
const bookConditionChoices= $(".productDetails-container .pdp-condition-item");
let price= $(".productDetails-container .pdp-price").text();
let priceOrigin= $(".productDetails-container .pdp-original-price").text();
let bookType="soft_new";
let selectedCover;
let selectedCondition;
let overallSubtotal=0;
let overallDiscount=0;
let overallTotal=0;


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

$(document).on('click', ".productDetails-container .pdp-buy-now", async function(event){
    const bookId=bookDetail.book_id;
    quantity=parseInt( $(".productDetails-container .quantity-selector-btn-number").text());
    await addToCart(bookId, bookType, quantity, false);
    window.location.href="/checkout/"+bookId+"/"+bookType;
});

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
        const unitDiscountAmount=parseFloat((unitPrice*(discount/100)).toFixed(2));
        const discountAmount= unitDiscountAmount*quantity;
        subtotal=subtotal-discountAmount;
    }
    $(`#book-subtotal-${bookId}-${bookType}`).text(`$ ${subtotal.toFixed(2)}`);
}


function updateSummaryBoxOnPageLoad(){
    overallSubtotal=0;
    overallDiscount=0;
    overallTotal=0;

    cartItems.forEach(item  =>{
        const unitPrice= item[`${item.book_type}_price`];
        const quantity=item.quantity;
        const unitDiscount= item.discount;

        const subtotal= unitPrice*quantity;
        const discountAmountForEachItem= parseFloat((unitPrice*(unitDiscount/100)).toFixed(2))*quantity;
        if(item.is_selected===1){
            overallSubtotal+=subtotal;
            overallDiscount+=discountAmountForEachItem;
            overallTotal+=subtotal-discountAmountForEachItem;
            updateSummaryboxText();
        }
    })
}

function updateSummaryboxText(){
    $("#order-summary-subtotal-price").text(`$ ${overallSubtotal.toFixed(2)}`);
    $("#order-summary-discount-price").text(`$ ${overallDiscount.toFixed(2)}`);
    $("#order-summary-total-price").text(`$ ${overallTotal.toFixed(2)}`);
}


//if loading is slow, remove document.ready
$(document).ready(function(){
    if($("#cart-page").length>0){
        console.log("cart page loaded");
        $(".cart-list-item").each(function(i){
            const bookId= cartItems[i].book_id;
            const bookType= cartItems[i].book_type;
            const unitPrice= cartItems[i][`${bookType}_price`];
            const quantity= cartItems[i].quantity;
            const discount= cartItems[i].discount;
            updateSingularBooktypeSubtotal(bookId, bookType, unitPrice, quantity, discount);
            
            const targetBook= $(`#cart-item-${bookId}-${bookType}`);
            const isSelected= cartItems[i].is_selected;
            if(isSelected===1){
                targetBook.css("background-color", "lightgray");
            }else{
                targetBook.css("background-color", "white");
            }
        })
        updateSummaryBoxOnPageLoad();
    }
});

$(document).on('click', '.cart-book-delete-btn-container', function(event){
    event.preventDefault();
    const bookId = $(this).data("bookid");
    const bookType = $(this).data("booktype");
    const targetBook= $(`#cart-item-${bookId}-${bookType}`);
    if(targetBook.find(".checkbox").data("isselected")===1){
        if($(`#book-original-price-${bookId}-${bookType}`).length>0){
            console.log("discount item deleted")
            const bookSubtotalPrice= parseFloat($(`#book-subtotal-${bookId}-${bookType}`).text().split("$ ")[1]);
            const bookOriginalPrice= parseFloat($(`#book-original-price-${bookId}-${bookType}`).text().split("$ ")[1]);
            const discountPrice= bookOriginalPrice-bookSubtotalPrice;
            overallSubtotal= overallSubtotal-bookOriginalPrice;
            overallDiscount= overallDiscount-discountPrice;
        }else{
            console.log("non-discount item deleted")
            const bookSubtotalPrice= parseFloat($(`#book-subtotal-${bookId}-${bookType}`).text().split("$ ")[1]);
            overallSubtotal= overallSubtotal-bookSubtotalPrice;
        }
        overallTotal= overallSubtotal-overallDiscount;
        updateSummaryboxText();
    }

    fetch(`/cart/${bookId}/${bookType}`, {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json",
        }
    }).then(response => {
        if(response.status === 200){
            $(`#cart-item-${bookId}-${bookType}`).remove();
            $(`#line-id-${bookId}-${bookType}`).remove();
            console.log("Successfully deleted from cart.");
        }else{
            console.log("Failed to delete from cart.");
        }
    });
})

//click to select, unselect
$(document).on('click', '.cart-list-item .checkbox', function(event){
    console.log("checkbox clicked");
    const bookId = $(this).data("bookid");
    const bookType = $(this).data("booktype");
    const targetBook= $(`#cart-item-${bookId}-${bookType}`);
    const targetBookCheckbox= $(`#cart-item-${bookId}-${bookType} .checkbox`);
    let isSelected=targetBookCheckbox.data("isselected");
    // console.log("targetBook efore: "+targetBookCheckbox.data("bookid"));
    // console.log("before click: "+isSelected);
    let checkboxImg= targetBookCheckbox.find("img");
    if(isSelected===1){
        targetBook.css("background-color", "white");
        targetBookCheckbox.data("isselected", 0);
        checkboxImg.attr("src", "../img/checkbox/checkbox_unchecked.svg");

        if($(`#book-original-price-${bookId}-${bookType}`).length>0){
            console.log("discount item selected")
            const bookSubtotalPrice= parseFloat($(`#book-subtotal-${bookId}-${bookType}`).text().split("$ ")[1]);
            const bookOriginalPrice= parseFloat($(`#book-original-price-${bookId}-${bookType}`).text().split("$ ")[1]);
            const discountPrice= bookOriginalPrice-bookSubtotalPrice;
            overallSubtotal= overallSubtotal-bookOriginalPrice;
            overallDiscount= overallDiscount-discountPrice;
        }else{
            console.log("non-discount item selected")
            const bookSubtotalPrice= parseFloat($(`#book-subtotal-${bookId}-${bookType}`).text().split("$ ")[1]);
            overallSubtotal= overallSubtotal-bookSubtotalPrice;
        }
        overallTotal= overallSubtotal-overallDiscount;
        updateSummaryboxText();

    }else{
        targetBook.css("background-color", "lightgray");
        targetBookCheckbox.data("isselected", 1);
        checkboxImg.attr("src", "../img/checkbox/checkbox_checked.svg");

        if($(`#book-original-price-${bookId}-${bookType}`).length>0){
            console.log("discount item")
            const bookSubtotalPrice= parseFloat($(`#book-subtotal-${bookId}-${bookType}`).text().split("$ ")[1]);
            const bookOriginalPrice= parseFloat($(`#book-original-price-${bookId}-${bookType}`).text().split("$ ")[1]);
            const discountPrice= bookOriginalPrice-bookSubtotalPrice;
            overallSubtotal= overallSubtotal+bookOriginalPrice;
            overallDiscount= overallDiscount+discountPrice;
        }else{
            console.log("non-discount item")
            const bookSubtotalPrice= parseFloat($(`#book-subtotal-${bookId}-${bookType}`).text().split("$ ")[1]);
            overallSubtotal= overallSubtotal+bookSubtotalPrice;
        }
        overallTotal= overallSubtotal-overallDiscount;
        updateSummaryboxText();
    }
    console.log("targetBook: "+targetBookCheckbox.data("bookid"));
    console.log("after click: "+targetBookCheckbox.data("isselected"));

})

async function updateCartOnServer(){
    updatedCartItems=[];
    const cartList=$('.cart-list-item');
    for(let i=0;i<cartList.length;i++){
        console.log("inside loop");
        // console.log(cartList[i]);
        const bookId= $(cartList[i]).data("bookid");
        const bookType= $(cartList[i]).data("booktype");
        const quantity= parseInt($(`#quantity-${bookId}-${bookType}`).text());
        const targetBook= $(`#cart-item-${bookId}-${bookType}`);
        const isSelected= targetBook.find(".checkbox").data("isselected");
        updatedCartItems.push({
            book_id: bookId,
            book_type: bookType,
            quantity: quantity,
            isSelected: isSelected
        })
        console.log('bookid: '+bookId);
        console.log('booktype: '+bookType);
        console.log('quantity: '+quantity);
        console.log('isSelected: '+isSelected);
        console.log('done'+i);
    };

    return fetch('/updateCart', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({updatedCartItems: updatedCartItems})
    }).then(response => {
        console.log("Cart updated successfully");
    }).catch(err => {
        console.error(err);
    });
}

window.addEventListener('beforeunload', function (e){
    // e.preventDefault();
    if (this.window.location.pathname === "/cart") {
        console.log("beforeunload event triggered");
        updateCartOnServer();
    }
})

$(document).on('click', '.cart-container .checkout-btn',async function(event){
    event.preventDefault();
    await updateCartOnServer();
    window.location.href = "/checkout";
});

$(document).on('click', '.cart-container .continue-shopping-btn', function(event){
    event.preventDefault();
    const prevUrl = sessionStorage.getItem('prevUrl') || '/'; 
    window.location.href = prevUrl;
});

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
    const targetBook= $(`#cart-item-${bookId}-${bookType}`);
    quantity = parseInt(quantityWithIdType.text());
    if(isNaN(quantity) || quantity == undefined  || quantity == null){
        quantity = 1;
    }
    if(quantity > 1){
        if(targetBook.find(".checkbox").data("isselected")===1){
            overallSubtotal= overallSubtotal-unitPrice;            
        }
        quantity--;
        quantityWithIdType.text(quantity);
        let discount = 0;
        if(index!=="" && index!==undefined && index!==null){
            discount=  cartItems? cartItems[index].discount : 0;
        }
        if(targetBook.find(".checkbox").data("isselected")===1){
            overallDiscount= overallDiscount-parseFloat((unitPrice*(discount/100)).toFixed(2));
            overallTotal= overallSubtotal-overallDiscount;
            updateSummaryboxText();            
        }
        updateSingularBooktypeSubtotal(bookId, bookType, unitPrice, quantity, discount);

    }
});

$(document).on('click', '.quantity-selector .quantity-selector-btn-plus', function(event){
    event.preventDefault();
    const bookId = $(this).data("bookid");
    const bookType=$(this).data("booktype");
    const index= $(this).data("index");
    const unitPrice= parseFloat(checkBookPrice(bookType, index));
    const quantityWithIdType = $(`#quantity-${bookId}-${bookType}`);
    const targetBook= $(`#cart-item-${bookId}-${bookType}`);
    quantity = parseInt(quantityWithIdType.text());
    if(isNaN(quantity) || quantity == undefined  || quantity == null){
        quantity = 1;
    }

    if(targetBook.find(".checkbox").data("isselected")===1){
        overallSubtotal= overallSubtotal+unitPrice;
    }
    quantity++;
    quantityWithIdType.text(quantity);
    let discount = 0;
    if(index!=="" && index!==undefined && index!==null){
        discount=  cartItems? parseFloat(cartItems[index].discount) : 0;
        //this return only  percentage
    }
    if(targetBook.find(".checkbox").data("isselected")===1){
        console.log("before overall discount: "+overallDiscount);
        console.log(typeof overallDiscount);
        overallDiscount= overallDiscount+parseFloat((unitPrice*(discount/100)).toFixed(2));
        console.log("after overall discount: "+overallDiscount);
        console.log(typeof overallDiscount);
        overallTotal= overallSubtotal-overallDiscount;
        updateSummaryboxText();        
    }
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

function addToCart(bookId, bookType, quantity, showAlert=true) {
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
    })
    .then(response => {
        // console.log(bookId, bookType, quantity);
        console.log(response.status);
        if (response.status === 201) {
            console.log("Successfully added to cart.");
            if(showAlert){
                alert("Item added to cart successfully.");
            }
        } else {
            console.log("Please login to add to cart.");
            if(showAlert){
                alert("Please login to add to cart.");
            }
        }
    }).catch(err => {
        console.error(err);
        if(showAlert0){
            alert("Unexpected error occurred. Please try again. 😭");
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
    $(".alert-container").prepend(alert);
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

// --------------- Signup Page ---------------

$(document).ready(function() {
    $(".sign-up-btn").on("click", function(e) {
        const pw = $("#sign-up-pw").val();
        const repw = $("#sign-up-re-pw").val();
        if(pw.length < 9 || repw.length < 9){
            e.preventDefault()
            alert("Passwords need to be longer than 8 characters");
            return;
        }
        if(pw != repw){
            e.preventDefault()
            alert("Passwords need to match");
            $("#sign-up-pw").val("");
            $("#sign-up-re-pw").val("");
        }
    });
});

// ===============================================

// --------------- Profile Page ---------------
$(document).ready(function() {
    $(".change-password-button").on("click", function(e) {
        $("div.change-password").removeClass("d-none");
        $(this).addClass("d-none");
    });
    $(".password-cancel-button").on("click", function(e) {
        $("div.change-password").addClass("d-none");
        $(".change-password-button").removeClass("d-none");
    });
    setTimeout(() => {
        $("#profile-saved-alert").alert("close");
    }, 3000);
    $(".password-save-button").on("click", function(e) {
        e.preventDefault();
        const pw = $("#newpassword").val();
        const repw = $("#confirmpassword").val();
        const oldpw = $("#oldpassword").val();

        fetch(`/changePassword/${window.location.pathname.split("/")[2]}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ newpassword: pw, confirmpassword: repw, oldpassword: oldpw }),
        }).then(response => response.json())
        .then(response => {
            if (response.password_success) {
                alertPopup("success", "Password changed successfully");
                $("div.change-password").addClass("d-none");
                $(".change-password-button").removeClass("d-none");
            } else {
                alertPopup("danger", response.password_msg);
            }
        });
    });

    $("button.logout").on("click", function(e) {
        fetch("/logout", {
            method: "GET",
        }).then(response => {
            if (response.status === 200) {
                window.location.href = "/";
            }
        });
    });
});

// ============================================



// --------------- Checkout Page ---------------
function changeShippingFee() {
    const standardShipping = $("#standardShipping").prop("checked");
    const fastShipping = $("#fastShipping").prop("checked");

    if (standardShipping) {
        $("#shippingFee").text("$10.00");
        console.log("Standard shipping selected");
    } 
    if (fastShipping) {
        $("#shippingFee").text("$20.00");
        console.log("Fast shipping selected");
    }
}

async function calculateTotalFee() {
    const finalPrices = $(".checkout-container .final-price");
    let totalFee = 0;
    await finalPrices.each(function() {
        totalFee += parseFloat($(this).text().substring(1, $(this).text().length));
    });
    const shippingFee = parseFloat($("#shippingFee").text().substring(1, $("#shippingFee").text().length));
    totalFee += shippingFee;
    $("#total-fee").text("$" + totalFee.toFixed(2));
}
$(document).ready(function() {
    if($(".checkout-container").length>0){
        calculateTotalFee();
        $("input[name='shippingMethod']").on("change", function () {
            changeShippingFee();
            calculateTotalFee(); // Recalculate total after changing shipping fee
        });
    }
});

$(document).ready(function() {
    $(".purchase-btn").on("click", function(e) {
        e.preventDefault(); // Prevent form from submitting immediately

        // Check if form is valid
        if (!document.getElementById("shipping-address-form").checkValidity()) {
            alert("Please fill out all required fields.");
            return; // Stop function if validation fails
        }

        let cardNumber = $("#shippingCardNumber").val().trim();
        let securityCode = $("#shippingSecurityCode").val().trim();

        // Validate Card Number (Must be exactly 16 digits)
        if (cardNumber.length !== 16) {
            alert("Card Number must be exactly 16 digits.");
            return; // Stop function if validation fails
        }

        // Validate Security Code (Must be exactly 3 digits)
        if (securityCode.length !== 3) {
            alert("Security Code must be exactly 3 digits.");
            return; // Stop function if validation fails
        }

        alert("Thank you for your purchase!");

        fetch("/checkout", {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
            }
        }).then(response => {
            if(response.status === 200){
                console.log("Successfully deleted from cart.");
                $("#shipping-address-form").attr("action", "/checkout").submit(); // Submit the form manually
            }else{
                console.log("Failed to delete from cart.");
            }
        }).catch(error => {
            console.error("Error:", error);
        });
    });
});

$(".continue-btn").on("click", function(e) {
    window.location.href = "/";
});
// ===============================================