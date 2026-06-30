var mysql=require("mysql2");
var con=mysql.createConnection({
host:"localhost",
user:"root",
password:"info123",
database:"appon"
});

con.connect(function(err){
if(err) throw err;
console.log("Connected");

var sql="CREATE TABLE IF NOT EXISTS alia(id INT PRIMARY KEY,name VARCHAR(100),address VARCHAR(100))";

con.query(sql,function(err,result){
if(err) throw err;
console.log("Table created");
con.end();
});
});
