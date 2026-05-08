const express =require('express')
const app = express()
const route=require('./route')
const bodyparser=require('body-parser') // runtime form input accept 
const port=4005 // port number used to run the server

app.set('view engine', 'ejs') //set view engine to ejs

app.use('/static',express.static(__dirname+'/static')) //forword / static
app.use('/node_modules',express.static(__dirname+'/node_modules'))
app.use(bodyparser.urlencoded({extended: false}))
app.use('/', route) //forword / means Home  to page to route.js

app.listen(port,()=>{
    console.log(`server is running on port http://localhost:${port}`)
})