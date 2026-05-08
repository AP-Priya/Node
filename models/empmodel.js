const db=require('../config/db');

const store_employee=(data,callback)=>{

    const q=`insert into emp(name,dept,photo)values('${data.name}','${data.dept}','${data.photo}')`
    db.query(q,callback)

}

const get_employee=(callback)=>
{
    const q=`select * from emp`
    db.query(q,callback)
}

module.exports={
    store_employee,
    get_employee
}