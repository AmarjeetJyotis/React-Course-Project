import React from "react";
import TodoItem from "./TodoItem";
import { TodoItemsContex } from "../store/todo-items-store";
import { useState } from "react";
import { useContext } from "react";

export default function TodoItems() {
  const { todoItems } = useContext(TodoItemsContex);

  return (
    <div className="items-center">
      {todoItems.map((item) => (
        <TodoItem key={item} todoName={item.name} todoDate={item.dueDate} />
      ))}
    </div>
  );
}
