
import React, { useState } from 'react';
import { Input } from './Input';
import { Button } from './Button';

interface ReplyBoxProps {
    onSend: (content: string) => void;
}

export function ReplyBox({ onSend }: ReplyBoxProps) {
  const [value, setValue] = useState("");
  
  const handleSend = () => {
    if (value.trim()) {
        onSend(value.trim());
        setValue("");
    }
  };

  return (
    <div className="flex items-center gap-2">
      <Input value={value} onChange={setValue} placeholder="Viết lời động viên tích cực…" />
      <Button onClick={handleSend} className="bg-emerald-600 hover:bg-emerald-700">Gửi</Button>
    </div>
  );
}
