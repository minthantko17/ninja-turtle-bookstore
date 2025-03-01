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



$(document).ready(function() {
    adjustBookName();
});
