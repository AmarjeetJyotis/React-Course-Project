import React from "react";
import TodoItem from "./TodoItem";
export default function TodoItems({ todoItems }) {
  return (
    <div className="items-center">
      {todoItems.map((item) => (
        <TodoItem key={item} todoName={item.name} todoDate={item.dueDate} />
      ))}
    </div>
  );
}
