
import { ProfileData } from './types';

export const KEY = {
  diary: "ss_diary",
  feed: "ss_feed",
  mood: "ss_mood",
  forum: "ss_forum",
  profile: "ss_profile",
  groups: "ss_groups",
  events: "ss_events",
  badges: "ss_badges",
  reminders: "ss_reminders",
};

export const defaultProfile: ProfileData = {
  name: "Học sinh ẩn danh",
  grade: "Lớp 12",
  interests: ["Toán", "Lập trình"],
  bio: "Mình thích chia sẻ tips học và dự án nhỏ.",
  projects: [
    { title: "Web flashcard Hóa 11", link: "", desc: "Ôn tập phản ứng" },
  ],
  achievements: ["Giải Nhì HSG Tin tỉnh"],
  avatar: "https://avatars.githubusercontent.com/u/9919?s=200&v=4",
};

export const crisisKeywords: string[] = [
  "tự tử", "tự làm đau", "chán sống", "trầm cảm nặng", "hủy hoại bản thân",
  "suicide", "kill myself", "end my life",
];

export const tabs = [
  { id: "feed", label: "Góc sả stress" },
  { id: "diary", label: "Chuyện của tôi" },
  { id: "mood", label: "Vibe của bạn" },
  { id: "career", label: "Hỏi đáp ngành" },
  { id: "tests", label: "Giải mã bản thân" },
  { id: "profile", label: "Flexx góc học tập" },
  { id: "mentors", label: "Danh bạ cố vấn" },
  { id: "groups", label: "Team cùng tiến" },
  { id: "events", label: "Event Hot" },
  { id: "rewards", label: "Thành tích" },
  { id: "reminders", label: "Bạn ơi chớ quên" },
  { id: "rules", label: "Nội quy văn minh" },
];

export const RIASEC_QUESTIONS = [
  { k: "R", q: "Mình thích lắp ráp, sửa chữa thiết bị." },
  { k: "I", q: "Mình thích giải bài toán, phân tích dữ liệu." },
  { k: "A", q: "Mình thích vẽ, viết, làm nhạc hay thiết kế." },
  { k: "S", q: "Mình thích giúp đỡ, lắng nghe người khác." },
  { k: "E", q: "Mình thích lãnh đạo, thuyết phục, tổ chức nhóm." },
  { k: "C", q: "Mình thích sắp xếp, làm việc với bảng biểu, hồ sơ." },
];
