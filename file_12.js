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

var sql10 = "drop table alia;";
con.query(sql10, function(err, result) {
if (err) throw err;
console.log("table dropped");
con.end();
});
});
