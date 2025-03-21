const staffModel = require("../models/staffModel");
const Staff = new staffModel();
const bcrypt = require("bcrypt");
const session = require("express-session");
const mysqlStore = require("express-mysql-session")(session);
const options = require("../models/dbConn").dbconfig;
options.createDatabaseTable = true;
const StaffSessionStore = new mysqlStore(options);
const staffSession = session({
  key: "staff",
  secret: "sessionSecret",
  store: StaffSessionStore,
  resave: true,
  saveUninitialized: true,
  cookie: {
    maxAge: 3600000,
    sameSite: true,
    httpOnly: true,
    secure: false,
  },
});

async function getLoginPage(req, res) {
  res.locals.isStaffLogin = true;
  res.render("adminLogin", {
    layout: "adminLayout",
    headTitle: "BackOffice - Login",
    isList: false,
    errorMessage: req.query.error ? req.query.error : "",
  });
}
async function login(req, res) {
  const { loginEmail, loginPassword } = req.body;
  let errorMessage = "";
  let staff;
  try {
    staff = await Staff.findByKey("email", loginEmail);
    if (staff.length === 0) {
      errorMessage = "Invalid email or password";
      return res.redirect("/adminLogin?error=" + errorMessage);
    }
    const match = await bcrypt.compare(loginPassword, staff[0].password);
    if (!match) {
      errorMessage = "Invalid email or password";
      return res.redirect("/adminLogin?error=" + errorMessage);
    }
    req.session.staff = staff[0];
    console.log("Logged in staff idL" + req.session.staff.staff_id);
    req.session.isStaffAuthenticated = true;
    return res.redirect("/backOffice");
  } catch (err) {
    console.log(err);
    return res.status(500).send("Internal Error");
  }
}

async function logout(req, res) {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).send("Internal Error");
    }
    return res.redirect("/adminLogin");
  });
}
module.exports = {
  getLoginPage,
  login,
  staffSession,
  logout,
};
