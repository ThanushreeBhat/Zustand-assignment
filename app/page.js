"use client";

import Link from "next/link";

export default function Home() {
  return (
    <div className="flex-1 p-8 bg-gray-50 dark:bg-black/90 min-h-screen flex items-center justify-center">
      <div className="max-w-5xl w-full">
        <h1 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-12">
          Zustand Productivity App
        </h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Add Task Card */}
          <Link 
            href="/Addtask"
            className="group p-8 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 hover:border-blue-500 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col items-center text-center"
          >
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-3">Add Task</h2>
            <p className="text-gray-500 dark:text-gray-400">
              Create a new task to add to your list.
            </p>
          </Link>

          {/* Task List Card */}
          <Link 
            href="/TaskList"
            className="group p-8 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 hover:border-indigo-500 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col items-center text-center"
          >
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-3">Task List</h2>
            <p className="text-gray-500 dark:text-gray-400">
              View, manage, and complete your tasks.
            </p>
          </Link>

          {/* Task Summary Card */}
          <Link 
            href="/TaskSummary"
            className="group p-8 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 hover:border-purple-500 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col items-center text-center"
          >
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-3">Task Summary</h2>
            <p className="text-gray-500 dark:text-gray-400">
              Check your progress and statistics.
            </p>
          </Link>

        </div>
      </div>
    </div>
  );
}