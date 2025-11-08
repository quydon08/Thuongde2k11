import React, { useState } from 'react';
import { useLocal } from '../../hooks/useLocal';
import { DiaryEntry } from '../../types';
import { KEY } from '../../constants';
import { Section } from '../../components/Section';
import { Textarea } from '../../components/Textarea';
import { Button } from '../../components/Button';

export function Diary() {
  const [entries, setEntries] = useLocal<DiaryEntry[]>(KEY.diary, []);
  const [text, setText] = useState("");
  const [mood, setMood] = useState("🙂");

  function addEntry() {
    if (!text.trim()) return;
    setEntries([{ id: crypto.randomUUID(), text: text.trim(), mood, time: new Date().toISOString() }, ...entries]);
    setText("");
  }

  return (
    <div className="grid gap-5">
      <Section title="Nhật ký riêng tư" desc="Chỉ mình bạn thấy (lưu cục bộ trên máy).">
        <div className="grid gap-3">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Tâm trạng hôm nay:</label>
            <select value={mood} onChange={e => setMood(e.target.value)} className="rounded-xl border border-slate-300 p-2 outline-none focus:ring-2 focus:ring-sky-300 dark:bg-slate-800 dark:border-slate-600 dark:text-slate-200">
              {["😄", "🙂", "😐", "😕", "😢", "😤", "😴"].map(m => <option key={m}>{m}</option>)}
            </select>
          </div>
          <Textarea value={text} onChange={setText} placeholder="Hôm nay mình…" />
          <div className="flex justify-between items-center">
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">Mẹo: Viết ngắn gọn theo cấu trúc Sự kiện → Cảm xúc → Bài học nhỏ.</p>
            <Button onClick={addEntry}>Lưu</Button>
          </div>
        </div>
      </Section>

      <Section title="Bài đã lưu">
        <div className="grid gap-3">
          {entries.length === 0 && <p className="text-slate-500 dark:text-slate-400 text-sm">Chưa có nhật ký.</p>}
          {entries.map(e => (
            <div key={e.id} className="p-4 rounded-2xl border border-slate-200 bg-white dark:bg-slate-800/50 dark:border-slate-700">
              <div className="text-sm text-slate-500 dark:text-slate-400">{new Date(e.time).toLocaleString('vi-VN')} · {e.mood}</div>
              <p className="mt-1 text-slate-800 dark:text-slate-200 whitespace-pre-wrap">{e.text}</p>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
