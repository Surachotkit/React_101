import { useState } from "react";
import InputGroup from "./components/InputGroup";
import TodoList from "./components/TodoList";

export default function App() {
  const [todoList, setTodoList] = useState([]);

  const createTask = (task) => {
    console.log("🚀 ~ createTask ~ task:", task);
    const newTask = {
      id: crypto.randomUUID(),
      name: task,
    };
    console.log("🚀 ~ createTask ~ newTask:", newTask);
    setTodoList((prev) => [...prev, newTask]); //prev = todoList เก่า || newTask = task ใหม่
  };

  const deleteTask = (id) => {
    setTodoList((prev) => prev.filter((task) => task.id !== id)); // กรองเอา task ที่ id ไม่ตรงกับ id ที่ส่งมา => ลบ task นั้น
  };

  const updateTask = (id, editedTask) => {
    setTodoList((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, name: editedTask } : task
      )
    );
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <div className="w-full max-w-[360px] p-4 md:px-0">
        <h1 className="text-4xl font-semibold mb-2">Todo List</h1>
        <InputGroup handleSubmit={createTask} />
        <TodoList
          todoList={todoList}
          deleteTask={deleteTask}
          updateTask={updateTask}
        />
      </div>
    </div>
  );
}
