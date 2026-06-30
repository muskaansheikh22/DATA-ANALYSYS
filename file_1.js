var mysql = require('mysql2');
var con = mysql.createConnection({
host: "localhost",
user: "root",
password: "info123"
});

con.connect(function(err) {
if (err) throw err;
console.log("connected!");
con.end();
});
