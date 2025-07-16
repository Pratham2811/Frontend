import React from "react";
import { useState } from "react";

const TodoForm = ({ onTaskAdded }) => {
  const [inputValue, setInputValue] = useState({});
  const handleChange = (value) => {
    let uniqueId=Math.floor(Math.random()*1000)
    setInputValue({id:uniqueId,content:value,checked:false});
  };
  const handleClick = (event) => {
    event.preventDefault();
   
    onTaskAdded(inputValue, setInputValue);
    
  };
  
  return (
    <>
    
      <section>
        <form className="flex flex-col items-center gap-4">
          <div className="flex flex-row gap-2">
            <input
              type="text"
              placeholder="Write a task..."
              id="todo-input"
              autoComplete="off"
              onChange={(event)=>{handleChange(event.target.value)}}
              value={inputValue.content}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700 placeholder-gray-400"
            />
            <button
              type="submit"
              className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded"
              onClick={handleClick}
            >
              Add Task
            </button>
          </div>
        </form>
      </section>
    </>
  );
};

export default TodoForm;
