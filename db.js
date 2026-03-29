const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "tayma", // change if needed
  database: "hospital_db",
});

db.connect((err) => {
  if (err) {
    console.log("Error:", err);
  } else {
    console.log("MySQL Connected");
  }
});

module.exports = db;