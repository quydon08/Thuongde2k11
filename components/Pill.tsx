import React from 'react';

interface PillProps {
  children: React.ReactNode;
}

export function Pill({ children }: PillProps) {
  return <span className="px-2.5 py-1 rounded-full text-xs bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300">{children}</span>;
}
