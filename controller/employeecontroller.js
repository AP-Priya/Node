 const emp_model=require('../models/employeemodel');

 const createemployee=(req,res)=>
    {
    if(req.method === 'GET')
    {
        res.render('employee')
    }
    
        else
    {
 
    const nm=req.body.name
    const mail=req.body.email
    const dept=req.body.department
     const gen=req.body.gender
    const address=req.body.address
    const employee_data={name:nm,email:mail,department:dept,gender:gen,address:address}

    emp_model.createemployee(employee_data,(err)=>{
        if(err)
        {
            res.render('employee',{message:"Record Not Inserted "+err})
        }
        else
        {
            res.render('employee',{message:nm+ " Record Inserted Successfully"})

        }
    })
 }
}

    
 const viewemployee=(req,res)=>{
     
    emp_model.fetch_record((err,result)=>{
        if(err)
        {
           
            res.render('viewemployee',{message:"Record Not Found "+err})
        }
        else
        {
    
            console.log(result)
            res.render('viewemployee',{employees:result})
        }
    })

 }
 const deleteemployee=(req,res)=>{
    employee_id=req.params.id
    emp_model.delete_record(employee_id,(err,result)=>{

         emp_model.fetch_record((err,result)=>{
        if(err)
        {
           
            res.render('viewemployee',{message:"Record Not Found "+err})
        }
        else
        {
            res.render('viewemployee',{employees:result,message:"Record Delete Successfully"})
        }
    })

           
        })

 }


 const updateemployee=(req,res)=>{
     const employee_id=req.body.id
     const nm=req.body.name
     const mail=req.body.email
     const dept=req.body.department
     const gen=req.body.gender
     const add=req.body.address
     const data={id:employee_id,name:nm,email:mail,department:dept,gender:gen,address:add}
     emp_model.employee_update_data(data,(err)=>{
         if(err)
         {
              res.render('viewemployee',{employees: [],message: "Record Not Update" +err})
         }
         else
         {
            emp_model.fetch_record((err,result)=>{
         if(err)
         {
            
             res.render('viewemployee',{employees: [],message: "Record Not Found "+err})
         }
         else
         {
             res.render('viewemployee',{employees:result,message: "Record Updated Successfully"})
         }
     })
 }
     })
 }



 module.exports={
    createemployee,
    viewemployee,
    deleteemployee,
    updateemployee
 }