import React from 'react';

export function SafetyBanner() {
  return (
    <div className="rounded-2xl p-4 bg-gradient-to-r from-sky-50 to-emerald-50 border border-slate-200 dark:from-sky-900/50 dark:to-emerald-900/50 dark:border-slate-800">
      <p className="text-sm text-slate-700 dark:text-slate-300">
        <strong>Không gian an toàn:</strong> Tôn trọng – Không phán xét – Ẩn danh tuỳ chọn. Nội dung vi phạm sẽ bị ẩn.
        Nếu bạn đang gặp khủng hoảng, hãy liên hệ ngay người thân, giáo viên, hoặc đường dây hỗ trợ tâm lý tại địa phương.
      </p>
    </div>
  );
}
