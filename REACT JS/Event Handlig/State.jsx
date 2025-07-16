import React from "react";
import { useState } from "react";
const State = () => {
  const [update, setUpdate] = useState(0);
  const [data, setData] = useState("");
  const[inputVal,SetInputVal]=useState("")
  const handleClick = () => {
    if (update === 10) {
      setUpdate(0);
    } else {
      setUpdate(update + 1);
    }
  };
  const handleChange=(e)=>{
    setData(e.target.value)
    SetInputVal(e.target.value)
  }

  
  

  return (
    <>
      {update}
      <button onClick={handleClick}>CountDown</button>
      <input type="text" placeholder="Input Name" onChange={handleChange}></input>
      
      <input type="text"value={inputVal}></input>
    </>
  );
};
export default State;
