import React from 'react';
import { Section } from '../../components/Section';

export function Rules() {
  return (
    <Section title="Quy tắc cộng đồng & An toàn">
      <ol className="list-decimal pl-6 text-slate-700 dark:text-slate-300 space-y-3">
        <li><strong>Tôn trọng:</strong> Không kỳ thị, không công kích cá nhân, không phán xét.</li>
        <li><strong>Bảo mật:</strong> Đăng ẩn danh tuỳ chọn; không tiết lộ thông tin riêng tư của bản thân hoặc người khác.</li>
        <li><strong>An toàn:</strong> Nội dung nhạy cảm (bạo lực, tự hại…) sẽ hiển thị cảnh báo; Ban quản trị có quyền ẩn bài.</li>
        <li><strong>Văn minh:</strong> Không spam, không quảng cáo. Tranh luận lịch sự, dựa trên dữ kiện.</li>
        <li><strong>Hỗ trợ:</strong> Hãy tìm trợ giúp chuyên môn (giáo viên, phụ huynh, chuyên gia tâm lý) khi cần. Diễn đàn chỉ mang tính hỗ trợ cộng đồng.</li>
      </ol>
    </Section>
  );
}
