import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import AppTodoHeading from "./components/AppTodoHeading";
import AddTodo from "./components/AddTodo";
import TodoItem1 from "./components/TodoItem1";
import TodoItem2 from "./components/TodoItem2";

function App() {
  return (
    <>
      <center className="todo-container">
        <div class="container text-center">
          <AppTodoHeading />
          <AddTodo />
          <div className="items-center">
            <TodoItem1 />
            <TodoItem2 />
          </div>
        </div>
      </center>
    </>
  );
}

export default App;
