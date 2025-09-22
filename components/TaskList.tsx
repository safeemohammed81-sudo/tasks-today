import React from 'react';
import { TaskItem } from './TaskItem';
import { type Task } from '../types';

interface TaskListProps {
  title: string;
  tasks: Task[];
  onCompleteTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
}

export const TaskList: React.FC<TaskListProps> = ({ title, tasks, onCompleteTask, onDeleteTask }) => {
  return (
    <div className="bg-white/80 backdrop-blur-sm p-4 rounded-xl shadow-md flex flex-col h-full">
      <h2 className="text-xl font-bold text-slate-700 border-b-2 border-slate-200 pb-2 mb-4">{title}</h2>
      {tasks.length > 0 ? (
        <ul className="space-y-3 overflow-y-auto flex-grow">
          {tasks.map(task => (
            <TaskItem 
              key={task.id} 
              task={task} 
              onComplete={onCompleteTask}
              onDelete={onDeleteTask}
            />
          ))}
        </ul>
      ) : (
        <div className="flex-grow flex items-center justify-center">
          <p className="text-slate-500 italic">لا توجد مهام هنا. أحسنت صنعًا!</p>
        </div>
      )}
    </div>
  );
};