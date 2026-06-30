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

var sql8 = "update alia set name='mamtha' where id=3;";
con.query(sql8, function(err, result) {
if (err) throw err;
console.log("record updated");
con.end();
});
});
