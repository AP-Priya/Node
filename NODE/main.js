const express = require('express')
const app = express()
const route = require('./route')
const port = 5000  // port no use to run  server

app.set('view engine', 'ejs')  // set veiw engine to ejs

app.use('/static', express.static(__dirname+'/static'))  // forward / staticto static folder
app.use('/node_modules',express.static(__dirname+'/node_modules'))

app.use('/',route)  // forward / means home to page to route.js

app.listen(port,()=>{
    console.log(`server is running on the port http://localhost:${port}`)
})


 


