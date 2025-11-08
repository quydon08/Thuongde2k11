import React, { useState } from 'react';
import { useLocal } from '../../hooks/useLocal';
import { Reminder } from '../../types';
import { KEY } from '../../constants';
import { Section } from '../../components/Section';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';

export function Reminders() {
  const [items, setItems] = useLocal<Reminder[]>(KEY.reminders, []);
  const [text, setText] = useState("");
  
  function add() {
    if (!text.trim()) return;
    setItems([{ id: crypto.randomUUID(), t: text.trim(), done: false }, ...items]);
    setText("");
  }
  
  function toggle(id: string) {
    setItems(items.map(x => x.id === id ? { ...x, done: !x.done } : x));
  }

  return (
    <Section title="Thông báo & Nhắc nhở thân thiện">
      <div className="flex gap-2">
        <Input value={text} onChange={setText} placeholder="VD: Ôn Toán 30’ lúc 20:00" />
        <Button onClick={add}>Thêm</Button>
      </div>
      <ul className="mt-3 grid gap-2">
        {items.length === 0 && <p className="text-sm text-slate-500 dark:text-slate-400">Chưa có nhắc nhở nào.</p>}
        {items.map(x => (
          <li key={x.id} className="p-3 rounded-xl border border-slate-200 flex items-center justify-between dark:border-slate-700">
            <span className={x.done ? "line-through text-slate-400 dark:text-slate-500" : "text-slate-800 dark:text-slate-200"}>{x.t}</span>
            <button onClick={() => toggle(x.id)} className={`px-3 py-1.5 rounded-lg text-sm ${x.done ? 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 dark:text-slate-300' : 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200 dark:bg-emerald-900/50 dark:text-emerald-300 dark:hover:bg-emerald-900'}`}>{x.done ? "Hoàn tác" : "Xong"}</button>
          </li>
        ))}
      </ul>
    </Section>
  );
}
