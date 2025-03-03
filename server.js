const express = require("express");
const bodyParser = require("body-parser");
const ejs = require("ejs");
const layout = require("express-ejs-layouts");
const productDetailsController = require("./controllers/productDetailsController");
const contactController = require("./controllers/contactController");
const userController = require("./controllers/userController");
const app = express();
const PORT = 3000;
const productsController = require("./controllers/productsController");

app.use((req, res, next) => {
  res.locals.addresses = require("./public/addresses.json");
  next();
});

app.use(bodyParser.urlencoded({ extended: true }));

// set the view engine to EJS
app.set("view engine", "ejs");
app.use(layout);
app.set("layout", "layout");
app.use(express.static("public"));

app.listen(PORT, () => {
  // skipcq: JS-0002
  console.log(`Server is running on port ${PORT}`);
});

app.get("/", (req, res) => {
  res.send("Hello World");
});

app.get("/", (req, res) => {
  res.render("index", { title: "Home" });
});

app.get("/login", (req, res) => {
  res.render("login", { title: "Login" });
});

app.get("/checkout", (req, res) => {
  res.render("checkout", { title: "Checkout"});
});

app.get("/backOffice", (req, res) => {
  res.render("adminIndex", {
    layout: "adminLayout",
  });
});
app.get("/products/:category?", productsController.getProducts);

app.get("/productDetails/:id", productDetailsController.getBookDetails);

app.get("/contact", contactController.renderContact);

app.get("/map/:id", contactController.renderMap);

//User Registration (POST)
app.post("/registration", userController.registeUser);
