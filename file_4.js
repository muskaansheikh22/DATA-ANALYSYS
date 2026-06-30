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

var sql="INSERT INTO alia(id,name,address) VALUES (1,'sanjay','new delhi'),(2,'maya','mysore'),(3,'sanju','bangalore'),(4,'manju','mangalore')";

con.query(sql,function(err,result){
if(err) throw err;
console.log("Records inserted");
con.end();
});
});