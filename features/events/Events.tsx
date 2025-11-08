import React, { useState } from 'react';
import { useLocal } from '../../hooks/useLocal';
import { Event } from '../../types';
import { KEY } from '../../constants';
import { Section } from '../../components/Section';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { Pill } from '../../components/Pill';

export function Events() {
  const [events, setEvents] = useLocal<Event[]>(KEY.events, [
    { id: crypto.randomUUID(), title: "Talkshow: Chọn ngành CNTT", time: new Date().toISOString(), host: "Cựu HS", link: "#" },
  ]);
  const [title, setTitle] = useState("");
  const [time, setTime] = useState("");
  const [host, setHost] = useState("");
  const [link, setLink] = useState("");

  function add() {
    if (!title.trim()) return;
    setEvents([{ id: crypto.randomUUID(), title, time: time || new Date().toISOString(), host, link }, ...events]);
    setTitle(""); setTime(""); setHost(""); setLink("");
  }

  return (
    <div className="grid gap-5">
      <Section title="Tạo sự kiện trực tuyến">
        <div className="grid md:grid-cols-2 gap-3">
          <Input value={title} onChange={setTitle} placeholder="Tiêu đề" />
          <Input value={time} onChange={setTime} placeholder="Thời gian (VD: 2024-09-01T19:00:00)" />
          <Input value={host} onChange={setHost} placeholder="Diễn giả / Đơn vị tổ chức" />
          <Input value={link} onChange={setLink} placeholder="Link meeting (Google Meet/Zoom...)" />
        </div>
        <div className="flex justify-end mt-3">
          <Button onClick={add}>Tạo</Button>
        </div>
      </Section>
      <Section title="Sự kiện sắp tới">
        <div className="grid gap-3">
          {events.map(e => (
            <div key={e.id} className="p-4 rounded-2xl border border-slate-200 bg-white dark:bg-slate-800 dark:border-slate-700">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                <h3 className="font-semibold text-slate-800 dark:text-slate-200">{e.title}</h3>
                <Pill>{new Date(e.time).toLocaleString('vi-VN')}</Pill>
              </div>
              <div className="text-sm text-slate-700 dark:text-slate-300 mt-1">Diễn giả: {e.host || "—"}</div>
              {e.link && <a className="text-sky-700 underline text-sm dark:text-sky-400" href={e.link} target="_blank" rel="noopener noreferrer">Tham gia ngay</a>}
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
