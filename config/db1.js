const mysql=require('mysql2')


const db1=mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'',
    database:'employeee',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
})

module.exports=db1