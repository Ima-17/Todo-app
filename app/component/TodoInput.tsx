'use client';

import { useState } from 'react';

interface Props {
  onAdd: (text: string) => void;
}

export default function TodoInput({ onAdd }: Props) {
  const [text, setText] = useState('');

  const handleAdd = () => {
    if (text.trim() === '') return;
    onAdd(text);
    setText('');
  };

  return (
    <div className="flex gap-2 mb-4">
      <input
        type="text"
        className="border border-gray-300 rounded px-3 py-2 flex-grow bg-white"
        placeholder="Add a task..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button
        onClick={handleAdd}
        className="bg-blue-800 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        Add task
      </button>
    </div>
  );
}