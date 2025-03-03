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

module.exports = {
    renderContact,
    renderMap,
};