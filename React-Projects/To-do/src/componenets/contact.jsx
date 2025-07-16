import React from "react";
export const Contact =()=>{
    return(<>
         <div className=" flex flex-col h-80 w-60 border-black border-2 relative  rounded-2xl top-44 left-96 ">
            <label className="text-gray-400">Name: </label>
            <input type="text" placeholder="Your name" className="border-blue-400 border-2 mb-5"/>
            <label className="text-gray-400">Email: </label>
            <input type="email" placeholder="email" className="border-blue-400 border-2 mb-5"/>
            <input type="submit" className="text-gray-400 bg-gray-700 w-28 flex ml-16 rounded-xl"></input>
         </div>
    </>)
}