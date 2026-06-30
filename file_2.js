var mysql = require('mysql2');
var con = mysql.createConnection({
host: "localhost",
user: "root",
password: "info123"
});

con.connect(function(err) {
if (err) throw err;
console.log("connected!");

con.query("CREATE DATABASE IF NOT EXISTS appon", function(err, result) {
if (err) throw err;
console.log("database created");
con.end();
});
});
