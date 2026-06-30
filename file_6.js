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

var sql4 = "select * from alia where id=1;";
con.query(sql4, function(err, result) {
if (err) throw err;
console.log(result);
con.end();
});
});
