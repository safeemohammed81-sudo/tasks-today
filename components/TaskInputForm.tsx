import React, { useState } from 'react';
import { type Task, TaskType, Priority } from '../types';

interface TaskInputFormProps {
  onAddTask: (task: Omit<Task, 'id' | 'createdAt' | 'dueDate'>) => void;
}

const taskTypeOptions = Object.values(TaskType);
const priorityOptions = Object.values(Priority);

export const TaskInputForm: React.FC<TaskInputFormProps> = ({ onAddTask }) => {
  const [text, setText] = useState('');
  const [type, setType] = useState<TaskType>(TaskType.Daily);
  const [priority, setPriority] = useState<Priority>(Priority.Medium);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim() === '') {
      setError('وصف المهمة لا يمكن أن يكون فارغًا.');
      return;
    }
    setError('');
    onAddTask({ text, type, priority });
    setText('');
    setType(TaskType.Daily);
    setPriority(Priority.Medium);
  };

  const priorityClasses: { [key in Priority]: string } = {
    [Priority.High]: 'bg-red-100 text-red-800 focus:ring-red-500',
    [Priority.Medium]: 'bg-yellow-100 text-yellow-800 focus:ring-yellow-500',
    [Priority.Low]: 'bg-green-100 text-green-800 focus:ring-green-500',
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="task-text" className="block text-sm font-medium text-slate-700 mb-1">مهمة جديدة</label>
          <input
            id="task-text"
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="أدخل وصف المهمة الجديدة..."
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
          />
          {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">نوع المهمة</label>
            <div className="flex flex-wrap gap-2">
              {taskTypeOptions.map((taskType) => (
                <button
                  key={taskType}
                  type="button"
                  onClick={() => setType(taskType)}
                  className={`px-3 py-1.5 text-sm font-medium rounded-full transition ${
                    type === taskType
                      ? 'bg-indigo-600 text-white shadow'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {taskType}
                </button>
              ))}
            </div>
          </div>
          
          <div>
            <label htmlFor="priority-select" className="block text-sm font-medium text-slate-700 mb-1">الأولوية</label>
            <select
              id="priority-select"
              value={priority}
              onChange={(e) => setPriority(e.target.value as Priority)}
              className={`w-full px-4 py-2 border-slate-300 rounded-lg focus:ring-2 focus:border-transparent transition ${priorityClasses[priority]}`}
            >
              {priorityOptions.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>
        </div>
        
        <button 
          type="submit"
          className="w-full bg-indigo-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-transform transform hover:scale-105"
        >
          <i className="fas fa-plus-circle ml-2"></i> إضافة مهمة
        </button>
      </form>
    </div>
  );
};