const givePath = (req, res, next) => {
  res.locals.currentPage = req.path;
  next();
};

module.exports = { givePath };
