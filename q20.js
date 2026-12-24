const mysql = require('mysql');

const db = mysql.createConnection(()=>{
    "host" = "localhost",
    "username" = "root",
    "password" = "",
    "database" = "flight"
})

if(db.err){
    console.log("Connection Failed");
    return;
} else{
    
}