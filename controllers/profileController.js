const UserModel = require("../models/userModel");
const userModel = new UserModel();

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
    userModel.update(uid, data);
    res.redirect(`/profile/${uid}`);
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
    });
};

module.exports = {
    render,
    updateProfile,
};