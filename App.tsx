import React, { useState } from 'react';
import { tabs } from './constants';
import { SafetyBanner } from './components/SafetyBanner';
import {
  Feed, Diary, MoodBoard, CareerForum, Tests, Profile,
  Mentors, Groups, Events, Rewards, Reminders, Rules
} from './features';
import { useTheme } from './context/ThemeContext';

const SunIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
);

const MoonIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
    </svg>
);

export default function App() {
  const [tab, setTab] = useState("feed");
  const { theme, toggleTheme } = useTheme();

  const renderContent = () => {
    switch (tab) {
      case "feed": return <Feed />;
      case "diary": return <Diary />;
      case "mood": return <MoodBoard />;
      case "career": return <CareerForum />;
      case "tests": return <Tests />;
      case "profile": return <Profile />;
      case "mentors": return <Mentors />;
      case "groups": return <Groups />;
      case "events": return <Events />;
      case "rewards": return <Rewards />;
      case "reminders": return <Reminders />;
      case "rules": return <Rules />;
      default: return <Feed />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200">
      <header className="sticky top-0 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl grid place-items-center bg-sky-600 text-white text-xl shadow-md">☺</div>
            <div>
              <div className="font-bold text-slate-800 dark:text-slate-200">SafeSpace</div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Không gian an toàn cho học sinh</div>
            </div>
          </div>
           <div className="flex items-center gap-2">
            <nav className="hidden md:flex items-center gap-1">
                {tabs.map(t => (
                <button key={t.id} onClick={() => setTab(t.id)}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors duration-200 ${tab === t.id ? 'bg-sky-600 text-white' : 'hover:bg-slate-100 text-slate-700 dark:hover:bg-slate-800 dark:text-slate-300'}`}>{t.label}</button>
                ))}
            </nav>
            <button
                onClick={toggleTheme}
                className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                aria-label="Toggle dark mode"
            >
                {theme === 'light' ? <MoonIcon /> : <SunIcon />}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6 grid gap-6">
        <SafetyBanner />
        <div className="md:hidden">
          <select value={tab} onChange={e => setTab(e.target.value)} className="w-full rounded-xl border border-slate-300 p-3 shadow-sm dark:bg-slate-800 dark:border-slate-700 dark:text-white">
            {tabs.map(t => <option key={t.id} value={t.id}>{t.label}</option>)}
          </select>
        </div>
        {renderContent()}
      </main>

      <footer className="mt-10 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-6xl mx-auto px-4 py-6 text-center text-xs text-slate-500 dark:text-slate-400">
          © {new Date().getFullYear()} SafeSpace (MVP nội bộ). Dữ liệu lưu cục bộ (localStorage). Không thay thế tư vấn y tế/chuyên môn.
        </div>
      </footer>
    </div>
  );
}
