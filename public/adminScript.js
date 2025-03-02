/**admin controls partial */
$(".create-btn").click(function (e) {
  e.preventDefault();
  window.location.href = "/createBook";
});
/**Product List Page */
$(".booklist-body").click(function (e) {
  e.preventDefault();
  window.location.href = "/BookDetail/" + e.target.closest(".booklist-body").id;
});

// /* View Details and Update Page */
//Handle Edit Mode
// document.getElementById("editBtn").addEventListener("click", function () {
// document
// .querySelectorAll("#bookForm input, #bookForm textarea, #bookForm select")
// .forEach((input) => input.removeAttribute("disabled"));
// document.getElementById("editBtn").classList.add("d-none");
// document.getElementById("saveBtn").classList.remove("d-none");
// document.getElementById("cancelBtn").classList.remove("d-none");
// document.querySelector(".image-upload").classList.remove("d-none");
// document.querySelector(".image").classList.add("d-none");
// document.querySelector(".view-category").classList.add("d-none");
// document.querySelector(".update-category").classList.remove("d-none");
// });

//Handle Cancel Edit
// document.getElementById("cancelBtn").addEventListener("click", function () {
// document
// .querySelectorAll("#bookForm input, #bookForm textarea, #bookForm select")
// .forEach((input) => input.setAttribute("disabled", true));
// document.getElementById("editBtn").classList.remove("d-none");
// document.getElementById("saveBtn").classList.add("d-none");
// document.getElementById("cancelBtn").classList.add("d-none");
// document.querySelector(".image-upload").classList.add("d-none");
// document.querySelector(".image").classList.remove("d-none");
// document.querySelector(".view-category").classList.remove("d-none");
// document.querySelector(".update-category").classList.add("d-none");
// });

// const bookOftheWeekCheckBox = document.querySelector(".bookOftheWeek");
// bookOftheWeekCheckBox.addEventListener("change", (e) => {
// if (bookOftheWeekCheckBox.checked == true) {
// bookOftheWeekCheckBox.value = "1";
// } else {
// bookOftheWeekCheckBox.value = "0";
// }
// console.log("IsChecked:" + bookOftheWeekCheckBox.checked);
// console.log("Value:" + bookOftheWeekCheckBox.value);
// });

// /**------------------------------------------------------ */

$(document).ready(function () {
  // Handle Edit Mode
  $("#editBtn").click(function () {
    $("#bookForm input, #bookForm textarea, #bookForm select").prop(
      "disabled",
      false
    );
    $("#editBtn").addClass("d-none");
    $("#saveBtn, #cancelBtn").removeClass("d-none");
    $(".image-upload").removeClass("d-none");
    $(".image").addClass("d-none");
    $(".view-category").addClass("d-none");
    $(".update-category").removeClass("d-none");
  });

  // Handle Cancel Edit
  $("#cancelBtn").click(function () {
    $("#bookForm input, #bookForm textarea, #bookForm select").prop(
      "disabled",
      true
    );
    $("#editBtn").removeClass("d-none");
    $("#saveBtn, #cancelBtn").addClass("d-none");
    $(".image-upload").addClass("d-none");
    $(".image").removeClass("d-none");
    $(".view-category").removeClass("d-none");
    $(".update-category").addClass("d-none");
  });

  // Handle Book of the Week Checkbox
  $(".bookOftheWeek").change(function () {
    $(this).val(this.checked ? "1" : "0");
    console.log("IsChecked:", this.checked);
    console.log("Value:", $(this).val());
  });
});
