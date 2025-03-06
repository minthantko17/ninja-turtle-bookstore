const express = require("express");
const bodyParser = require("body-parser");
const ejs = require("ejs");
const layout = require("express-ejs-layouts");
const productDetailsController = require("./controllers/productDetailsController");
const cartController = require("./controllers/cartController");
const contactController = require("./controllers/contactController");
const userController = require("./controllers/userController");
const adminCategoryController = require("./controllers/adminCategoryControllers");
const adminAuthenController = require("./controllers/adminAuthenController");
const session = require("express-session");
const staffSession =
  require("./controllers/adminAuthenController").staffSession;

const app = express();
const PORT = 3000;
const productsController = require("./controllers/productsController");
const adminController = require("./controllers/adminControllers");
const path = require("path");
const multer = require("multer");
const pathMiddleware = require("./middleware/adminMiddleware");

//For uploading images
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "public/img/");
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    const name = path.basename(file.originalname, ext);
    cb(null, `${name}-${uniqueSuffix}${ext}`);
  },
});
const upload = multer({ storage: storage });
//---------------------------------------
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
app.use(staffSession);

app.use(pathMiddleware.givePath);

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
  res.render("index", { title: "Home" });
  //res.send("Hello World");
});

app.get("/", (req, res) => {
  res.render("products", { title: "Home" });
});
app.get("/login", (req, res) => {
  res.render("login", { title: "Login" });
});

app.get("/signup", (req, res) => {
  res.render("signup", { title: "Sign Up" });
});

app.get("/products/:category?", productsController.getProducts);
app.get("/productDetails/:id", productDetailsController.getBookDetails);
app.get("/cart", cartController.getCartItems);
app.get("/contact", contactController.renderContact);
app.get("/map/:id", contactController.renderMap);

/**------------------------------ admin routes--------------------------------------- */

app.get(
  "/backOffice/:category?",
  pathMiddleware.staffAuthentication,
  adminController.listBooks
);

app.get(
  "/BookDetail/:id",
  pathMiddleware.staffAuthentication,
  adminController.viewBookDetails
);

app.post(
  "/updateBookDetail/:id",
  pathMiddleware.staffAuthentication,
  upload.single("image_url"),
  adminController.updateBookDetail
);
app.get(
  "/createBook",
  pathMiddleware.staffAuthentication,
  adminController.getCreateBookPage
);
app.post(
  "/createBook",
  pathMiddleware.staffAuthentication,
  upload.single("image_url"),
  adminController.createBook
);
app.get(
  "/deleteBook/:id",
  pathMiddleware.staffAuthentication,
  adminController.deleteBook
);
app.get(
  "/adminCategory",
  pathMiddleware.staffAuthentication,
  adminCategoryController.listCategories
);
app.get(
  "/categoryDetail/:id",
  pathMiddleware.staffAuthentication,
  adminCategoryController.viewCateforyDetails
);
app.get(
  "/createCategory",
  pathMiddleware.staffAuthentication,
  adminCategoryController.getCreateCategoryPage
);
app.post(
  "/createCategory",
  pathMiddleware.staffAuthentication,
  adminCategoryController.createCategory
);
app.get(
  "/deleteCategory/:id",
  pathMiddleware.staffAuthentication,
  adminCategoryController.deleteCategory
);
app.post(
  "/updateCategory/:id",
  pathMiddleware.staffAuthentication,
  adminCategoryController.updateCategory
);
app.get("/adminLogin", adminAuthenController.getLoginPage);
app.post("/adminLogin", adminAuthenController.login);
app.get("/adminLogout", adminAuthenController.logout);
/** ----------------------------------------------------------------- */
//User Registration (POST)
app.post("/registration", userController.registeUser);
//Send Email (POST)
app.post("/sendEmail", (req, res) =>
  contactController.sendEmail(req, res, transporter)
);
app.post("/cart", cartController.addToCart);

app.delete("/cart/:bookId/:bookType", cartController.deleteCartItem);
