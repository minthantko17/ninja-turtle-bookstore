const express = require("express");
const bodyParser = require("body-parser");
const ejs = require("ejs");
const layout = require("express-ejs-layouts");
const app = express();
const PORT = 3000;
const productsController = require("./controllers/productsController");
const adminController = require("./controllers/adminControllers");
const path = require("path");
const multer = require("multer");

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
  res.render("index", { title: "Home" });
});

app.get("/backOffice", adminController.listBooks);

app.get("/BookDetail/:id", adminController.viewBookDetails);

app.post(
  "/updateBookDetail/:id",
  upload.single("image_url"),
  adminController.updateBookDetail
);
app.get("/createBook", adminController.getCreateBookPage);
app.post("/createBook", upload.single("image_url"), adminController.createBook);
app.get("/deleteBook/:id", adminController.deleteBook);

app.get("/products/:category?", async (req, res) => {
  let { category } = req.params;
  if (!category) {
    category = "";
  }
  const title = productsController.getTitle(category);
  const selected = productsController.selectSideMenu(category);
  const books = await productsController.getBooks(category);
  console.log(books);
  res.render("products", {
    title: title,
    selected: selected,
    books: books,
  });
});
