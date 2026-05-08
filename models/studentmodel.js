    const db=require('../config/db')

    const createstudent=(data,callback)=>{
           const sql=`insert into students(name,roll,branch)values('${data.name}','${data.roll}', '${data.branch}')`
           db.query(sql,callback)
    }

    const fetch_record=(callback)=>

        {
            const sql=`select * from students`
            db.query(sql,callback)
        }

 const delete_record=(id,callback)=>

        {
            const sql=`delete from students where id=${id}`
            db.query(sql,callback)
        }

// update
 const student_update_data=(data,callback)=>{
    const q=`update students set name='${data.name}', roll='${data.roll}',branch='${data.branch}' where id='${data.id}'`
    db.query(q,callback)
 }       


    module.exports={
        createstudent,
        fetch_record,
        delete_record,
        student_update_data
    }