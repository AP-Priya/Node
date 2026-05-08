 const stu_model=require('../models/studentmodel');

 const createstudent=(req,res)=>{
    if(req.method === 'GET')
        {
            res.render('student')
        }
        
            else
        {
     
        const nm=req.body.name
        const roll=req.body.roll
        const brn=req.body.branch
         
        
        const student_data={name:nm,roll:roll,branch:brn}
    
        stu_model.createstudent(student_data,(err)=>{
            if(err)
            {
                res.render('student',{message:"Record Not Inserted "+err})
            }
            else
            {
                res.render('student',{message:nm+ " Record Inserted Successfully"})
    
            }
        })
     }
    

 }

    
 const viewstudent=(req,res)=>{
     
    stu_model.fetch_record((err,result)=>{
        if(err)
        {
           
            res.render('viewstudent',{message:"Record Not Found "+err})
        }
        else
        {
    
            console.log(result)
            res.render('viewstudent',{students:result})
        }
    })

 }
 const deletestudent=(req,res)=>{
    student_id=req.params.id
    stu_model.delete_record(student_id,(err,result)=>{

         stu_model.fetch_record((err,result)=>{
        if(err)
        {
           
            res.render('viewstudent',{message:"Record Not Found "+err})
        }
        else
        {
            res.render('viewstudent',{students:result,message:"Record Delete Successfully"})
        }
    })

           
        })

 }


 const updatestudent=(req,res)=>{
    const student_id=req.body.id
    const nm=req.body.name
    const sturoll=req.body.roll
    const stubranch=req.body.branch
    const data={id:student_id,name:nm,roll:sturoll,branch:stubranch}
    stu_model.student_update_data(data,(err)=>{
        if(err)
        {
             res.render('viewstudent',{message:"Record Not Update"+err})
        }
        else
        {
           stu_model.fetch_record((err,result)=>{
        if(err)
        {
           
            res.render('viewstudent',{message:"Record Not Found "+err})
        }
        else
        {
            res.render('viewstudent',{students:result,message:"Record Update Successfully"})
        }
    })
        }
    })
}
        
    
 


//     {
//     if(req.method === 'GET')
//     {
//         res.render('student')
//     }
    
//         else
//     {
 
//     const nm=req.body.name
//     const rll=req.body.roll
//     const brn=req.body.branch
//     const student_data={name:nm,roll:rll,branch:brn}

//     stu_model.createstudent(student_data,(err)=>{
//         if(err)
//         {
//             res.render('student',{message:"Record Not Inserted "+err})
//         }
//         else
//         {
//             res.render('student',{message:nm+ " Record Inserted Successfully"})

//         }
//     })
//  }
// }

 module.exports={
    createstudent,
    viewstudent,
    deletestudent,
    updatestudent
 }