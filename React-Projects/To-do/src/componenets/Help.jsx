import React from "react";
export const Help = () => {
  return (
    <>
      <div className="">
        <p>
          Welcome to the To-Do App! This app helps you organize your tasks, set
          priorities, and track progress efficiently. Here's a quick guide to
          help you get started.
        </p>
      </div>
      <h1>Instructions to Use Todo</h1>
      <div className="">
        <ul>
          <li>
            Add Tasks: Create a new task by typing in the task name and clicking
            the "Add" button.
          </li>
          <li>
            Mark as Complete: Mark tasks as completed by clicking the checkbox
            or button next to the task.
          </li>
          <li>
            Edit Tasks: Edit a task by selecting the "Edit" option and updating
            the text.
          </li>
          <li>Delete Tasks: Remove a task by clicking the "Delete" button.</li>
          <li>Search: Use the search bar to find specific tasks.</li>
        </ul>
      </div>
    </>
  );
};
