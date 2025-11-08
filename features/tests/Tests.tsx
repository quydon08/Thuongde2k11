import React, { useState } from 'react';
import { RIASEC_QUESTIONS } from '../../constants';
import { Section } from '../../components/Section';
import { Button } from '../../components/Button';

type Answers = { [key: number]: boolean };
type Score = { R: number; I: number; A: number; S: number; E: number; C: number };

export function Tests() {
  const [answers, setAnswers] = useState<Answers>({});
  const [result, setResult] = useState<{ code: string; score: Score } | null>(null);

  function submit() {
    const score: Score = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };
    Object.entries(answers).forEach(([index, value]) => {
      if (value) {
        const key = RIASEC_QUESTIONS[parseInt(index, 10)].k as keyof Score;
        score[key] += 1;
      }
    });
    const sortedCode = Object.entries(score).sort((a, b) => b[1] - a[1]).map(([k]) => k).slice(0, 3).join("");
    setResult({ code: sortedCode, score });
  }

  const suggestions: { [key: string]: string } = {
    I: "Khoa học dữ liệu, CNTT, nghiên cứu...",
    A: "Thiết kế đồ hoạ, truyền thông, UI/UX...",
    S: "Tâm lý học đường, giáo dục, y tế cộng đồng...",
    E: "Quản trị kinh doanh, khởi nghiệp, marketing...",
    R: "Kỹ thuật, cơ khí, điện tử, kiến trúc...",
    C: "Kế toán, hành chính, phân tích nghiệp vụ...",
  };

  return (
    <div className="grid gap-5">
      <Section title="Trắc nghiệm tính cách – nghề (mini)" desc="Phiên bản rút gọn RIASEC (chỉ tham khảo). Chọn những câu đúng với bạn nhất.">
        <div className="grid gap-3">
          {RIASEC_QUESTIONS.map((item, i) => (
            <label key={item.k} className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 hover:bg-slate-50 cursor-pointer dark:border-slate-700 dark:hover:bg-slate-700/50">
              <input type="checkbox" className="h-5 w-5 rounded text-sky-600 focus:ring-sky-500 border-slate-300 dark:bg-slate-700 dark:border-slate-500 dark:focus:ring-offset-slate-800" checked={!!answers[i]} onChange={e => setAnswers({ ...answers, [i]: e.target.checked })} />
              <span className="dark:text-slate-300">{item.q}</span>
            </label>
          ))}
        </div>
        <Button onClick={submit} className="mt-4">Xem gợi ý</Button>
        {result && (
          <div className="mt-4 p-4 rounded-2xl bg-sky-50 border border-sky-200 dark:bg-sky-900/50 dark:border-sky-800">
            <div className="font-semibold text-sky-800 dark:text-sky-300">Mã nổi trội của bạn: <span className="text-2xl font-bold">{result.code}</span></div>
            <p className="text-sm text-slate-700 dark:text-slate-300 mt-2">
              <strong>Gợi ý (tham khảo):</strong>
            </p>
            <ul className="list-disc pl-5 mt-1 text-slate-700 dark:text-slate-300">
                {result.code.split('').map(char => (
                    <li key={char}>{suggestions[char]}</li>
                ))}
            </ul>
          </div>
        )}
      </Section>
    </div>
  );
}
