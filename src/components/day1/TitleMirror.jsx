import { useEffect, useState } from 'react';

export default function TitleMirror() {
  const [title, setTitle] = useState('');
  useEffect(() => {
    document.title = title.trim() || 'Effects Lab';
  }, [title]);
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
      <h2 className="text-xl font-bold mb-2">1. Title Mirror</h2>
      <p className="text-sm text-gray-500 mb-4">Type below and watch the browser tab title change.</p>
      <label className="block">
        <span className="text-sm font-medium text-gray-700">Tab title:</span>
        <input className="mt-1 w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Type a new tab title..." />
      </label>
    </div>
  );
}