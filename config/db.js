const mysql=require('mysql2')

const db=mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'',
    database:'school',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
})


// db.connect((errr)=>{
//     if(err)
//     {
//         console.log('Error connecting to database:',err)
//     }
//     else
//     {
//         console.log('Connected to database')
//     }
// })

module.exports=db

//////////////////////////
