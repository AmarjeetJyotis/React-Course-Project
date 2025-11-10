import React from "react";
import { FaDeleteLeft } from "react-icons/fa6";

export default function TodoItem1({ todoName, todoDate, onDeleteClick }) {
  return (
    <div>
      <div className="row ag-row">
        <div className="col-6">{todoName}</div>
        <div className="col-4">{todoDate}</div>
        <div className="col-2">
          <button
            type="button"
            className="btn btn-danger ag-button"
            onClick={() => onDeleteClick(todoName)}
          >
            <FaDeleteLeft />
          </button>
        </div>
      </div>
    </div>
  );
}
