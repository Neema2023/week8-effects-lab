import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

/* ============================================================
   Shared UI
   ============================================================ */
function Card({ title, description, action, children }) {
  return (
    <section className="bg-white rounded-2xl border border-gray-200 p-6">
      <div className="flex items-start justify-between gap-4 mb-4">
        <div>
          <h2 className="text-lg font-bold text-gray-900">{title}</h2>
          {description && <p className="text-sm text-gray-500 mt-1">{description}</p>}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}

/* Reusable Input that forwards ref (React 19) */
function LabeledInput({ ref, label, ...props }) {
  return (
    <label className="block">
      <span className="block text-sm font-medium text-gray-700 mb-1">{label}</span>
      <input ref={ref} {...props} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
    </label>
  );
}

/* ============================================================
   PAGE
   ============================================================ */
export default function Day4Page() {
  /* -------- 1. Focus on mount (search) -------- */
  const searchRef = useRef(null);
  useEffect(() => {
    searchRef.current?.focus();
  }, []);

  /* -------- 2. Scroll to file list -------- */
  const fileListRef = useRef(null);
  const scrollToFiles = () => fileListRef.current?.scrollIntoView({ behavior: 'smooth' });

  /* -------- 3. Measure the storage box -------- */
  const storageRef = useRef(null);
  const [measurement, setMeasurement] = useState('Not measured');
  const measure = () => {
    if (!storageRef.current) return;
    const rect = storageRef.current.getBoundingClientRect();
    setMeasurement(`${Math.round(rect.width)} × ${Math.round(rect.height)} px`);
  };

  /* -------- 4. Video preview -------- */
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const playVideo = async () => {
    try { await videoRef.current?.play(); setPlaying(true); }
    catch (e) { console.error('Playback blocked', e); }
  };
  const pauseVideo = () => { videoRef.current?.pause(); setPlaying(false); };

  /* -------- 5. Native dialog -------- */
  const dialogRef = useRef(null);
  const openDialog = () => dialogRef.current?.showModal();
  const closeDialog = () => dialogRef.current?.close();

  /* -------- 6. Stopwatch (upload timer) -------- */
  const [seconds, setSeconds] = useState(0);
  const intervalRef = useRef(null);
  const startTimer = () => {
    if (intervalRef.current !== null) return;
    intervalRef.current = setInterval(() => setSeconds(s => s + 1), 1000);
  };
  const stopTimer = () => {
    if (intervalRef.current === null) return;
    clearInterval(intervalRef.current);
    intervalRef.current = null;
  };
  const resetTimer = () => { stopTimer(); setSeconds(0); };
  useEffect(() => {
    return () => { if (intervalRef.current !== null) clearInterval(intervalRef.current); };
  }, []);

  /* -------- 7. Change highlighter (previous value) -------- */
  const [filename, setFilename] = useState('');
  const previousRef = useRef(null);
  const [lastChange, setLastChange] = useState('');
  useEffect(() => {
    if (previousRef.current !== null && previousRef.current !== filename) {
      setLastChange(`Renamed: "${previousRef.current}" → "${filename}"`);
    }
    previousRef.current = filename;
  }, [filename]);

  /* -------- 8. Reusable Input with ref (React 19) -------- */
  const shareNameRef = useRef(null);
  const focusShareName = () => shareNameRef.current?.focus();

  /* -------- 9. Callback refs for file list -------- */
  const filesRef = useRef(new Map());
  const files = [
    { id: 'a', name: 'project-brief.pdf' },
    { id: 'b', name: 'design-notes.docx' },
    { id: 'c', name: 'budget-2025.xlsx' },
  ];
  const jumpToFile = (id) => {
    filesRef.current.get(id)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* NAVBAR */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-green-600 flex items-center justify-center text-white font-extrabold text-sm">D</div>
            <span className="font-bold text-gray-900">File Manager</span>
            <span className="hidden sm:inline-block text-xs font-semibold uppercase tracking-wide text-gray-400 px-2 py-0.5 rounded bg-gray-100">Week 8</span>
          </div>
          <div className="flex items-center gap-2">
            <Link to="/" className="text-sm font-semibold text-gray-600 hover:text-green-600 px-3 py-1.5">Day 1</Link>
            <Link to="/day-2" className="text-sm font-semibold text-gray-600 hover:text-green-600 px-3 py-1.5">Day 2</Link>
            <Link to="/day-3" className="text-sm font-semibold text-gray-600 hover:text-green-600 px-3 py-1.5">Day 3</Link>
            <span className="text-sm font-bold text-green-700 bg-green-50 px-3 py-1.5 rounded-full">Day 4</span>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <header className="bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 py-10">
          <p className="text-xs font-bold uppercase tracking-widest text-green-600 mb-2">Files & Storage</p>
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900">Your workspace, at a glance.</h1>
          <p className="text-gray-600 mt-2 max-w-2xl">
            Manage documents, preview media, and share files securely.
          </p>
        </div>
      </header>

      {/* MAIN */}
      <main className="max-w-6xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-2 space-y-6">
            {/* Search (auto-focus) */}
            <Card title="Search" description="Type to filter — search is auto-focused on load.">
              <LabeledInput
                ref={searchRef}
                label="Search files"
                placeholder="Search by name..."
              />
            </Card>

            {/* Jump to files */}
            <Card title="Quick actions" description="Jump straight to your files.">
              <button
                onClick={scrollToFiles}
                className="bg-green-600 hover:bg-green-700 text-white font-bold text-sm px-4 py-2 rounded-lg"
              >
                Jump to file list ↓
              </button>
            </Card>

            {/* Storage box (measure) */}
            <Card
              title="Storage usage"
              description="Click to measure the box dimensions."
              action={
                <button onClick={measure} className="text-sm font-semibold text-green-600 hover:underline">
                  Measure
                </button>
              }
            >
              <div
                ref={storageRef}
                className="bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl p-6"
              >
                <p className="text-xs uppercase tracking-wider font-bold">Storage used</p>
                <p className="text-3xl font-extrabold mt-1">12.4 GB / 50 GB</p>
                <div className="mt-3 h-2 bg-white/30 rounded-full">
                  <div className="h-2 bg-white rounded-full" style={{ width: '25%' }} />
                </div>
              </div>
              <p className="text-sm text-gray-500 mt-3">Measured: <strong>{measurement}</strong></p>
            </Card>

            {/* Rename (previous value) */}
            <Card title="Rename file" description="Watch the log below the input.">
              <LabeledInput
                label="File name"
                value={filename}
                onChange={(e) => setFilename(e.target.value)}
                placeholder="e.g. new-name.pdf"
              />
              {lastChange && (
                <p className="mt-2 text-sm text-gray-600 bg-green-50 border border-green-200 rounded-lg px-3 py-2">
                  {lastChange}
                </p>
              )}
            </Card>

            {/* File list (callback refs) */}
            <div ref={fileListRef}>
              <Card title="Your files" description="Click a name below to scroll to its row.">
                <div className="flex flex-wrap gap-2 mb-4">
                  {files.map(f => (
                    <button
                      key={f.id}
                      onClick={() => jumpToFile(f.id)}
                      className="text-xs font-semibold bg-gray-100 hover:bg-gray-200 px-3 py-1.5 rounded-full"
                    >
                      {f.name}
                    </button>
                  ))}
                </div>
                <ul className="divide-y divide-gray-100">
                  {files.map(f => (
                    <li
                      key={f.id}
                      ref={(node) => {
                        if (!node) return;
                        filesRef.current.set(f.id, node);
                        return () => filesRef.current.delete(f.id);
                      }}
                      className="py-3 flex items-center justify-between"
                    >
                      <span className="text-sm text-gray-800">📄 {f.name}</span>
                      <button className="text-xs font-semibold text-green-600 hover:underline">Open</button>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="space-y-6">
            {/* Share dialog (native) */}
            <Card
              title="Share this file"
              description="Native modal dialog."
              action={
                <button onClick={openDialog} className="text-sm font-semibold text-green-600 hover:underline">
                  Open
                </button>
              }
            >
              <p className="text-sm text-gray-600">Share the current file with a teammate.</p>

              <dialog ref={dialogRef} className="rounded-2xl p-6 w-96 max-w-full backdrop:bg-black/40">
                <h2 className="text-lg font-bold text-gray-900 mb-2">Share file</h2>
                <p className="text-sm text-gray-600 mb-4">Invite someone to view this file.</p>
                <div className="space-y-3 mb-4">
                  <LabeledInput ref={shareNameRef} label="Recipient email" placeholder="name@example.com" />
                </div>
                <div className="flex gap-2 justify-end">
                  <button onClick={closeDialog} className="text-sm font-semibold text-gray-600 px-4 py-2 rounded-lg hover:bg-gray-100">Cancel</button>
                  <button onClick={closeDialog} className="bg-green-600 hover:bg-green-700 text-white font-bold text-sm px-4 py-2 rounded-lg">Send invite</button>
                </div>
              </dialog>
            </Card>

            {/* Focus from parent (React 19 ref) */}
            <Card
              title="Focus field"
              description="Calls focus on a reusable input from the parent."
              action={
                <button onClick={focusShareName} className="text-sm font-semibold text-green-600 hover:underline">
                  Focus
                </button>
              }
            >
              <LabeledInput ref={shareNameRef} label="Quick note" placeholder="Type here after clicking Focus" />
            </Card>

            {/* Timer (upload) */}
            <Card
              title="Upload timer"
              description="Track how long the upload takes."
              action={
                <span className="text-sm font-bold text-gray-700 tabular-nums">
                  {String(Math.floor(seconds / 60)).padStart(2, '0')}:{String(seconds % 60).padStart(2, '0')}
                </span>
              }
            >
              <div className="flex gap-2">
                <button onClick={startTimer} className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold text-sm px-3 py-2 rounded-lg">Start</button>
                <button onClick={stopTimer} className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold text-sm px-3 py-2 rounded-lg">Stop</button>
                <button onClick={resetTimer} className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold text-sm px-3 py-2 rounded-lg">Reset</button>
              </div>
            </Card>

            {/* Media preview */}
            <Card
              title="Media preview"
              description="Sample audio/video controls."
              action={
                <div className="flex gap-2">
                  <button onClick={playing ? pauseVideo : playVideo} className="text-sm font-semibold text-green-600 hover:underline">
                    {playing ? 'Pause' : 'Play'}
                  </button>
                </div>
              }
            >
              <video
                ref={videoRef}
                src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
                controls
                className="w-full rounded-lg"
                aria-label="Demo video"
              />
            </Card>
          </div>
        </div>
      </main>

      <footer className="text-center text-xs text-gray-400 py-8">
        File Manager · {new Date().getFullYear()} · Week 8 Day 4
      </footer>
    </div>
  );
}