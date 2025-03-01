const getTitle = (category) => {
    switch (category) {
        case "family&children": return "Family & Children";
        case "education": return "Education";
        case "romance": return "Romance";
        case "mystery": return "Mystery";
        case "horror": return "Horror";
        case "history": return "History";
        case "health": return "Health";
        case "comedy": return "Comedy";
        case "": return "All Products";
    }
};

const selectSideMenu = (category) => {
    const selected = {};
    const keys = ["allProducts", "categories", "family&children", "education", "romance", "mystery", "horror", "history", "health", "comedy"];
    keys.forEach((key) => {
        selected[key] = key === category ? "selected" : "";
    });
    if (category === "") {
        selected.allProducts = "selected";
        selected.categories = "";
    } else {
        selected.categories = "selected";
    }
    return selected;
};


module.exports = {
    getTitle,
    selectSideMenu
};