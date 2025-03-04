const express = require('express');
const bodyParser = require('body-parser');
const ejs = require('ejs');
const layout = require('express-ejs-layouts');
const productDetailsController = require('./controllers/productDetailsController');
const cartController = require('./controllers/cartController');
const contactController = require("./controllers/contactController");
const userController = require("./controllers/userController");

const app = express();
const PORT = 3000;
const productsController = require("./controllers/productsController");
require("dotenv").config();
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

app.use((req, res, next) => {
  res.locals.addresses = require("./public/addresses.json");
  next();
});

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json());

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
  res.render("products", { title: "Home" });
});

app.get("/login", (req, res) => {
  res.render("login", { title: "Login" });
});

app.get("/signup", (req, res) => {
  res.render("signup", { title: "Sign Up"})
})

app.get("/backOffice", (req, res) => {
  res.render("adminIndex", {
    layout: "adminLayout",
  });
});

app.get("/products/:category?", productsController.getProducts);
app.get('/productDetails/:id', productDetailsController.getBookDetails);
app.get('/cart', cartController.getCartItems );
app.get("/contact", contactController.renderContact);
app.get("/map/:id", contactController.renderMap);

//User Registration (POST)
app.post("/registration", userController.registeUser);
//Send Email (POST)
app.post("/sendEmail", (req, res) => contactController.sendEmail(req, res, transporter));
app.post('/cart', cartController.addToCart);

app.delete('/cart/:bookId/:bookType', cartController.deleteCartItem);
