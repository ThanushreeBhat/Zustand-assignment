"use client"
import { useState } from "react";
import useTaskStore from "../../store/taskStore";
import { useRouter } from "next/navigation";

export default function AddTask() {
  const [task, setTask] = useState("");
  const addTask = useTaskStore((state) => state.addTask);
  const router = useRouter();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!task.trim()) return;
    addTask(task);
    setTask("");
    // Optional: could navigate back to list or show toast here
    router.push("/TaskList");
  };

  return (
    <div className="flex-1 flex items-center justify-center p-6 bg-gray-50 dark:bg-black/90">
      <div className="w-full max-w-md bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-800">
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Create New Task</h2>
          <p className="text-gray-500 dark:text-gray-400 mt-2">What do you need to get done?</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="task" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Task Description
            </label>
            <input
              id="task"
              type="text"
              value={task}
              onChange={(e) => setTask(e.target.value)}
              placeholder="e.g., Review pull requests"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 outline-none placeholder-gray-400 dark:placeholder-gray-500"
              autoFocus
            />
          </div>

          <button
            type="submit"
            disabled={!task.trim()}
            className="w-full py-3 px-4 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-medium text-lg transition-all duration-200 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transform hover:-translate-y-0.5"
          >
            Add Task
          </button>
        </form>
      </div>
    </div>
  );
}