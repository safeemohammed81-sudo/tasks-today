import React, { useState, useEffect } from 'react';
import { type Task, Priority } from '../types';

interface TaskItemProps {
  task: Task;
  onComplete: (id: string) => void;
  onDelete: (id: string) => void;
}

const PriorityBadge: React.FC<{ priority: Priority }> = ({ priority }) => {
  const priorityClasses: { [key in Priority]: string } = {
    [Priority.High]: 'bg-red-100 text-red-800',
    [Priority.Medium]: 'bg-yellow-100 text-yellow-800',
    [Priority.Low]: 'bg-green-100 text-green-800',
  };
  return (
    <span className={`px-2 py-0.5 text-xs font-semibold rounded-full ${priorityClasses[priority]}`}>
      {priority}
    </span>
  );
};

export const TaskItem: React.FC<TaskItemProps> = ({ task, onComplete, onDelete }) => {
  const [isOverdue, setIsOverdue] = useState(false);

  useEffect(() => {
    const checkOverdue = () => {
      if (Date.now() > task.dueDate) {
        setIsOverdue(true);
      } else {
        setIsOverdue(false);
      }
    };

    checkOverdue();
    const interval = setInterval(checkOverdue, 60000); // Check every minute
    return () => clearInterval(interval);
  }, [task.dueDate]);

  // For RTL, we switch border-left to border-right
  const overdueClasses = isOverdue ? 'border-r-4 border-red-500 bg-red-50' : 'border-r-4 border-slate-300';

  return (
    <li className={`p-3 rounded-lg shadow-sm transition-all duration-300 flex items-start space-x-3 ${overdueClasses} hover:shadow-md hover:scale-105`}>
      <button 
        onClick={() => onComplete(task.id)}
        className="mt-1 flex-shrink-0 w-5 h-5 border-2 border-slate-400 rounded-full cursor-pointer hover:bg-green-200 hover:border-green-500 transition-colors flex items-center justify-center group"
        aria-label="إكمال المهمة"
      >
        <i className="fas fa-check text-white text-xs opacity-0 group-hover:opacity-100"></i>
      </button>

      <div className="flex-grow">
        <p className="text-slate-800 break-words">{task.text}</p>
        <div className="flex items-center space-x-3 mt-2 text-xs text-slate-500">
          <PriorityBadge priority={task.priority} />
          {isOverdue && (
            <span className="font-bold text-red-600 flex items-center">
              <i className="fas fa-exclamation-triangle ml-1"></i> متأخرة
            </span>
          )}
          <span>تاريخ الاستحقاق: {new Date(task.dueDate).toLocaleDateString('ar-EG')}</span>
        </div>
      </div>
      
      <button 
        onClick={() => onDelete(task.id)}
        className="flex-shrink-0 text-slate-400 hover:text-red-500 transition-colors"
        aria-label="حذف المهمة"
      >
        <i className="fas fa-trash-alt"></i>
      </button>
    </li>
  );
};