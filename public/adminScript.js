/**admin controls partial */
$(".create-btn").click(function (e) {
  e.preventDefault();
  window.location.href = "/" + $(".create-btn").attr("data-path");
});

/** offcanvas sidebar */
$(document).ready(function () {
  $("offcanvas-sidebar .nav-link").on("click", function () {
    var sidebar = $(".offcanvas-sidebar");

    if (sidebar.hasClass("show")) {
      var bsOffcanvas = bootstrap.Offcanvas.getInstance(sidebar[0]);
      if (bsOffcanvas) {
        bsOffcanvas.hide();
      }
    }
  });
});
/**Product List Page */
$(".booklist-body").click(function (e) {
  e.preventDefault();
  window.location.href = "/BookDetail/" + e.target.closest(".booklist-body").id; //catch event anywhere inside this div except see-more-dropdown
});

$(".categorylist-body").click(function (e) {
  e.preventDefault();
  window.location.href =
    "/categoryDetail/" + e.target.closest(".categorylist-body").id; //catch event anywhere inside this div except see-more-dropdown
});
$(".discountlist-body").click(function (e) {
  e.preventDefault();
  window.location.href =
    "/adminDiscountDetail/" + e.target.closest(".discountlist-body").id; //catch event anywhere inside this div except see-more-dropdown
});

$(".see-more-dropdown").click(function (e) {
  e.stopPropagation(); //prevent event reaching its parent=> see above
});

//Bulk Delete
$(document).ready(function () {
  function getSelectedIds() {
    return $(".select-item:checked")
      .map(function () {
        return $(this).val();
      })
      .get();
  }

  function updateDeleteButton() {
    $("#deleteButtonContainer").toggle(getSelectedIds().length > 0);
  }

  $(".select-all-items").change(function () {
    $(".select-item").prop("checked", this.checked);
    updateDeleteButton();
  });
  $(".select-item").click((e) => {
    e.stopPropagation();
  });
  $(".select-item").change(updateDeleteButton);

  $(".bulk-delete-btn").click(function () {
    const selectedIds = getSelectedIds();
    console.log("Selected Ids:", selectedIds); //debug
    if (selectedIds.length === 0) {
      alert("Please select at least one book to delete.");
      return;
    }

    if (
      !confirm(`Are you sure you want to delete ${selectedIds.length} book(s)?`)
    )
      return;

    $.ajax({
      url: "/adminBookBulkDelete",
      type: "POST",
      contentType: "application/json",
      data: JSON.stringify({ bookIds: selectedIds }),
      success: function (response) {
        alert("Selected books deleted successfully.");
        window.location.href = "/backOffice";
      },
      error: function () {
        alert("Failed to delete books.");
      },
    });
  });
  $(".bulk-delete-btn-category").click(function () {
    const selectedIds = getSelectedIds();
    console.log("Selected Ids:", selectedIds); //debug
    if (selectedIds.length === 0) {
      alert("Please select at least one book to delete.");
      return;
    }

    if (
      !confirm(`Are you sure you want to delete ${selectedIds.length} book(s)?`)
    )
      return;

    $.ajax({
      url: "/adminCategoryBulkDelete",
      type: "POST",
      contentType: "application/json",
      data: JSON.stringify({ categoryIds: selectedIds }),
      success: function (response) {
        alert("Selected categories deleted successfully.");
        window.location.href = "/adminCategory";
      },
      error: function () {
        alert("Failed to delete categories.");
      },
    });
  });
  $(".bulk-delete-btn-discount").click(function () {
    const selectedIds = getSelectedIds();
    console.log("Selected Ids:", selectedIds); //debug
    if (selectedIds.length === 0) {
      alert("Please select at least one book to delete.");
      return;
    }

    if (
      !confirm(`Are you sure you want to delete ${selectedIds.length} book(s)?`)
    )
      return;

    $.ajax({
      url: "/adminDiscountBulkDelete",
      type: "POST",
      contentType: "application/json",
      data: JSON.stringify({ discountIds: selectedIds }),
      success: function (response) {
        alert("Selected discounts deleted successfully.");
        window.location.href = "/adminDiscounts";
      },
      error: function () {
        alert("Failed to delete discounts.");
      },
    });
  });
});

