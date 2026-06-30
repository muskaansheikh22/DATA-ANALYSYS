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

var sql7 = "alter table alia drop column phone_number;";
con.query(sql7, function(err, result) {
if (err) throw err;
console.log("column dropped");
con.end();
});
});
