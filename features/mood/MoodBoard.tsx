import React from 'react';
import { useLocal } from '../../hooks/useLocal';
import { Mood } from '../../types';
import { KEY } from '../../constants';
import { Section } from '../../components/Section';

export function MoodBoard() {
  const [moods, setMoods] = useLocal<Mood[]>(KEY.mood, []);
  const palette = ["😄", "🙂", "😐", "😕", "😢", "😤", "😴"];

  function add(m: string) {
    setMoods([{ id: crypto.randomUUID(), m, t: new Date().toISOString() }, ...moods]);
  }

  return (
    <div className="grid gap-5">
      <Section title="Bảng tâm trạng" desc="Theo dõi sự thay đổi theo thời gian.">
        <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Hôm nay bạn thấy thế nào?</p>
        <div className="flex flex-wrap gap-3 p-3 bg-slate-50 dark:bg-slate-700/50 rounded-xl">
          {palette.map(x => <button key={x} onClick={() => add(x)} className="text-3xl hover:scale-125 transition-transform duration-150">{x}</button>)}
        </div>
        <div className="mt-4 grid gap-2 max-h-96 overflow-y-auto pr-2">
          {moods.length === 0 && <p className="text-sm text-slate-500 dark:text-slate-400">Chưa ghi nhận tâm trạng.</p>}
          {moods.map(x => (
            <div key={x.id} className="flex items-center gap-3 text-slate-700 dark:text-slate-300 p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700">
              <span className="text-2xl">{x.m}</span>
              <span className="text-sm">{new Date(x.t).toLocaleString('vi-VN')}</span>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
