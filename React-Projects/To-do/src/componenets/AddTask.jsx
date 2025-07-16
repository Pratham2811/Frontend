import React from "react";
import { MdDelete } from "react-icons/md";
import { MdOutlineModeEdit } from "react-icons/md";
const AddTask = ({ task, deleteFun }) => {
 const{content,id,checked}=task
  const handleDelete = (id) => {
    deleteFun(id);
  };
  return (
    <>
      <section
        id="task-container"
        className="flex flex-col items-center bg-slate-800  mt-4 p-4 rounded-lg "
      >
        {task.map((addedTask) => {
          return (
            <li
              key={id}
              className="bg-gray-700 text-white px-4 py-2 my-2 rounded  text-center flex flex-1  items-center w-full justify-between max-w-[80%]"
              id="task"
            >
              <div className="max-w-[80%] break-words overflow-wrap">
                {addedTask.content}
              </div>

              <div className="flex items-center justify-between">
                <button
                  type="delete"
                  className="shadow-2xl shadow-white px-4 hover:text-xl hover:text-red-600"
                  onClick={() => {
                    handleDelete(addedTask.id);
                  }}
                >
                  <MdDelete />
                </button>
                <button
                  type="edit"
                  className="shadow-2xl shadow-white   hover:text-xl hover:text-green-400 "
                >
                  <MdOutlineModeEdit />
                </button>
              </div>
            </li>
          );
        })}
      </section>
    </>
  );
};

export default AddTask;
