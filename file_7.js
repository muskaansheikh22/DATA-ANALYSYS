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

var sql5 = "delete from alia where id=2;";
con.query(sql5, function(err, result) {
if (err) throw err;
console.log("record deleted", result);
con.end();
});
});
