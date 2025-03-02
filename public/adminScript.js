// Handle Edit Mode
document.getElementById("editBtn").addEventListener("click", function () {
  document
    .querySelectorAll("#bookForm input, #bookForm textarea, #bookForm select")
    .forEach((input) => input.removeAttribute("disabled"));
  document.getElementById("editBtn").classList.add("d-none");
  document.getElementById("saveBtn").classList.remove("d-none");
  document.getElementById("cancelBtn").classList.remove("d-none");
  document.querySelector(".image-upload").classList.remove("d-none");
  document.querySelector(".image").classList.add("d-none");
  document.querySelector(".view-category").classList.add("d-none");
  document.querySelector(".update-category").classList.remove("d-none");
});

// Handle Cancel Edit
document.getElementById("cancelBtn").addEventListener("click", function () {
  document
    .querySelectorAll("#bookForm input, #bookForm textarea, #bookForm select")
    .forEach((input) => input.setAttribute("disabled", true));
  document.getElementById("editBtn").classList.remove("d-none");
  document.getElementById("saveBtn").classList.add("d-none");
  document.getElementById("cancelBtn").classList.add("d-none");
  document.querySelector(".image-upload").classList.add("d-none");
  document.querySelector(".image").classList.remove("d-none");
  document.querySelector(".view-category").classList.remove("d-none");
  document.querySelector(".update-category").classList.add("d-none");
});
