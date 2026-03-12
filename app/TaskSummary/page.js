"use client";

import useTaskStore from "../../store/taskStore";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function TaskSummary() {
  const tasks = useTaskStore((state) => state.tasks);
  
  // Hydration fix for Zustand
  const [isClient, setIsClient] = useState(false);
  useEffect(() => {
    setIsClient(true);
  }, []);

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.completed).length;
  const pendingTasks = totalTasks - completedTasks;
  const completionPercentage = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  if (!isClient) return null; // Avoid hydration mismatch

  return (
    <div className="flex-1 p-6 md:p-12 bg-gray-50 dark:bg-black/90">
      <div className="max-w-5xl mx-auto">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Productivity Dashboard</h2>
          <p className="text-gray-500 dark:text-gray-400 mt-2">Here's a breakdown of your current progress</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {/* Total Tasks Stat Card */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-100 dark:border-gray-800 shadow-sm relative overflow-hidden group hover:border-indigo-500/50 transition-colors">
            <div className="relative z-10">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Total Tasks</p>
              <h3 className="text-5xl font-bold text-gray-900 dark:text-white">{totalTasks}</h3>
            </div>
          </div>

          {/* Completed Stat Card */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-100 dark:border-gray-800 shadow-sm relative overflow-hidden group hover:border-green-500/50 transition-colors">
            <div className="relative z-10">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Completed</p>
              <h3 className="text-5xl font-bold text-green-600 dark:text-green-400">{completedTasks}</h3>
            </div>
          </div>

          {/* Pending Stat Card */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-100 dark:border-gray-800 shadow-sm relative overflow-hidden group hover:border-amber-500/50 transition-colors">
            <div className="relative z-10">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Pending</p>
              <h3 className="text-5xl font-bold text-amber-500 dark:text-amber-400">{pendingTasks}</h3>
            </div>
          </div>
        </div>

        {/* Progress Bar Section */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl p-8 border border-gray-100 dark:border-gray-800 shadow-sm mb-10">
          <div className="flex justify-between items-end mb-4">
            <div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">Overall Progress</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">Completion rate of all tasks</p>
            </div>
            <span className="text-3xl font-extrabold text-blue-600 dark:text-blue-400">{completionPercentage}%</span>
          </div>
          <div className="w-full h-4 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
            <div 
              className={`h-full rounded-full transition-all duration-1000 ease-out flex items-center justify-center ${
                completionPercentage === 100 ? 'bg-green-500' : 'bg-gradient-to-r from-blue-500 to-indigo-500'
              }`}
              style={{ width: `${completionPercentage}%` }}
            >
              {/* Optional animated shimmer effect if not 0% */}
              {completionPercentage > 0 && completionPercentage < 100 && (
                <div className="w-full h-full bg-white/20 animate-pulse"></div>
              )}
            </div>
          </div>
          {completionPercentage === 100 && totalTasks > 0 && (
            <p className="mt-4 text-sm text-green-600 dark:text-green-400 font-medium text-center animate-bounce">
              🎉 Congratulations! You have completed all your tasks.
            </p>
          )}
        </div>

        <div className="flex justify-center content-center space-x-4">
          <Link 
            href="/TaskList" 
            className="px-6 py-3 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-900 dark:text-white font-medium transition-colors"
          >
            Manage Tasks
          </Link>
          <Link 
            href="/Addtask" 
            className="px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium transition-colors shadow-sm"
          >
            Add New Task
          </Link>
        </div>
      </div>
    </div>
  );
}