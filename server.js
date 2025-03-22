const express = require("express");
const bodyParser = require("body-parser");
const ejs = require("ejs");
const layout = require("express-ejs-layouts");
const indexController = require("./controllers/indexController");
const productDetailsController = require("./controllers/productDetailsController");
const cartController = require("./controllers/cartController");
const checkoutController = require("./controllers/checkoutController");
const contactController = require("./controllers/contactController");
const session = require("express-session");
const mysqlStore = require("express-mysql-session")(session);
const passport = require("passport");
const GoogleStrategy = require("passport-google-oauth20").Strategy;
require("dotenv").config();
const userModel = require("./models/userModel");
const User = new userModel();
const userController = require("./controllers/userController");
const adminCategoryController = require("./controllers/adminCategoryControllers");
const adminAuthenController = require("./controllers/adminAuthenController");
const profileController = require("./controllers/profileController");
const db = require("./models/dbConn").dbconnect;
const adminDiscountController = require("./controllers/adminDiscountController");
const categoriesModel = require("./models/categoryModel");
const Categories = new categoriesModel();

const app = express();
const PORT = 3000;
const productsController = require("./controllers/productsController");
const options = require("./models/dbConn").dbconfig;
const sessionStore = new mysqlStore(options);
const authen = require("./controllers/authen");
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

app.use(async (req, res, next) => {
  res.locals.addresses = require("./public/addresses.json");
  res.locals.members = require("./public/members.json");
  const categories = await Categories.findAll();
  res.locals.categories = {};
  categories.forEach((category) => {
    const categoryKey = category.name.replace(" ", "").toLowerCase();
    res.locals.categories[categoryKey] = category.name;
  });
  next();
});

app.use(pathMiddleware.givePath);

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json());
//app.use(staffSession);

app.use(
  session({
    store: sessionStore,
    secret: "jklfsodifjsktnwjasdp465dd",
    resave: false,
    saveUninitialized: true,
    cookie: { maxAge: 3600000 },
    sameSite: true,
    httpOnly: true,
    secure: false,
  })
);
app.use(pathMiddleware.givePath);
// Initialize Passport
app.use(passport.initialize());
app.use(passport.session());

// Passport Google Strategy
passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: process.env.CALLBACK_URL,
    },
    (accessToken, refreshToken, profile, done) => {
      console.log("Google Profile received", profile);
      const { id, displayName, emails } = profile;
      const email = emails[0].value;

      // Check if user exists
      db.query(
        "SELECT * FROM users WHERE google_id = ?",
        [id],
        (err, results) => {
          if (err) return done(err);
          if (results.length > 0) {
            return done(null, results[0]);
          } else {
            // Insert new user
            db.query(
              "INSERT INTO users (google_id, name, email, password) VALUES (?, ?, ?, 'null')",
              [id, displayName, email],
              (err, result) => {
                if (err) return done(err);
                return done(null, {
                  id: result.insertId,
                  google_id: id,
                  name: displayName,
                  email,
                });
              }
            );
          }
        }
      );
    }
  )
);

// Serialize & Deserialize User
passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser((id, done) => {
  db.query("SELECT * FROM users WHERE id = ?", [id], (err, results) => {
    if (err) return done(err);
    done(null, results[0]);
  });
});

app.use((req, res, next) => {
  res.locals.addresses = require("./public/addresses.json");
  res.locals.members = require("./public/members.json");
  next();
});

