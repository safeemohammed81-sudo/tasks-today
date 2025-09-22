import React from 'react';

interface MotivationalModalProps {
  isOpen: boolean;
  message: string;
  isLoading: boolean;
  onClose: () => void;
}

export const MotivationalModal: React.FC<MotivationalModalProps> = ({ isOpen, message, isLoading, onClose }) => {
  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 transition-opacity duration-300"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-2xl shadow-2xl p-8 m-4 max-w-md w-full text-center transform transition-all duration-300 scale-95 hover:scale-100"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="text-5xl mb-4 text-yellow-400">
          <i className="fas fa-star"></i>
        </div>
        <h2 className="text-2xl font-bold text-slate-800 mb-4">اكتملت المهمة!</h2>
        
        {isLoading ? (
          <div className="animate-pulse space-y-2">
            <div className="h-4 bg-slate-200 rounded w-3/4 mx-auto"></div>
            <div className="h-4 bg-slate-200 rounded w-1/2 mx-auto"></div>
          </div>
        ) : (
          <p className="text-slate-600 mb-6">{message}</p>
        )}
        
        <button 
          onClick={onClose}
          className="bg-indigo-600 text-white font-bold py-2 px-6 rounded-full hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-transform transform hover:scale-110"
        >
          متابعة
        </button>
      </div>
    </div>
  );
};