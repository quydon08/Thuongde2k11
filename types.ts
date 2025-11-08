
export interface Reply {
  id: string;
  content: string;
  time: string;
}

export interface FeedItem {
  id: string;
  text: string;
  tags: string[];
  time: string;
  likes: number;
  replies: Reply[];
}

export interface DiaryEntry {
  id: string;
  text: string;
  mood: string;
  time: string;
}

export interface Mood {
  id: string;
  m: string; // mood emoji
  t: string; // time
}

export interface ForumReply {
  id: string;
  content: string;
}

export interface ForumTopic {
  id: string;
  title: string;
  author: string;
  body: string;
  replies: ForumReply[];
}

export interface Project {
  title: string;
  link: string;
  desc: string;
}

export interface ProfileData {
  name: string;
  grade: string;
  interests: string[];
  bio: string;
  projects: Project[];
  achievements: string[];
  avatar: string;
}

export interface Group {
    id: string;
    name: string;
    desc: string;
    members: number;
}

export interface Event {
    id: string;
    title: string;
    time: string;
    host: string;
    link: string;
}

export interface Badge {
    id: string;
    name: string;
    desc: string;
}

export interface Reminder {
    id: string;
    t: string; // text
    done: boolean;
}
