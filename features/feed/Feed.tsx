import React, { useState, useMemo } from 'react';
import { useLocal } from '../../hooks/useLocal';
import { useCrisis } from '../../hooks/useCrisis';
import { FeedItem } from '../../types';
import { KEY } from '../../constants';
import { Section } from '../../components/Section';
import { Pill } from '../../components/Pill';
import { Textarea } from '../../components/Textarea';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { CrisisModal } from '../../components/CrisisModal';
import { ReplyBox } from '../../components/ReplyBox';

export function Feed() {
  const [feed, setFeed] = useLocal<FeedItem[]>(KEY.feed, []);
  const [text, setText] = useState("");
  const [tags, setTags] = useState("");
  const [showCrisis, setShowCrisis] = useState(false);
  const crisis = useCrisis(text);

  // Filter state
  const [query, setQuery] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  function post() {
    if (!text.trim()) return;
    if (crisis) setShowCrisis(true);
    const item: FeedItem = {
      id: crypto.randomUUID(),
      text: text.trim(),
      tags: tags.split(",").map(t => t.trim()).filter(Boolean),
      time: new Date().toISOString(),
      likes: 0,
      replies: [],
    };
    setFeed([item, ...feed]);
    setText("");
    setTags("");
  }

  function like(id: string) {
    setFeed(feed.map(x => (x.id === id ? { ...x, likes: x.likes + 1 } : x)));
  }

  function reply(id: string, content: string) {
    setFeed(
      feed.map(x =>
        x.id === id ? { ...x, replies: [...x.replies, { id: crypto.randomUUID(), content, time: new Date().toISOString() }] } : x
      )
    );
  }

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    const start = startDate ? new Date(startDate) : null;
    if (start) start.setHours(0, 0, 0, 0);

    const end = endDate ? new Date(endDate) : null;
    if (end) end.setHours(23, 59, 59, 999);

    return feed.filter(x => {
      const postDate = new Date(x.time);

      // Date check
      if (start && postDate < start) return false;
      if (end && postDate > end) return false;

      // Keyword check
      const hasKeyword = q ? (x.text.toLowerCase().includes(q) || x.tags.some(t => t.toLowerCase().includes(q))) : true;
      
      return hasKeyword;
    });
  }, [feed, query, startDate, endDate]);

  return (
    <div className="grid gap-5">
      <CrisisModal open={showCrisis} onClose={() => setShowCrisis(false)} />
      <Section
        title="Chia sẻ ẩn danh"
        desc="Viết điều bạn muốn nói. Tôn trọng – Không phán xét."
        right={<Pill>Ẩn danh</Pill>}
      >
        <Textarea value={text} onChange={setText} placeholder="Mình đang thấy…" />
        <div className="mt-2 grid sm:grid-cols-2 gap-3">
          <Input value={tags} onChange={setTags} placeholder="Hashtag, cách nhau bằng dấu phẩy..." />
          <div className="flex sm:justify-end">
            <Button onClick={post}>Đăng</Button>
          </div>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">Lưu ý: Nội dung nhạy cảm sẽ hiện cảnh báo hỗ trợ.</p>
      </Section>

      <Section title="Dòng chảy tâm sự" desc="Lọc và tìm kiếm các bài viết.">
        <div className="mb-4 p-4 rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800/50">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-end">
                <div>
                    <label htmlFor="keyword-search" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Từ khoá</label>
                    <Input id="keyword-search" value={query} onChange={setQuery} placeholder="Tìm theo từ khoá/hashtag" />
                </div>
                <div>
                    <label htmlFor="start-date" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Từ ngày</label>
                    <Input id="start-date" type="date" value={startDate} onChange={setStartDate} />
                </div>
                <div>
                     <label htmlFor="end-date" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Đến ngày</label>
                    <Input id="end-date" type="date" value={endDate} onChange={setEndDate} />
                </div>
            </div>
        </div>
        
        <div className="grid gap-4">
          {filtered.length === 0 && <p className="text-slate-500 dark:text-slate-400 text-sm">Chưa có bài viết phù hợp.</p>}
          {filtered.map(item => (
            <article key={item.id} className="border border-slate-200 rounded-2xl p-4 bg-white dark:bg-slate-800 dark:border-slate-700">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <img alt="avatar" src={`https://i.pravatar.cc/40?u=${item.id}`} className="w-9 h-9 rounded-full" />
                  <div>
                    <div className="font-medium text-slate-800 dark:text-slate-200">Bạn ẩn danh</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">{new Date(item.time).toLocaleString('vi-VN')}</div>
                  </div>
                </div>
                <div className="flex gap-1 flex-wrap justify-end">
                  {item.tags.map((t, i) => (
                    <Pill key={`${t}-${i}`}>#{t.replace(/^#/, "")}</Pill>
                  ))}
                </div>
              </div>
              <p className="mt-3 text-slate-800 dark:text-slate-200 whitespace-pre-wrap">{item.text}</p>
              <div className="mt-3 flex items-center gap-2">
                <button onClick={() => like(item.id)} className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 dark:text-slate-300">❤️ {item.likes}</button>
              </div>
              <div className="mt-3">
                <ReplyBox onSend={c => reply(item.id, c)} />
                <div className="mt-2 grid gap-2">
                  {item.replies.map(r => (
                    <div key={r.id} className="text-sm bg-slate-50 rounded-xl p-3 dark:bg-slate-700/50">
                      <p><span className="font-medium text-slate-800 dark:text-slate-300">Bạn bè:</span> {r.content}</p>
                      <div className="text-xs text-slate-500 dark:text-slate-400 text-right mt-1">{new Date(r.time).toLocaleString('vi-VN')}</div>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>
    </div>
  );
}