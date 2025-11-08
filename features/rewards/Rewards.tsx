import React from 'react';
import { useLocal } from '../../hooks/useLocal';
import { Badge } from '../../types';
import { KEY } from '../../constants';
import { Section } from '../../components/Section';

const allBadges: Badge[] = [
    { id: "starter", name: "Người mở đường", desc: "Đăng bài đầu tiên" },
    { id: "kind-friend", name: "Bạn tốt bụng", desc: "Gửi 5 lời động viên" },
    { id: "eager-learner", name: "Ham học hỏi", desc: "Đặt 3 câu hỏi ở diễn đàn" },
];


export function Rewards() {
  const [badges, setBadges] = useLocal<Badge[]>(KEY.badges, [allBadges[0]]);
  
  function grant() {
    const nextBadge = allBadges.find(b => !badges.some(owned => owned.id === b.id));
    if (nextBadge) {
        setBadges(b => [...b, nextBadge]);
    } else {
        alert("Bạn đã sưu tầm hết huy hiệu!");
    }
  }

  return (
    <Section title="Huy hiệu – Điểm thưởng" desc="Khuyến khích tham gia tích cực.">
      <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4">
        {badges.map(b => (
          <div key={b.id} className="p-4 rounded-2xl border border-slate-200 bg-gradient-to-b from-white to-sky-50 text-center shadow-sm dark:bg-gradient-to-b dark:from-slate-800 dark:to-sky-900/50 dark:border-slate-700">
            <div className="text-4xl">🏅</div>
            <div className="font-semibold mt-2 dark:text-slate-200">{b.name}</div>
            <div className="text-sm text-slate-700 dark:text-slate-300 mt-1">{b.desc}</div>
          </div>
        ))}
      </div>
      <button onClick={grant} className="mt-4 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-sm dark:bg-slate-700 dark:hover:bg-slate-600 dark:text-slate-200">
        Giả lập: Nhận huy hiệu tiếp theo
      </button>
    </Section>
  );
}