// Google Auth Routes
app.get(
  "/auth/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

app.get(
  "/auth/google/callback",
  passport.authenticate("google", { failureRedirect: "/login" }),
  (req, res) => {
    console.log("Authentication complete");
    req.session.authenticated = true;
    req.session.userId = req.user.id;
    res.redirect("/products");
  }
);

// set the view engine to EJS
app.set("view engine", "ejs");
app.use(layout);
app.set("layout", "layout");
app.use(express.static("public"));

app.listen(PORT, () => {
  // skipcq: JS-0002
  console.log(`Server is running on port ${PORT}`);
});

app.get("/", indexController.getHomePageDetails);

app.get("/", (req, res) => {
  res.render("products", { title: "Home" });
});
app.get("/login", (req, res) => {
  if (req.session.authenticated) {
    res.redirect("/profile/" + req.session.userId);
    return;
  }
  const message = req.query.msg;
  res.render("login", { title: "Login", message: message });
});

app.get("/signup", (req, res) => {
  res.render("signup", { title: "Sign Up" });
});

app.get("/aboutUs", (req, res) => {
  res.render("aboutUs", { title: "About Us" });
});

app.get("/products/:category?", productsController.getProducts);
app.get("/productDetails/:id", productDetailsController.getBookDetails);
app.get("/cart", authen.authentication, cartController.getCartItems);
app.get("/checkout", authen.authentication, checkoutController.getCheckoutItems);
app.get("/checkout/:id/:booktype", authen.authentication, checkoutController.getDirectCheckoutBook);
app.get("/contact", contactController.renderContact);
app.get("/map/:id", contactController.renderMap);
app.post("/search", productsController.searchProducts);
app.get("/profile/:id", authen.authentication, profileController.render);
app.get("/logout", (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).send("Error logging out");
    }
  });
  res.clearCookie("connect.sid");
  return res.status(200).send("Logged out");
});

app.post("/login", async (req, res) => {
  try {
    const { loginEmail, loginPw } = req.body;
    await authen.userLogin(req, res, loginEmail, loginPw);

    res.redirect("/products");
  } catch (error) {
    res.status(401).redirect("/login?msg=Invalid Email or Password");
  }
});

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

app.get(
  "/adminCreateDiscount",
  pathMiddleware.staffAuthentication,
  adminDiscountController.getCreateDiscountForm
);
app.post(
  "/adminCreateDiscount",
  pathMiddleware.staffAuthentication,
  adminDiscountController.createDiscount
);

app.get(
  "/adminDiscounts",
  pathMiddleware.staffAuthentication,
  adminDiscountController.listDiscounts
);

app.get(
  "/adminDiscountDetail/:id",
  pathMiddleware.staffAuthentication,
  adminDiscountController.discountDetails
);
app.post(
  "/adminUpdateDiscount/:id",
  pathMiddleware.staffAuthentication,
  adminDiscountController.updateDiscount
);
app.get(
  "/adminDeleteDiscount/:id",
  pathMiddleware.staffAuthentication,
  adminDiscountController.deleteDiscount
);
app.get("/adminLogin", adminAuthenController.getLoginPage);
app.post("/adminLogin", adminAuthenController.login);
app.get("/adminLogout", adminAuthenController.logout);

app.post(
  "/adminBookBulkDelete",
  pathMiddleware.staffAuthentication,
  adminController.bulkDelete
);
app.post(
  "/adminCategoryBulkDelete",
  pathMiddleware.staffAuthentication,
  adminCategoryController.bulkDelete
);
app.post(
  "/adminDiscountBulkDelete",
  pathMiddleware.staffAuthentication,
  adminDiscountController.bulkDelete
);
/** ----------------------------------------------------------------- */
//User Registration (POST)
app.post("/registration", userController.registeUser);
//Send Email (POST)
app.post("/sendEmail", (req, res) =>
  contactController.sendEmail(req, res, transporter)
);
app.post("/cart", authen.authentication, cartController.addToCart);
app.post(
  "/profile/:id",
  authen.authentication,
  profileController.updateProfile
);
app.post(
  "/changePassword/:id",
  authen.authentication,
  profileController.changePassword
);
app.post("/updateCart", authen.authentication, cartController.updateCart);

app.delete("/cart/:bookId/:bookType", cartController.deleteCartItem);

app.post("/checkout", (req, res) => {
  // Handle form submission
  res.redirect("/");
});
app.delete("/checkout", checkoutController.deleteCheckoutItem);
