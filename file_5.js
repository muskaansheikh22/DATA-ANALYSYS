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

var sql3 = "select * from alia;";
con.query(sql3, function(err, result) {
if (err) throw err;
console.log(result);
con.end();
});
});
