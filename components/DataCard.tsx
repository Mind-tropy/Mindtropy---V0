
import React from 'react';

interface DataCardProps {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}

const DataCard: React.FC<DataCardProps> = ({ title, icon, children }) => {
  return (
    <div className="bg-slate-800/50 ring-1 ring-slate-700 rounded-xl shadow-lg p-4 sm:p-6 h-[400px] flex flex-col">
      <div className="flex items-center space-x-3 mb-4">
        <div className="text-cyan-400">{icon}</div>
        <h3 className="text-lg font-semibold text-slate-200">{title}</h3>
      </div>
      <div className="flex-grow">
        {children}
      </div>
    </div>
  );
};

export default DataCard;
