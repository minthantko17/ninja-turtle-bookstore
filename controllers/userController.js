const UserModel = require("../models/userModel");
const bcrypt = require("bcrypt");
const emailValidator = require("email-validator");
const User = new UserModel();

async function registeUser(req, res) {
  const { username, email, password } = req.body;
  const confirmation = req.body["re-password"];

  const fail = (error) =>
    res.status(400).render("signup", {
      title: "Sign Up",
      error,
      values: { username, email },
    });

  if (!username || !email || !password) return fail("All fields are required.");
  if (!/^[A-Za-z0-9_]{3,30}$/.test(username)) {
    return fail("Username must be 3-30 letters, numbers or underscores.");
  }
  if (!emailValidator.validate(email)) return fail("Invalid email.");
  if (password.length < 8) {
    return fail("Password must be at least 8 characters.");
  }
  if (password !== confirmation) return fail("Passwords do not match.");

  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    await User.create({
      username,
      name: username,
      email,
      password: hashedPassword,
    });
    res.redirect("/login");
  } catch (err) {
    if (err.code !== "ER_DUP_ENTRY") {
      console.log(err);
      return fail("Something went wrong. Please try again.");
    }
    return fail(
      err.sqlMessage.includes("username")
        ? "That username is already taken."
        : "That email is already registered."
    );
  }
}

module.exports = { registeUser };
