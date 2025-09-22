import React, { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { TaskInputForm } from './components/TaskInputForm';
import { TaskList } from './components/TaskList';
import { MotivationalModal } from './components/MotivationalModal';
import { getMotivationalQuote } from './services/geminiService';
import { type Task, TaskType, Priority } from './types';

const App: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>(() => {
    try {
      const savedTasks = localStorage.getItem('tasks');
      return savedTasks ? JSON.parse(savedTasks) : [];
    } catch (error) {
      console.error("Could not parse tasks from localStorage", error);
      return [];
    }
  });
  
  const [motivationalMessage, setMotivationalMessage] = useState<string>('');
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [isLoadingQuote, setIsLoadingQuote] = useState<boolean>(false);
  const [taskToComplete, setTaskToComplete] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const calculateDueDate = (type: TaskType, startDate: number): number => {
    const date = new Date(startDate);
    switch (type) {
      case TaskType.Daily:
        date.setDate(date.getDate() + 1);
        break;
      case TaskType.Weekly:
        date.setDate(date.getDate() + 7);
        break;
      case TaskType.Monthly:
        date.setMonth(date.getMonth() + 1);
        break;
      case TaskType.Yearly:
        date.setFullYear(date.getFullYear() + 1);
        break;
    }
    return date.getTime();
  };

  const handleAddTask = (taskData: Omit<Task, 'id' | 'createdAt' | 'dueDate'>) => {
    const now = Date.now();
    const newTask: Task = {
      ...taskData,
      id: self.crypto.randomUUID(),
      createdAt: now,
      dueDate: calculateDueDate(taskData.type, now),
    };
    setTasks(prevTasks => [...prevTasks, newTask]);
  };

  const handleCompleteTask = useCallback(async (id: string) => {
    setIsLoadingQuote(true);
    setTaskToComplete(id); // Store the id of the task to be completed
    setIsModalOpen(true);
    try {
      const quote = await getMotivationalQuote();
      setMotivationalMessage(quote);
    } catch (error) {
      console.error("Failed to get motivational quote", error);
      setMotivationalMessage("عمل رائع! كل خطوة للأمام هي انتصار.");
    } finally {
      setIsLoadingQuote(false);
    }
  }, []);

  const handleDeleteTask = (id: string) => {
    setTasks(prevTasks => prevTasks.filter(task => task.id !== id));
  };
  
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setMotivationalMessage('');
    if (taskToComplete) {
      // Remove the task after the modal is closed
      handleDeleteTask(taskToComplete);
      setTaskToComplete(null);
    }
  };

  const filterAndSortTasks = (type: TaskType) => {
    const priorityOrder = { [Priority.High]: 1, [Priority.Medium]: 2, [Priority.Low]: 3 };
    return tasks
      .filter(task => task.type === type)
      .sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 font-sans">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        <TaskInputForm onAddTask={handleAddTask} />
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <TaskList 
            title="المهام اليومية" 
            tasks={filterAndSortTasks(TaskType.Daily)}
            onCompleteTask={handleCompleteTask}
            onDeleteTask={handleDeleteTask}
          />
          <TaskList 
            title="المهام الأسبوعية" 
            tasks={filterAndSortTasks(TaskType.Weekly)}
            onCompleteTask={handleCompleteTask}
            onDeleteTask={handleDeleteTask}
          />
          <TaskList 
            title="المهام الشهرية" 
            tasks={filterAndSortTasks(TaskType.Monthly)}
            onCompleteTask={handleCompleteTask}
            onDeleteTask={handleDeleteTask}
          />
          <TaskList 
            title="المهام السنوية" 
            tasks={filterAndSortTasks(TaskType.Yearly)}
            onCompleteTask={handleCompleteTask}
            onDeleteTask={handleDeleteTask}
          />
        </div>
      </main>
      <Footer />
      <MotivationalModal 
        isOpen={isModalOpen}
        message={motivationalMessage}
        isLoading={isLoadingQuote}
        onClose={handleCloseModal}
      />
    </div>
  );
};

export default App;