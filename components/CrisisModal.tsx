import React from 'react';

interface CrisisModalProps {
  open: boolean;
  onClose: () => void;
}

export function CrisisModal({ open, onClose }: CrisisModalProps) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4">
      <div className="bg-white dark:bg-slate-800 rounded-2xl max-w-lg w-full p-6 shadow-xl">
        <h3 className="text-lg font-semibold text-rose-700 dark:text-rose-400">Dấu hiệu khủng hoảng được phát hiện</h3>
        <p className="text-slate-700 dark:text-slate-300 mt-2 text-sm leading-relaxed">
          Mình rất tiếc vì bạn đang trải qua cảm xúc nặng nề. Hãy nói chuyện với người tin cậy
          (gia đình, giáo viên, bạn thân). Nếu thấy nguy cấp, gọi <strong>115</strong> hoặc liên hệ trung tâm tư vấn tâm lý tại địa phương.
        </p>
        <ul className="mt-3 text-sm text-slate-700 dark:text-slate-300 list-disc pl-5">
          <li>Giáo viên chủ nhiệm / Tổ tư vấn tâm lý trường.</li>
          <li>Đường dây nóng Bệnh viện Tâm thần địa phương.</li>
          <li>Bạn có thể chuyển bài viết sang <em>riêng tư</em> trong Nhật ký.</li>
        </ul>
        <div className="mt-4 flex justify-end gap-2">
          <button onClick={onClose} className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-600">Đã hiểu</button>
        </div>
      </div>
    </div>
  );
}
