import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import AppTodoHeading from "./components/AppTodoHeading";
import AddTodo from "./components/AddTodo";
import TodoItems from "./components/TodoItems";
function App() {
  const todoItems = [
    {
      name: "By Milk",
      dueDate: "2024-07-10",
    },
    {
      name: "Go for a walk",
      dueDate: "2024-07-11",
    },
    {
      name: "Read a book",
      dueDate: "2024-07-12",
    },
  ];
  return (
    <>
      <center className="todo-container">
        <div class="container text-center">
          <AppTodoHeading />
          <AddTodo />
          <TodoItems todoItems={todoItems} />
        </div>
      </center>
    </>
  );
}

export default App;
