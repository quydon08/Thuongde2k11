import React, { useState } from 'react';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';

// FIX: Made ArrayEditor generic to support arrays of any object type, not just objects with a string index signature.
// This resolves the type error when passing `Project[]` from `Profile.tsx`.
interface ArrayEditorProps<T extends object> {
  value: T[];
  onChange: (newValue: T[]) => void;
  schema: Array<keyof T & string>;
}

export function ArrayEditor<T extends object>({ value, onChange, schema }: ArrayEditorProps<T>) {
  const initialDraft = Object.fromEntries(schema.map(k => [k, ""])) as T;
  const [draft, setDraft] = useState<T>(initialDraft);

  const handleAdd = () => {
    const clean = Object.fromEntries(Object.entries(draft).map(([k, v]) => [k, typeof v === 'string' ? v.trim() : v]));
    if (!clean[schema[0]]) return; // require first field
    onChange([clean as T, ...value]);
    setDraft(initialDraft);
  };

  const handleRemove = (indexToRemove: number) => {
    onChange(value.filter((_, index) => index !== indexToRemove));
  };
  
  return (
    <div className="grid gap-3">
        <div className="p-3 rounded-xl border border-slate-200 bg-slate-50 grid gap-2 dark:bg-slate-800/50 dark:border-slate-700">
            {schema.map(k => (
                <Input key={k} value={(draft as any)[k] || ''} onChange={v => setDraft({ ...draft, [k]: v })} placeholder={k.charAt(0).toUpperCase() + k.slice(1)} />
            ))}
            <div className="flex justify-end">
                <Button onClick={handleAdd}>Thêm mục mới</Button>
            </div>
        </div>
      <div className="grid gap-2">
        {value.map((row, i) => (
          <div key={`row-${i}-${String((row as any)[schema[0]] ?? '')}`} className="p-3 rounded-xl border border-slate-200 dark:border-slate-700">
            {schema.map(k => (
              <div key={k} className="text-sm dark:text-slate-300"><span className="font-medium capitalize">{k}:</span> {(row as any)[k]}</div>
            ))}
            <button onClick={() => handleRemove(i)} className="mt-2 text-sm text-rose-600 dark:text-rose-500">Xoá</button>
          </div>
        ))}
      </div>
    </div>
  );
}
