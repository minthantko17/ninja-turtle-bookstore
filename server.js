const express = require('express');
const bodyParser = require('body-parser');
const ejs = require('ejs');
const layout = require('express-ejs-layouts');
const productDetailsController = require('./controllers/productDetailsController');
const contactController = require('./controllers/contactController');
const session = require("express-session");
const mysqlStore = require("express-mysql-session")(session);

const app = express();
const PORT = 3000;
const productsController = require("./controllers/productsController");
const options = require('./models/dbConn').dbconfig;
const sessionStore = new mysqlStore(options);
const authen = require('./controllers/authen');

app.use((req, res, next) => {
  res.locals.addresses = require("./public/addresses.json");
  next();
});

app.use(bodyParser.urlencoded({ extended: true }));

app.use(
  session({
    store: sessionStore,
    secret: "jklfsodifjsktnwjasdp465dd",
    resave: true,
    saveUninitialized: true,
    cookie: { maxAge: 3600000 },
    sameSite: true,
    httpOnly: true,
    secure: false,
  })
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


app.get("/", (req, res) => {
  res.render("index", { title: "Home" });
});

app.get("/login", (req, res) => {
  const message = req.query.msg;
  res.render("login", { title: "Login", message: message});
})

app.get("/backOffice", (req, res) => {
  res.render("adminIndex", {
    layout: "adminLayout",
  });
});
app.get("/products/:category?", productsController.getProducts);

app.get('/productDetails/:id', productDetailsController.getBookDetails);

app.get('/contact', contactController.renderContact);

app.get('/map/:id', contactController.renderMap);

app.post("/login", async (req, res) => {
  try {
    const { loginEmail, loginPw } = req.body;
    await authen.userLogin(req, res, loginEmail, loginPw);

    res.redirect("/products");
  } catch (error) {
    res.status(401).redirect("/login?msg=Invalid Email or Password");
  }
});