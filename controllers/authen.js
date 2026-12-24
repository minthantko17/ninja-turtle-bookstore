const bcrypt = require("bcrypt");
const UserModel = require("../models/userModel");
const UserDB = new UserModel();

const userLogin = async function (req, identifier, password) {
  req.session.authenticated = false;
  if (typeof identifier !== "string" || typeof password !== "string") {
    throw new Error("Invalid credentials");
  }

  // Usernames cannot contain "@", so this is unambiguous
  const key = identifier.includes("@") ? "email" : "username";
  const [user] = await UserDB.findByKey(key, identifier.trim());

  if (!user || !(await bcrypt.compare(password, user.password))) {
    throw new Error("Invalid credentials");
  }

  // New session ID on login, to prevent session fixation
  await new Promise((resolve, reject) =>
    req.session.regenerate((err) => (err ? reject(err) : resolve()))
  );
  req.session.authenticated = true;
  req.session.userId = user.id;
  req.session.email = user.email;
};

exports.userLogin = userLogin;

module.exports.ownAccount = (req, res, next) => {
  if (String(req.session.userId) !== req.params.id) {
    return res.status(403).send("Forbidden");
  }
  next();
};


module.exports.authentication = async (req, res, next) => {
    console.log("Session in authentication: ", req.sessionID, req.session.authenticated, req.session.userId);
 
    try {
        // Check if user exists in the database
        let user = await UserDB.findById(req.session.userId);
        console.log("Authenticated user: " + user);

        if (!user) {
            console.log("User not found. Session expired.");
            req.session.destroy();
            return res.redirect("/login");
        }

        // Check if the user is authenticated
        if (!req.session.authenticated) {
            console.log("Unauthenticated access attempt.");
            return res.redirect("/login");
        }

        // User exists, and is authenticated
        next();
    } catch (err) {
        console.log(err);
        res.status(500).json({ msg: "Server error. Please reload the page later." });
    }
};