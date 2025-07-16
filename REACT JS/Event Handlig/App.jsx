import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import "./App.css"

import { createRoot } from "react-dom/client";
import State from "./State";
import Challenge from "./challenge";
import AvgAge from "./AvrageAge";
import LiftingStateup from "./LiftingStateup";
import { ToggleSwitch } from "./ToogleSwitch";

const AppLayout = () => {
  const users = [
    { name: "jhon", age: 29 },
    { name: "sob", age: 25 },
    { name: "rob", age: 20 },
    { name: "bob", age: 26 },
    { name: "alice", age: 88 },
    { name: "sakshi", age: 20 },
  ];

  const [userState, setUserState] = useState(users);

  console.log(`This is UserState: ${userState}`);

  const [value, setValue] = useState("");
  const [states, setStates] = useState([<>hello</>]);
  const handleEvent = (name) => {
    setStates(
      <>
        <h1>Event Is Invoked Bye the{name} </h1>
      </>
    );
  };
  const handleOnchange = (event) => {
    setValue(event.target);
  };
  const [element, SetElement] = useState(null);
  const handleChange = () => {
    SetElement("Hiii");
  };

  return (
    <>
      {/* <div className="events">
            {/**this is passing the reference of the function directly  */}
      {/* <button onClick={handleEvent}>
                Click Me
            </button>
            {states}
            <button onClick={handleEvent}>
                click me 2
            </button>
            {/**Implementing it with the fat arrow function . In this type we have to ca;l that function at that time  */}
      {/* <button onClick={()=>{/*handleEvent()}}>*/}
      {/*   click me 3
            </button>
            <input type="text" value={value} onChange={handleOnchange}></input>
            {value}

        </div>

        <Greeting onChange={handleChange} />
        {element}*/}

      {/* <input type="submit" value="Submit Form"/> */}

      <State />
      <Challenge users={users} />
      <AvgAge users1={users} />
      <LiftingStateup/>
      <ToggleSwitch/>
    </>
  );
};
const root = createRoot(document.querySelector("#root"));
root.render(<AppLayout />);
