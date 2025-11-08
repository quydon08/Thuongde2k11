import React, { useState } from 'react';
import { useLocal } from '../../hooks/useLocal';
import { ProfileData } from '../../types';
import { KEY, defaultProfile } from '../../constants';
import { Section } from '../../components/Section';
import { Input } from '../../components/Input';
import { Textarea } from '../../components/Textarea';
import { Button } from '../../components/Button';
import { Pill } from '../../components/Pill';
import { TagEditor } from './TagEditor';
import { ListEditor } from './ListEditor';
import { ArrayEditor } from './ArrayEditor';

export function Profile() {
  const [profile, setProfile] = useLocal<ProfileData>(KEY.profile, defaultProfile);
  const [edit, setEdit] = useState<ProfileData>(profile);

  function save() {
    setProfile(edit);
    alert('Hồ sơ đã được lưu!');
  }

  return (
    <div className="grid gap-5">
      <Section title="Hồ sơ học tập (Portfolio)" desc="Giới thiệu ngắn, dự án, thành tích.">
        <div className="grid md:grid-cols-3 gap-6 items-start">
          <div className="md:col-span-1 grid gap-2">
            <img src={edit.avatar} alt="avatar" className="w-full aspect-square object-cover rounded-2xl border dark:border-slate-700" />
            <Input value={edit.avatar} onChange={v => setEdit({ ...edit, avatar: v })} placeholder="Link ảnh đại diện" />
          </div>
          <div className="md:col-span-2 grid gap-4">
            <div className="grid md:grid-cols-2 gap-3">
                <Input value={edit.name} onChange={v => setEdit({ ...edit, name: v })} placeholder="Họ tên" />
                <Input value={edit.grade} onChange={v => setEdit({ ...edit, grade: v })} placeholder="Khối/Lớp" />
            </div>
            <Textarea value={edit.bio} onChange={v => setEdit({ ...edit, bio: v })} placeholder="Giới thiệu ngắn" />
            <div>
              <div className="font-medium mb-1 text-slate-700 dark:text-slate-300">Sở thích</div>
              <TagEditor value={edit.interests} onChange={v => setEdit({ ...edit, interests: v })} />
            </div>
            <div>
              <div className="font-medium mb-1 text-slate-700 dark:text-slate-300">Dự án</div>
              <ArrayEditor value={edit.projects} onChange={v => setEdit({ ...edit, projects: v })} schema={["title", "link", "desc"]} />
            </div>
            <div>
              <div className="font-medium mb-1 text-slate-700 dark:text-slate-300">Thành tích</div>
              <ListEditor value={edit.achievements} onChange={v => setEdit({ ...edit, achievements: v })} />
            </div>
            <div className="flex justify-end">
                <Button onClick={save}>Lưu hồ sơ</Button>
            </div>
          </div>
        </div>
      </Section>

      <Section title="Xem trước hồ sơ">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-1">
            <img src={profile.avatar} alt="avatar" className="w-full aspect-square object-cover rounded-2xl border dark:border-slate-700" />
            <div className="mt-2 text-slate-800 dark:text-slate-200 font-semibold">{profile.name} · {profile.grade}</div>
            <div className="flex gap-2 mt-2 flex-wrap">{profile.interests.map((x, i) => <Pill key={`${x}-${i}`}>{x}</Pill>)}</div>
          </div>
          <div className="md:col-span-2 space-y-4">
            <p className="text-slate-700 dark:text-slate-300 whitespace-pre-wrap p-3 bg-slate-50 rounded-xl dark:bg-slate-800/50">{profile.bio}</p>
            <div>
              <h4 className="font-semibold text-slate-800 dark:text-slate-200">Dự án</h4>
              <ul className="list-disc pl-5 text-slate-700 dark:text-slate-300 mt-1 space-y-2">
                {profile.projects.map((p, i) => (
                  <li key={`project-${p.title}-${i}`}><span className="font-medium">{p.title}</span>{p.link && <> — <a className="text-sky-700 dark:text-sky-400 underline" href={p.link} target="_blank" rel="noopener noreferrer">Link</a></>}
                    <div className="text-sm text-slate-600 dark:text-slate-400">{p.desc}</div></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-800 dark:text-slate-200">Thành tích</h4>
              <ul className="list-disc pl-5 text-slate-700 dark:text-slate-300 mt-1">
                {profile.achievements.map((a, i) => (<li key={`achievement-${a.slice(0,10)}-${i}`}>{a}</li>))}
              </ul>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}
