import React from "react";
import TodoItem from "./TodoItem";

export default function TodoList({ todoList, deleteTask, updateTask }) {
  console.log("🚀 ~ TodoList ~ todoList:", todoList);

  const handleAction = (action, id, editedTask) => {
    console.log("xxxxxx 🚀 ~ handleAction ~ editedTask:", action, editedTask);
    if (action === "update") {
      updateTask(id, editedTask);
    } else {
      deleteTask(id);
    }
  };

  return (
    <ul className="mt-5 space-y-3">
      {todoList.map((todo) => (
        <TodoItem key={todo.id} {...todo} handleAction={handleAction} />
      ))}
    </ul>
  );
}
