const express =require('express')
const router = express.Router() // Create a route object
const studentcontroller=require('./controller/studentcontroller')
const employeecontroller=require('./controller/employeecontroller')
const empcontroller=require('./controller/empcontroller')
const multer=require('multer')


const storage=multer.diskStorage({
    destination:function(req,file,cb){
        cb(null,'static/Employee_Photos');           //upload file to static/uploads folder
    },
    filename:function(req,file,cb){
        cb(null,Date.now()+'-'+file.originalname);                  // Rename the file with current timestamp and original name.
    }
})

const upload=multer({storage:storage})
//////////////////////////////////////////////////////////////////////////////

//define a route for the home page
router.get('/',(req,res)=>{
    res.render('home') // render the home.ejs file
})

router.get('/chandigarh',(req,res)=>{
    res.render('about') // render the about.ejs file
})

//*********Student******//
router.use('/student',studentcontroller.createstudent)
router.use('/view_student',studentcontroller.viewstudent)
router.use('/delete_student/:id',studentcontroller.deletestudent)
router.use('/update_student',studentcontroller.updatestudent)

// =>
//     {

    
//     if(req.method === 'GET')
//     {
//     res.render('student') // render the student.ejs file
//     }
//     else
//     {

//     }
// })

// **********employee*******//
router.use('/employee',employeecontroller.createemployee)
router.use('/view_employee',employeecontroller.viewemployee)
router.use('/delete_employee/:id',employeecontroller.deleteemployee)
router.use('/update_employee',employeecontroller.updateemployee)
router.use('/emp',upload.single('photo'),empcontroller.createemployee)
router.use('/emp_list',empcontroller.viewemployee1)

   
 
///////******CONTACT*****///////
router.get('/contact',(req,res)=>{
    res.render('contact',{msg: null}) // render the contact.ejs file
})

router.post('/contact', (req,res)=>{
    console.log(req.body) // data check
    res.render('contact',{ msg: "Message Sent Successfully"})
})
////////////////////////////////////////////////

router.get('/factorial',(req,res)=>{
    res.render('factorial', { result: null}); // render the factorial.ejs file
})

//////////////*******multiply*********//////////////////
router.use('/find_multi',(req,res)=>{
    if(req.method === 'GET')
        {
    res.render('multiply'); // render the multiply.ejs file
    }
    else
        {
            var a=req.body.a
            var b=req.body.b
            var result=parseInt(a)*parseInt(b)
            res.render('multiply',{ans:result})
        }
})


///////*************sum.ejs + home************///////
router.get ('/sum',(req,res)=>
{
    res.render('sum')
})

router.post('/cal_sum',(req,res)=>
{
    var ist=req.body.a
    var iind= req.body.b
    var ans=parseInt(ist)+parseInt(iind)
    res.render('sum',{result : ans})

})
/////////////////**********Factorial*********/////////////////////////////

router.post("/factorial", (req,res)=>
{
    let n = parseInt(req.body.num);
    let fact = 1;

    for (let i = 1; i <= n; i++) {
        fact = fact * i;
    }
    res.render("factorial", {result:fact});
});

///////////////////////////////////////////////////

module.exports = router // export the router object to be used in main.js