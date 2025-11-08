import React, { useState } from 'react';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';

interface ListEditorProps {
  value: string[];
  onChange: (newValue: string[]) => void;
}

export function ListEditor({ value, onChange }: ListEditorProps) {
  const [inputValue, setInputValue] = useState("");

  const handleAdd = () => {
    if (!inputValue.trim()) return;
    onChange([...value, inputValue.trim()]);
    setInputValue("");
  };

  const handleRemove = (indexToRemove: number) => {
    onChange(value.filter((_, index) => index !== indexToRemove));
  };

  return (
    <div>
      <div className="flex gap-2">
        <Input value={inputValue} onChange={setInputValue} placeholder="Mục mới" />
        <Button onClick={handleAdd}>Thêm</Button>
      </div>
      <ul className="list-disc pl-5 mt-2 text-slate-700 dark:text-slate-300 space-y-1">
        {value.map((item, index) => (
          <li key={`${item.slice(0, 10)}-${index}`} className="flex items-center justify-between gap-2 group">
            <span>{item}</span>
            <button onClick={() => handleRemove(index)} className="text-sm text-rose-600 dark:text-rose-500 opacity-0 group-hover:opacity-100 transition-opacity">Xoá</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
