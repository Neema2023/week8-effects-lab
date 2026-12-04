import { useState } from 'react';
import { Link } from 'react-router-dom';
import TitleMirror from '../components/day1/TitleMirror';
import SavedNote from '../components/day1/SavedNote';
import LiveClock from '../components/day1/LiveClock';
import WindowWidth from '../components/day1/WindowWidth';

/* Reusable card */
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

export default function Day1Page() {
  const [showClock, setShowClock] = useState(true);

  return (
    <div className="min-h-screen bg-gray-100">
      {/* NAVBAR */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-green-600 flex items-center justify-center text-white font-extrabold text-sm">
              F
            </div>
            <span className="font-bold text-gray-900">Focus Board</span>
            <span className="hidden sm:inline-block text-xs font-semibold uppercase tracking-wide text-gray-400 px-2 py-0.5 rounded bg-gray-100">
              Week 8
            </span>
          </div>
          <div className="flex items-center gap-2">
  <span className="text-sm font-bold text-green-700 bg-green-50 px-3 py-1.5 rounded-full">Day 1</span>
  <Link to="/day-2" className="text-sm font-semibold text-gray-600 hover:text-green-600 px-3 py-1.5">Day 2</Link>
  <Link to="/day-3" className="text-sm font-semibold text-gray-600 hover:text-green-600 px-3 py-1.5">Day 3</Link>
  <Link to="/day-4" className="text-sm font-semibold text-gray-600 hover:text-green-600 px-3 py-1.5">Day 4</Link>
</div>
        </div>
      </nav>

      {/* HERO */}
      <header className="bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 py-10">
          <p className="text-xs font-bold uppercase tracking-widest text-green-600 mb-2">Personal Workspace</p>
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900">Your focus, in one place.</h1>
          <p className="text-gray-600 mt-2 max-w-2xl">
            Stay on track with a live clock, a saved note, and a quick way to set your tab title.
          </p>
        </div>
      </header>

      {/* BODY */}
      <main className="max-w-6xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* LEFT: main column */}
          <div className="lg:col-span-2 space-y-6">
            <Card
              title="What are you working on?"
              description="This becomes your browser tab title."
            >
              <TitleMirror />
            </Card>

            <Card
              title="Notes"
              description="Saved automatically to this browser."
            >
              <SavedNote />
            </Card>
          </div>

          {/* RIGHT: side column */}
          <div className="space-y-6">
            <Card
              title="Clock"
              description="Live time while you work."
              action={
                <button
                  onClick={() => setShowClock((v) => !v)}
                  className="text-sm font-semibold text-green-600 hover:text-green-700"
                >
                  {showClock ? 'Pause' : 'Resume'}
                </button>
              }
            >
              <div className="text-center py-4">
                {showClock ? (
                  <LiveClock />
                ) : (
                  <p className="text-3xl font-extrabold text-gray-300">— paused —</p>
                )}
              </div>
            </Card>

            <Card
              title="Viewport"
              description="Current window size."
            >
              <WindowWidth />
            </Card>
          </div>
        </div>
      </main>

      <footer className="text-center text-xs text-gray-400 py-8">
        Focus Board · {new Date().getFullYear()} · Week 8 Day 1
      </footer>
    </div>
  );
}