import React, { use } from "react";
import { FaDeleteLeft } from "react-icons/fa6";
import { useContext } from "react";
import { TodoItemsContex } from "../store/todo-items-store";

export default function TodoItem({ todoName, todoDate }) {
  const { deleteItem } = useContext(TodoItemsContex);
  return (
    <div>
      <div className="row ag-row">
        <div className="col-6">{todoName}</div>
        <div className="col-4">{todoDate}</div>
        <div className="col-2">
          <button
            type="button"
            className="btn btn-danger ag-button"
            onClick={() => deleteItem(todoName)}
          >
            <FaDeleteLeft />
          </button>
        </div>
      </div>
    </div>
  );
}