/** For Bookdetail Page */
$(document).ready(function () {
  // Handle Edit Mode
  $("#editBtn").click(function () {
    $("#bookForm input, #bookForm textarea, #bookForm select").prop(
      "disabled",
      false
    );
    $("#editBtn").addClass("d-none");
    $("#backBtn").addClass("d-none");
    $("#deleteBtn").addClass("d-none");
    $("#discountPercent").addClass("d-none");
    $("#discountPercentHeader").addClass("d-none");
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
    $("#backBtn").removeClass("d-none");
    $("#deleteBtn").removeClass("d-none");
    $("#discountPercent").removeClass("d-none");
    $("#discountPercentHeader").removeClass("d-none");
    $("#saveBtn, #cancelBtn").addClass("d-none");
    $(".image-upload").addClass("d-none");
    $(".image").removeClass("d-none");
    $(".view-category").removeClass("d-none");
    $(".update-category").addClass("d-none");
    window.location.reload();
  });

  // Handle Book of the Week Checkbox
  $(".bookOftheWeek").change(function () {
    $(this).val(this.checked ? "1" : "0");
    console.log("IsChecked:", this.checked);
    console.log("Value:", $(this).val());
  });

  $("#deleteBtn").click((e) => {
    if (confirm("Are you sure you want to delete?")) {
    } else {
      e.preventDefault();
    }
  });
});

/** Book Post Form */
/**---------------- */

/** Category Detail */
$(document).ready(function () {
  // Handle Edit Mode
  $("#editCategoryBtn").click(function () {
    $("#categoryForm input, #categoryForm textarea").prop("disabled", false);
    $("#editCategoryBtn").addClass("d-none");
    $("#backCategoryBtn").addClass("d-none");
    $("#deleteCategoryBtn").addClass("d-none");
    $("#saveCategoryBtn, #cancelCategoryBtn").removeClass("d-none");
  });

  // Handle Cancel Edit
  $("#cancelCategoryBtn").click(function () {
    $("#categoryForm input, #categoryForm textarea").prop("disabled", true);
    $("#editCategoryBtn").removeClass("d-none");
    $("#backCategoryBtn").removeClass("d-none");
    $("#deleteCategoryBtn").removeClass("d-none");
    $("#saveCategoryBtn, #cancelCategoryBtn").addClass("d-none");
    window.location.reload();
  });

  $("#deleteCategoryBtn").click((e) => {
    if (confirm("Are you sure you want to delete?")) {
    } else {
      e.preventDefault();
    }
  });
});

/** Discount Detail Page */
$(document).ready(function () {
  // Handle Edit Mode
  $("#editDiscountBtn").click(function () {
    $("#discountForm input").prop("disabled", false);
    $("#bookTitle").prop("disabled", true);
    $("#editDiscountBtn").addClass("d-none");
    $("#backDiscountBtn").addClass("d-none");
    $("#deleteDiscountBtn").addClass("d-none");
    $("#saveDiscountBtn, #cancelDiscountBtn").removeClass("d-none");
  });

  // Handle Cancel Edit
  $("#cancelDiscountBtn").click(function () {
    $("#discountForm input").prop("disabled", true);
    $("#editDiscountBtn").removeClass("d-none");
    $("#backDiscountBtn").removeClass("d-none");
    $("#deleteDiscountBtn").removeClass("d-none");
    $("#saveDiscountBtn, #cancelDiscountBtn").addClass("d-none");
    window.location.reload();
  });

  $("#deleteDiscountBtn").click((e) => {
    if (confirm("Are you sure you want to delete?")) {
    } else {
      e.preventDefault();
    }
  });
});
