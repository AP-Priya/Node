const db1=require('../config/db1')

    const createemployee=(data,callback)=>{
           const sql=`insert into employees(name,email,department,gender,address)values('${data.name}','${data.email}', '${data.department}','${data.gender}', '${data.address}')`
           db1.query(sql,callback)
    }


    const fetch_record=(callback)=>

        {
            const sql=`select * from employees`
            db1.query(sql,callback)
        }

 const delete_record=(id,callback)=>

        {
            const sql=`delete from employees where id=${id}`
            db1.query(sql,callback)
        }


        // update
 const employee_update_data=(data,callback)=>{
    const q=`update employees set name='${data.name}',email='${data.email}',department='${data.department}',gender='${data.gender}',address='${data.address}' where id='${data.id}' `;
    db1.query(q,callback)
 }       

    module.exports={
        createemployee,
        fetch_record,
        delete_record,
        employee_update_data
    }