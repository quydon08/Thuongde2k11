import React, { useState } from 'react';
import { useLocal } from '../../hooks/useLocal';
import { Group } from '../../types';
import { KEY } from '../../constants';
import { Section } from '../../components/Section';
import { Input } from '../../components/Input';
import { Textarea } from '../../components/Textarea';
import { Button } from '../../components/Button';
import { Pill } from '../../components/Pill';

export function Groups() {
  const [groups, setGroups] = useLocal<Group[]>(KEY.groups, [
    { id: crypto.randomUUID(), name: "Nhóm học Toán 12", desc: "Chia sẻ đề và lời giải.", members: 12 },
  ]);
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");

  function add() {
    if (!name.trim()) return;
    setGroups([{ id: crypto.randomUUID(), name: name.trim(), desc: desc.trim(), members: 1 }, ...groups]);
    setName("");
    setDesc("");
  }
  
  return (
    <div className="grid gap-5">
      <Section title="Tạo nhóm thảo luận">
        <div className="grid gap-3">
            <Input value={name} onChange={setName} placeholder="Tên nhóm" />
            <Textarea value={desc} onChange={setDesc} placeholder="Mô tả" />
            <div className="flex justify-end">
                <Button onClick={add}>Tạo nhóm</Button>
            </div>
        </div>
      </Section>
      <Section title="Nhóm hiện có">
        <div className="grid md:grid-cols-2 gap-4">
          {groups.map(g => (
            <div key={g.id} className="p-4 rounded-2xl border border-slate-200 bg-white shadow-sm dark:bg-slate-800 dark:border-slate-700">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-slate-800 dark:text-slate-200">{g.name}</h3>
                <Pill>{g.members} thành viên</Pill>
              </div>
              <p className="text-slate-700 dark:text-slate-300 mt-1">{g.desc}</p>
              <div className="mt-3 flex gap-2">
                <button className="px-3 py-1.5 rounded-lg bg-sky-600 text-white text-sm hover:bg-sky-700">Tham gia</button>
                <button className="px-3 py-1.5 rounded-lg bg-slate-100 text-sm hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 dark:text-slate-200">Mời bạn</button>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
