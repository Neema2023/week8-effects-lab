import { useEffect, useState } from 'react';

export default function SavedNote() {
  const [note, setNote] = useState(() => {
    try { return localStorage.getItem('lab-note') ?? ''; } catch { return ''; }
  });
  useEffect(() => {
    try { localStorage.setItem('lab-note', note); } catch (error) { console.error('Could not save note:', error); }
  }, [note]);
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
      <h2 className="text-xl font-bold mb-2">2. Saved Note</h2>
      <p className="text-sm text-gray-500 mb-4">Write something and refresh — it will still be here.</p>
      <textarea className="mt-1 w-full border border-gray-300 p-3 rounded-lg min-h-[100px] focus:outline-none focus:ring-2 focus:ring-green-500" value={note} onChange={(e) => setNote(e.target.value)} placeholder="Type your note here..." />
      <button onClick={() => setNote('')} className="mt-3 bg-red-50 text-red-600 hover:bg-red-100 font-bold text-sm px-4 py-2 rounded-lg">Clear saved note</button>
    </div>
  );
}