const UserModel = require("../models/userModel");
const userModel = new UserModel();
const bcrypt = require("bcrypt");
const emailValidator = require("email-validator");

const updateProfile = async (req, res) => {
    const uid = req.params.id;
    const userData = req.body;

    const data = {
        name: userData.username,
        email: userData.email,
        phone: userData.phone,
        address: userData.address,
        first_name: userData.first_name,
        last_name: userData.last_name,
        country: userData.country,
        province: userData.province,
        district: userData.district,
        subdistrict: userData.subdistrict,
        postcode: userData.postcode,
    }
    let errorMessage = "";
    if (!emailValidator.validate(data.email)) {
        errorMessage = "Invalid email.";
    } else {
        try {
            await userModel.update(uid, data);
        } catch (err) {
            console.log(err);
            errorMessage = err.code === "ER_DUP_ENTRY"
                ? "That email is already registered."
                : "Could not save your profile. Please try again.";
        }
    }

    res.status(errorMessage ? 400 : 200).render("profile", {
        title: "Profile",
        uid: uid,
        userData: data,
        savedUserData: !errorMessage,
        errorMessage: errorMessage,
    });
}

const render = async (req, res) => {
    const uid = req.params.id;
    let userData = await userModel.findById(uid);
    if (!userData) {
        res.status(404).send("User not found");
        return;
    }
    userData = userData[0];
    res.render("profile", {
        title: "Profile",
        uid: uid,
        userData: userData,
        savedUserData: false,
        errorMessage: "",
    });
};

const changePassword = async (req, res) => {
    const uid = req.params.id;
    const { newpassword, confirmpassword, oldpassword } = req.body;
    let userData = await userModel.findById(uid);
    let password_success = false;
    let password_msg = "";
    if (!userData) {
        res.status(404).send("User not found");
        return;
    }
    userData = userData[0];
    if (newpassword !== confirmpassword) {
        password_msg = "Passwords do not match";
    } else if (newpassword.length < 9) {
        password_msg = "Password must be at least 9 characters";
    } else if (!await bcrypt.compare(oldpassword, userData.password)) {
        password_msg = "Old password is incorrect";
    } else {
        password_success = true;
        userData.password = await bcrypt.hash(newpassword, 10);
        userModel.update(uid, userData);
    }
    console.log(password_msg, password_success);
    res.json({
        uid: uid,
        password_msg: password_msg,
        password_success: password_success,
    });
};

module.exports = {
    render,
    updateProfile,
    changePassword,
};