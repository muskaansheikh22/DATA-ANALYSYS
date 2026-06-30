var mysql = require('mysql2');
var con = mysql.createConnection({
host: "localhost",
user: "root",
password: "info123",
database: "appon"
});

con.connect(function(err) {
if (err) throw err;
console.log("connected!");

var sql9a = "ALTER TABLE alia MODIFY id INT NOT NULL;";
con.query(sql9a, function(err, result) {
if (err) throw err;
console.log("auto_increment removed from id");

var sql9 = "ALTER TABLE alia DROP PRIMARY KEY;";
con.query(sql9, function(err, result) {
if (err) throw err;
console.log("primary key dropped");
con.end();
});
});
});
