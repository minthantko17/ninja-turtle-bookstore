const mysql = require("mysql2");

let config = {
  connectionLimit: 10,
  host: "localhost",
  user: "ninjaturtle",
  password: "password",
  database: "bookstoredb",
};

exports.dbconfig = config;
exports.dbconnect = mysql.createPool(config);
