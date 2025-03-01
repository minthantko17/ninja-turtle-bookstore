// Products Page
$(".side-bar ul li").on("click", function (event) {
    window.location.href = `/products/${$(this).attr("id")}`;
});
$("#allProducts").on("click", function (event) {
    window.location.href = `/products/`;
});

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



$(document).ready(function() {
    adjustBookName();
    $(".add-to-cart-btn").on("click", function(event) {
        event.preventDefault();
        const bookId = $(this).attr("data-book-id");
        addToCart(bookId);
    });
});
