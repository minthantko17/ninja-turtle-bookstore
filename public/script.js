// Products Page
$(".side-bar ul li").on("click", function (event) {
    window.location.href = `/products/${$(this).attr("id")}`;
});
$("#allProducts").on("click", function (event) {
    window.location.href = `/products/`;
});