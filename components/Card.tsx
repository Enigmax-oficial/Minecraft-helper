import React from 'react';

export const Card = ({ title, children, className = "" }: { title: string; children?: React.ReactNode; className?: string }) => (
  <div className={`bg-slate-800 border border-slate-700 rounded-xl p-6 shadow-xl ${className}`}>
    <h3 className="text-xl font-bold text-slate-100 mb-4 border-b border-slate-700 pb-2">{title}</h3>
    <div className="text-slate-300">
      {children}
    </div>
  </div>
);