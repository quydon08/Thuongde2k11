import React from 'react';

interface SectionProps {
  title: string;
  desc?: string;
  right?: React.ReactNode;
  children: React.ReactNode;
}

export function Section({ title, desc, right, children }: SectionProps) {
  return (
    <div className="bg-white rounded-2xl shadow p-5 border border-slate-100 dark:bg-slate-800 dark:border-slate-700">
      <div className="flex items-start justify-between gap-4 mb-4">
        <div>
          <h2 className="text-xl font-semibold text-slate-800 dark:text-slate-200">{title}</h2>
          {desc && <p className="text-slate-500 text-sm mt-1 dark:text-slate-400">{desc}</p>}
        </div>
        <div className="shrink-0">{right}</div>
      </div>
      {children}
    </div>
  );
}
