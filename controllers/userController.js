const UserModel = require("../models/userModel");
const bcrypt = require("bcrypt");
const User = new UserModel();

async function registeUser(req, res) {
  const email = req.body.email;
  const username = req.body.username;
  const password = req.body.password;

  if (email && username && password) {
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    try {
      const result = await User.create({
        name: username,
        email: email,
        password: hashedPassword,
      });
      console.log(result);
      res.redirect(200, "/");
    } catch (err) {
      console.log(err);
      res.send("This email already exisits.");
    }
  } else {
    res.send("Invalid data");
  }
}

module.exports = { registeUser };
