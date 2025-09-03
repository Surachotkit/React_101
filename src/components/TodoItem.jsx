import React, { useState } from "react";
import { FaEdit } from "react-icons/fa";
import { FaTrash } from "react-icons/fa";

export default function TodoItem({ id, name, handleAction }) {

  const [isEditing, setIsEditing] = useState(false);
  const [editedTask, setEditedTask] = useState(name);

  const handleSave = () => {
    handleAction("update", id, editedTask); // ส่งค่าใหม่ไป
    setIsEditing(false); // ปิดโหมดแก้ไข
  };

  return (
    <li className="h-10 px-3 border border-gray-200 rounded flex gap-2 items-center">
      {/* appearance-none ซ่อน style checkbox เดิม */}
      <input
        type="checkbox"
        className="peer appearance-none  flex-none w-4 h-4 border border-gray-300 rounded-full checked:bg-teal-500 checked:border-transparent cursor-pointer"
      />
      {/* peer-checked:line-through --> ขีดฆ่า */}

      {isEditing ? (
        <div className="flex gap-x-2 items-center w-full">
          <input
            type="text"
            value={editedTask}
            onChange={(e) => setEditedTask(e.target.value)}
            className="text-sm h-8 border border-gray-200 px-3 rounded"
          />
          <button
            onClick={handleSave}
            className="bg-blue-500 text-white text-sm px-4 cursor-pointer ml-2"
          >
            Save
          </button>
        </div>
      ) : (
        <span className="peer-checked:line-through text-sm">{name}</span>
      )}

      <div className="flex items-center flex-none gap-x-2 pl-2 ml-auto ">
        <FaEdit
          onClick={() => setIsEditing(true)}
          size={14}
          className="ml-auto text-gray-400 cursor-pointer"
        />
        <FaTrash
          onClick={() => handleAction("delete", id)}
          size={12}
          className="text-gray-400 cursor-pointer"
        />
      </div>
    </li>
  );
}
