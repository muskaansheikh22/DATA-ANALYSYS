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

var sql6 = "alter table alia add column phone_number int;";
con.query(sql6, function(err, result) {
if (err) throw err;
console.log("new column added");
con.end();
});
});
