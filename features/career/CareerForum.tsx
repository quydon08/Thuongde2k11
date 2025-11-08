import React, { useState } from 'react';
import { useLocal } from '../../hooks/useLocal';
import { ForumTopic } from '../../types';
import { KEY } from '../../constants';
import { Section } from '../../components/Section';
import { Input } from '../../components/Input';
import { Textarea } from '../../components/Textarea';
import { Button } from '../../components/Button';
import { Pill } from '../../components/Pill';
import { ReplyBox } from '../../components/ReplyBox';

export function CareerForum() {
  const [topics, setTopics] = useLocal<ForumTopic[]>(KEY.forum, [
    { id: crypto.randomUUID(), title: "Học ngành CNTT cần những gì?", author: "Cựu học sinh", body: "Lộ trình, dự án, thực tập…", replies: [] },
  ]);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  function add() {
    if (!title.trim() || !body.trim()) return;
    setTopics([{ id: crypto.randomUUID(), title: title.trim(), author: "Bạn ẩn danh", body: body.trim(), replies: [] }, ...topics]);
    setTitle("");
    setBody("");
  }

  function reply(id: string, content: string) {
    setTopics(topics.map(x => x.id === id ? { ...x, replies: [...x.replies, { id: crypto.randomUUID(), content }] } : x));
  }

  return (
    <div className="grid gap-5">
      <Section title="Diễn đàn nghề nghiệp" desc="Hỏi – Đáp với cựu HS, người đi làm.">
        <div className="grid gap-3">
            <Input value={title} onChange={setTitle} placeholder="Tiêu đề câu hỏi" />
            <Textarea value={body} onChange={setBody} placeholder="Nội dung / bối cảnh / mục tiêu" />
            <div className="flex justify-end">
                <Button onClick={add}>Đăng câu hỏi</Button>
            </div>
        </div>
      </Section>
      <Section title="Chủ đề gần đây">
        <div className="grid gap-3">
          {topics.map(x => (
            <div key={x.id} className="p-4 rounded-2xl border border-slate-200 bg-white dark:bg-slate-800 dark:border-slate-700">
              <div className="flex items-start justify-between">
                <h3 className="font-semibold text-lg text-slate-800 dark:text-slate-200">{x.title}</h3>
                <Pill>{x.author}</Pill>
              </div>
              <p className="text-slate-700 dark:text-slate-300 mt-1 whitespace-pre-wrap">{x.body}</p>
              <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-700">
                <ReplyBox onSend={c => reply(x.id, c)} />
                <div className="mt-2 grid gap-2">
                  {x.replies.map(r => (
                    <div key={r.id} className="text-sm bg-slate-50 dark:bg-slate-700/50 rounded-xl p-3">
                      <span className="font-medium dark:text-slate-300">Trả lời:</span> {r.content}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
