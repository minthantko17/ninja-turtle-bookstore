const express = require("express");
const bodyParser = require("body-parser");
const ejs = require("ejs");
const layout = require("express-ejs-layouts");
const app = express();
const PORT = 3000;
const userController = require("./controllers/userController");

app.use(bodyParser.urlencoded({ extended: true }));

// set the view engine to EJS
app.set("view engine", "ejs");
app.use(layout);
app.set("layout", "layout");
app.use(express.static("public"));

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

app.get("/", (req, res) => {
  res.send("Hello World");
});

//User Registration (POST)
app.post("/registration", userController.registeUser);
