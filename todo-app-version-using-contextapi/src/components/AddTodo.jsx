import React from "react";
import { useState } from "react";
import { IoMdAdd } from "react-icons/io";
import { TodoItemsContex } from "../store/todo-items-store";


export default function AddTodo() {
  const { addNewItem } = React.useContext(TodoItemsContex);
  const [todoName, setTodoName] = useState("");
  const [todoDueDate, setTodoDueDate] = useState("");
  const handleNameChange = (event) => {
    setTodoName(event.target.value);
  };
  const handleDateChange = (event) => {
    setTodoDueDate(event.target.value);
  };

  const submitFormHandler = (event) => {
    event.preventDefault();
    addNewItem(todoName, todoDueDate);
    setTodoDueDate("");
    setTodoName("");
  };

  return (
    <div className="text-center">
      <form className="row ag-row" onSubmit={submitFormHandler}>
        <div className="col-6">
          <input
            type="text"
            placeholder="Add your new todo"
            value={todoName}
            onChange={handleNameChange}
          />
        </div>
        <div className="col-4">
          <input type="date" value={todoDueDate} onChange={handleDateChange} />
        </div>
        <div className="col-2">
          <button type="submit" className="btn btn-success ag-button">
            <IoMdAdd />
          </button>
        </div>
      </form>
    </div>
  );
}
