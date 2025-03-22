const staffModel = require("../models/staffModel");
const Staff = new staffModel();

const givePath = (req, res, next) => {
  res.locals.currentPage = req.path;
  res.locals.isStaffLogin = false;
  res.locals.isStaffAuthenticated = req.session?.isStaffAuthenticated || false;

  next();
};

const staffAuthentication = async (req, res, next) => {
  console.log("Session in authentication: ", req.sessionID);

  // Check if the user is authenticated
  if (!req.session.isStaffAuthenticated) {
    console.log("Unauthenticated access attempt.");
    return res.redirect("/adminLogin?error=unauthenticated");
  }

  try {
    // Check if user exists in the database
    console.log(
      "Session staff id in Middleware: " + req.session.staff.staff_id
    );
    let staff = await Staff.findByKey("staff_id", req.session.staff.staff_id);
    console.log("Authenticated user: " + staff);

    if (!staff) {
      console.log("User not found. Session expired.");
      req.session.destroy();
      return res.redirect("/adminLogin?error=session-expired");
    }

    // User exists, proceed to the next route
    next();
  } catch (err) {
    console.log(err);
    res
      .status(500)
      .json({ msg: "Server error. Please reload the page later." });
  }
};

module.exports = {
  givePath,
  staffAuthentication,
};
