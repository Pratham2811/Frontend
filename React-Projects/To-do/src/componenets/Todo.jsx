import React, { useState } from "react";

import { IoIosCheckboxOutline } from "react-icons/io";
import "./todo.css";
import TodoForm from "./TodoForm";
import DateTimeComp from "./DateTimeComp";
import AddTask from "./AddTask";
import ClearAll from "./ClearAll";

const Todo = () => {
  const [task, setTask] = useState([]);

  const handleClick = (inputValue, setInputValue) => {
    
    const{content,id,checked}=inputValue
    if (!content) return;
    if (task.includes(content)) return;

    setTask((prev) => [...prev, inputValue]);
    setInputValue("");
  };

  const handleDeleteTask = (uniqueId) => {
    const updatedTasks = task.filter((curTask) => {
      return curTask.id != uniqueId;
    });
    setTask(updatedTasks);
  };
  const handleClearAll = () => {
    setTask([]);
  };
  console.log(task);
  const{content,id,checked}=task
  return (
    <>
      <section
        id="todo-container"
        className="flex flex-1 flex-col justify-center items-center h-screen bg-slate-950 text-slate-600 py-8"
      >
        <header className="flex justify-evenly flex-col items-center relative mb-12">
          <h1 className="hover:text-slate-400 text-2xl">Todo App</h1>
          <DateTimeComp />
        </header>

        <TodoForm onTaskAdded={handleClick} />

        {/* Tasks List */}
        <AddTask task={task} deleteFun={handleDeleteTask} />
        <ClearAll taksUpdating={handleClearAll} />
      </section>
    </>
  );
};

export default Todo;
