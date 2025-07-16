import React, { useState } from "react";
const LiftingStateup=()=>{
    const[InputValue,setInputValue]=useState("Helloo")
    return(<>
       <InputVal InputValue={InputValue} setInputValue={setInputValue}/>
       <Display InputValue={InputValue}/>
    </>)
}
const InputVal=(props)=>{
    const{InputValue,setInputValue}=props
    console.log(InputValue);
  
    
    
    
    return(<>

    <input className="mt-32" type="text" placeholder=" input Some thing" value={InputValue} onChange={(e)=>{setInputValue(e.target.value)}}/>
    </>)
}

const Display=({InputValue,setInputValue})=>{
    return(<>
   {/*} <h1>{InputValue}</h1>  At this momrnt i have created the InputValue In the InputVal Componenet and it will not accesed in the Display componenet beacuse we can't do it so Simply we lift the state up And pas the state to both  the child*/}
   <h3>{InputValue}</h3>
    </>)
}
export default LiftingStateup 