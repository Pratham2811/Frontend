import React from "react";
const AvgAge=({users1})=>{
    console.log(users1);
    let sum=0;
    for(let i=0;i<users1.length;i++){
        sum+=users1[i].age
    }
    let Avg=users1.length>0?sum/users1.length:0;
console.log(sum);
console.log(`AVG: ${Avg} , SUM: ${sum}`);


    
    return(
        <>
           <div className="">
            <h2>Number Of Employees: {users1.length}</h2>
           <h3>Avgrage Age Of Employees: {Avg}</h3>
           </div>
        </>
    )
}
export default AvgAge