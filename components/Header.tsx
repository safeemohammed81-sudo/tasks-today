import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto py-6 px-4 md:px-8 text-center">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-700">
          مهامك للحماية والمحافظة
        </h1>
        <p className="mt-2 text-md text-slate-500">
          إعداد مديرة المؤسسة: ندى البدني
        </p>
      </div>
    </header>
  );
};