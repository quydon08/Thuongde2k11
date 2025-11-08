import React from 'react';
import { Section } from '../../components/Section';

const mentors = [
    { name: "Cô H., Tâm lý học đường", contact: "co.h@example.edu", topics: ["Căng thẳng thi cử", "Kỹ năng học"], office: "Phòng Tư vấn" },
    { name: "Anh T., Kỹ sư phần mềm", contact: "anh.t@company.com", topics: ["CNTT", "Dự án sinh viên"], office: "Online" },
    { name: "Chị M., Chuyên gia Marketing", contact: "chi.m@example.com", topics: ["Marketing", "Khởi nghiệp"], office: "Online" },
    { name: "Thầy K., Giáo viên Vật Lý", contact: "thay.k@example.edu", topics: ["Vật Lý", "Ôn thi Đại học"], office: "Phòng bộ môn Lý" },
];

export function Mentors() {
  return (
    <Section title="Danh bạ cố vấn" desc="Liên hệ khi cần hỗ trợ.">
      <div className="grid md:grid-cols-2 gap-4">
        {mentors.map((m) => (
          <div key={m.name} className="p-4 rounded-2xl border border-slate-200 bg-white shadow-sm dark:bg-slate-800 dark:border-slate-700">
            <div className="font-semibold text-slate-800 dark:text-slate-200">{m.name}</div>
            <div className="text-sm text-slate-700 dark:text-slate-300 mt-1"><strong>Chủ đề:</strong> {m.topics.join(", ")}</div>
            <div className="text-sm dark:text-slate-300"><strong>Liên hệ:</strong> <a className="text-sky-700 hover:underline dark:text-sky-400" href={`mailto:${m.contact}`}>{m.contact}</a></div>
            <div className="text-sm dark:text-slate-300"><strong>Hình thức:</strong> {m.office}</div>
            <div className="mt-3 flex gap-2">
              <button className="px-3 py-1.5 rounded-lg bg-slate-100 text-sm hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 dark:text-slate-200">Hẹn lịch</button>
              <button className="px-3 py-1.5 rounded-lg bg-slate-100 text-sm hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 dark:text-slate-200">Gửi email</button>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
