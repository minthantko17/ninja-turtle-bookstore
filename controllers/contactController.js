const mapAPIKey = "AIzaSyCWxD1v7PpLgV7cwAvuZr5hn43ZqxHgBck";

const getMapUrls = (addresses) =>{
    const mapApiUrls = [];
    addresses.forEach((address) => {
        let url = "https://www.google.com/maps/embed/v1/place?key=" + mapAPIKey + "&q=";
        const query = address.building + "," + address.province + "," + "Thailand";
        url += query.split(" ").join("+");
        mapApiUrls.push(url);
    });
    return mapApiUrls;
}

const renderMap = (req, res) => {
    const id = req.params.id;
    const addresses = res.locals.addresses;
    const mapApiUrls = getMapUrls(addresses);
    res.redirect(mapApiUrls[id]);
}

const renderContact = (req, res) => {
    res.render('contact', { title: 'Contact' });
};

const sendEmail = (req, res, transporter) => {
    const mailOptions = {
        from: `"Support Team" ${process.env.EMAIL_USER}`,
        to: "ninjaturtlesbookstore@gmail.com",
        subject: req.body.subject,
        replyTo: req.body.email,
        text: `Message from ${req.body.name}: ${req.body.email}\n${req.body.message}`,
    };
    transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
            console.log(error);
            res.status(500).json({ message: "error" });
        } else {
            console.log("Email sent: " + info.response);
            res.status(200).json({ message: "success" });
        }
    });
}

module.exports = {
    renderContact,
    renderMap,
    sendEmail,
};