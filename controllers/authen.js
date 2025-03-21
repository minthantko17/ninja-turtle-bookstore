const bcrypt = require("bcrypt");
const UserModel = require("../models/userModel");
const UserDB = new UserModel();

const userLogin = async function (req, res, email, password) {
    // Check if user already exists
    const[oldUser] = await UserDB.findByKey('email', email);

    if (oldUser) {
        // User exists, check if password is correct
        const isPasswordCorrect = bcrypt.compareSync(password, oldUser.password);
        console.log(bcrypt.hashSync(password, 10));
        if (isPasswordCorrect) {
            // Correct password, update session
            req.session.authenticated = true;
            req.session.userId = oldUser.id;
            req.session.email = email;
            // req.session.wish = [];

            console.log("User logged in. Session ID: ", req.sessionID);
     
        } else {
            // Incorrect password
            req.session.authenticated = false;
            console.log("Incorrect password");
            throw new Error("Incorrect password");
        }
    } else {
        //User does not exist
        req.session.authenticated = false;
        console.log("Incorrect Email");
        throw new Error("User does not exist");
    }
};

exports.userLogin = userLogin;


module.exports.authentication = async (req, res, next) => {
    console.log("Session in authentication: ", req.sessionID, req.session.authenticated, req.session.userId);
 
    try {
        // Check if user exists in the database
        let user = await UserDB.findById(req.session.userId);
        console.log("Authenticated user: " + user);

        if (!user) {
            console.log("User not found. Session expired.");
            req.session.destroy();
            return res.redirect("/login?msg=Unauthorized access");
        }

        // Check if the user is authenticated
        if (!req.session.authenticated) {
            console.log("Unauthenticated access attempt.");
            return res.redirect("/login?msg=Unauthorized access");
        }

        // User exists, and is authenticated
        next();
    } catch (err) {
        console.log(err);
        res.status(500).json({ msg: "Server error. Please reload the page later." });
    }
};