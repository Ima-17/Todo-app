'use client';

import { useEffect, useState } from 'react';
import TodoInput from './component/TodoInput';
import { FiTrash2, FiEdit } from "react-icons/fi";

export default function Home() {
  const [tasks, setTasks] = useState<string[]>([]);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editingText, setEditingText] = useState<string>("");

  // Function to add a task
  const handleAddTask = (newTask: string) => {
    const updatedTasks = [newTask, ...tasks];
    setTasks(updatedTasks);
    localStorage.setItem('tasks', JSON.stringify(updatedTasks));
  };

  // Load saved tasks from localStorage when page loads
  useEffect(() => {
    const storedTasks = localStorage.getItem('tasks');
    if (storedTasks) {
      setTasks(JSON.parse(storedTasks));
    }
  }, []);

  const handleDeleteTask = (index: number) => {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
    localStorage.setItem('tasks', JSON.stringify(updatedTasks));
  };

   // Function to start editing a task
  const handleEditTask = (index: number) => {
    setEditingIndex(index);
    setEditingText(tasks[index]);
  };

  // Function to save edited task
  const handleSaveEdit = (index: number) => {
    const updatedTasks = [...tasks];
    updatedTasks[index] = editingText;
    setTasks(updatedTasks);
    localStorage.setItem('tasks', JSON.stringify(updatedTasks));
    setEditingIndex(null);
    setEditingText("");
  };

  return (
    <main className="max-w-xl mx-auto mt-12 p-6 bg-blue-300 rounded-2xl shadow-2xl">
      <h1 className="text-3xl font-bold mb-6 text-center">My To-Do List</h1>

      <TodoInput onAdd={handleAddTask} />

       <ul className="space-y-2">
        {tasks.map((task, index) => (
          <li
            key={index}
            className="border rounded px-3 py-2 bg-white shadow-sm flex justify-between items-center"
          >
            {editingIndex === index ? (
              <div className="flex w-full justify-between items-center gap-2">
                <input
                  type="text"
                  value={editingText}
                  onChange={(e) => setEditingText(e.target.value)}
                  className="border px-2 py-1 rounded flex-grow"
                />
                <button
                  onClick={() => handleSaveEdit(index)}
                  className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
                >
                  Save
                </button>
              </div>
            ) : (
              <>
                <span>{task}</span>
                <div className="flex space-x-3">
                  <FiEdit
                    className="w-5 h-5 text-yellow-500 cursor-pointer hover:text-yellow-600"
                    onClick={() => handleEditTask(index)}
                  />
                  <FiTrash2
                    className="w-5 h-5 text-red-500 cursor-pointer hover:text-red-600"
                    onClick={() => handleDeleteTask(index)}
                  />
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
      
    </main>
  );
}
