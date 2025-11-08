import React, { useState } from 'react';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';

interface TagEditorProps {
  value: string[];
  onChange: (newValue: string[]) => void;
}

export function TagEditor({ value, onChange }: TagEditorProps) {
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
        <Input value={inputValue} onChange={setInputValue} placeholder="Thêm thẻ" />
        <Button onClick={handleAdd}>Thêm</Button>
      </div>
      <div className="mt-2 flex gap-2 flex-wrap">
        {value.map((item, index) => (
          <button key={index} onClick={() => handleRemove(index)} className="px-2.5 py-1 rounded-full bg-slate-100 text-sm hover:bg-rose-100 text-slate-700 hover:text-rose-700 dark:bg-slate-700 dark:text-slate-200 dark:hover:bg-rose-500/50 dark:hover:text-white">
            {item} &times;
          </button>
        ))}
      </div>
    </div>
  );
}
