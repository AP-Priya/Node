const express = require('express')
const router = express.Router() // crete a router object

// define a route for the home page

router.get('/',(req,res)=>{
    res.render('home')  // render the home.ejs file
})

router.get('/chandigarh',(req,res)=>{
    res.render('about')  // render the about.ejs file
})

router.get('/rohtak',(req,res)=>{
    res.render('contact')  // render the about.ejs file
})

module.exports = router // export the router object to be  used to main.js

