const UserModel = require("../models/userModel");
const bcrypt = require("bcrypt");
const emailValidator = require("email-validator");
const User = new UserModel();

async function registeUser(req, res) {
  //console.log(req.body);
  const email = req.body.email;
  const username = req.body.username;
  const password = req.body.password;

  if (!email || !username || !password) {
    return res.status(400).send("All fields are required!");
  }
  if (!emailValidator.validate(email)) {
    return res.status(400).send("Invalid Email");
  }
  if (password.length < 8) {
    return res
      .status(400)
      .send("Password needs to be 8 or more characters long!");
  }

  try {
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);
    const result = await User.create({
      name: username,
      email: email,
      password: hashedPassword,
    });
    console.log(result);
    res.redirect("/login");
    console.log("User created successfully");
  } catch (err) {
    console.log(err);
    res.status(400).send("This email already exisits.");
  }
}

module.exports = { registeUser };
