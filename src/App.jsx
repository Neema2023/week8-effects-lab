import { useEffect, useState } from 'react';

/* ============================================================
   WIDGET 1: Title Mirror
   Syncs a controlled input with the browser tab title.
   ============================================================ */
function TitleMirror() {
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
        <input
          className="mt-1 w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Type a new tab title..."
        />
      </label>
    </div>
  );
}

/* ============================================================
   WIDGET 2: Saved Note
   Persists to localStorage with lazy initializer.
   ============================================================ */
function SavedNote() {
  const [note, setNote] = useState(() => {
    try {
      return localStorage.getItem('lab-note') ?? '';
    } catch {
      return '';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('lab-note', note);
    } catch (error) {
      console.error('Could not save note:', error);
    }
  }, [note]);

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
      <h2 className="text-xl font-bold mb-2">2. Saved Note</h2>
      <p className="text-sm text-gray-500 mb-4">Write something and refresh — it will still be here.</p>
      <label className="block">
        <span className="text-sm font-medium text-gray-700">Your note:</span>
        <textarea
          className="mt-1 w-full border border-gray-300 p-3 rounded-lg min-h-[100px] focus:outline-none focus:ring-2 focus:ring-green-500"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Type your note here..."
        />
      </label>
      <button
        onClick={() => setNote('')}
        className="mt-3 bg-red-50 text-red-600 hover:bg-red-100 font-bold text-sm px-4 py-2 rounded-lg"
      >
        Clear saved note
      </button>
    </div>
  );
}

/* ============================================================
   WIDGET 3: Live Clock (with lifecycle logs)
   ============================================================ */
function LiveClock() {
  useEffect(() => {
    console.log('🕒 LiveClock mounted — timer started');
    return () => console.log('🛑 LiveClock unmounted — timer cleaned up');
  }, []);

  const [time, setTime] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <p className="text-3xl font-extrabold text-green-600 tabular-nums">
      {time.toLocaleTimeString()}
    </p>
  );
}

/* ============================================================
   WIDGET 4: Window Width
   ============================================================ */
function WindowWidth() {
  const [width, setWidth] = useState(() => window.innerWidth);

  useEffect(() => {
    function handleResize() {
      setWidth(window.innerWidth);
    }
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
      <h2 className="text-xl font-bold mb-2">4. Window Width</h2>
      <p className="text-sm text-gray-500 mb-4">Resize your browser window to see this update live.</p>
      <p className="text-3xl font-extrabold text-green-600">{width}px</p>
    </div>
  );
}

/* ============================================================
   APP
   ============================================================ */
export default function App() {
  const [showClock, setShowClock] = useState(true);

  return (
    <main className="min-h-screen bg-gray-50 p-6 md:p-12">
      <div className="max-w-2xl mx-auto">
        <header className="mb-10">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-2">Effects Lab</h1>
          <p className="text-gray-600">
            Week 8 · Day 1 — Synchronising React with the outside world using{' '}
            <code className="bg-gray-200 px-2 py-0.5 rounded text-sm">useEffect</code>.
          </p>
        </header>

        <div className="space-y-6">
          <TitleMirror />
          <SavedNote />

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">3. Live Clock</h2>
              <button
                onClick={() => setShowClock((v) => !v)}
                className="bg-green-600 hover:bg-green-700 text-white font-bold text-sm px-4 py-2 rounded-lg"
              >
                {showClock ? 'Hide clock' : 'Show clock'}
              </button>
            </div>
            <p className="text-sm text-gray-500 mb-4">
              When hidden, the interval is cleaned up — open the console to see the log.
            </p>
            {showClock && <LiveClock />}
          </div>

          <WindowWidth />
        </div>

        <footer className="mt-16 text-center text-sm text-gray-400">
          Open the browser Console (F12) to see the effect lifecycle logs.
        </footer>
      </div>
    </main>
  );
}