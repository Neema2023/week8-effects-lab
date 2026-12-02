import { useState } from 'react';
import { Link } from 'react-router-dom';
import TitleMirror from '../components/day1/TitleMirror';
import SavedNote from '../components/day1/SavedNote';
import LiveClock from '../components/day1/LiveClock';
import WindowWidth from '../components/day1/WindowWidth';

/* ============================================================
   REUSABLE CARD
   ============================================================ */
function EffectCard({ tag, title, subtitle, children, note }) {
  return (
    <section className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <header className="p-6 border-b border-gray-100">
        <span className="text-xs font-bold uppercase tracking-wider text-green-600 bg-green-50 px-2 py-0.5 rounded">
          {tag}
        </span>
        <h3 className="text-xl font-extrabold text-gray-900 mt-2">{title}</h3>
        <p className="text-sm text-gray-500 mt-1">{subtitle}</p>
      </header>
      <div className="p-6">{children}</div>
      {note && (
        <div className="bg-gray-50 px-6 py-4 border-t border-gray-100">
          <p className="text-sm text-gray-600">{note}</p>
        </div>
      )}
    </section>
  );
}

/* ============================================================
   PAGE
   ============================================================ */
export default function Day1Page() {
  const [showClock, setShowClock] = useState(true);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* NAVBAR */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-green-600 rounded-lg flex items-center justify-center text-white font-extrabold">
              E
            </div>
            <div>
              <p className="text-sm font-bold text-gray-900">Effects Lab</p>
              <p className="text-xs text-gray-500">Week 8 · Day 1</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-green-600 bg-green-50 px-3 py-1.5 rounded-full">
              Day 1 · Basics
            </span>
            <Link
              to="/day-2"
              className="text-sm font-semibold text-gray-600 hover:text-green-600 px-4 py-2"
            >
              Day 2 →
            </Link>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <header className="bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 py-12">
          <p className="text-sm font-bold uppercase tracking-widest text-green-600 mb-2">
            useEffect Essentials
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-3">
            Synchronise React with the World
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl">
            Learn how to connect React state to the browser tab title, localStorage,
            timers, and window events — using <code className="bg-gray-100 px-1.5 py-0.5 rounded text-sm">useEffect</code> correctly.
          </p>
        </div>
      </header>

      {/* BODY */}
      <main className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* SIDEBAR */}
          <aside className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-24">
              <h2 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-4">
                On this page
              </h2>
              <nav className="space-y-1">
                {[
                  { id: 'title', label: '1. Title Mirror' },
                  { id: 'note', label: '2. Saved Note' },
                  { id: 'clock', label: '3. Live Clock' },
                  { id: 'width', label: '4. Window Width' },
                ].map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className="block px-3 py-2 text-sm font-medium text-gray-700 hover:bg-green-50 hover:text-green-700 rounded-lg transition"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
              <div className="mt-6 pt-6 border-t border-gray-100">
                <p className="text-xs text-gray-500 mb-2">Open the Console (F12) to see effect logs.</p>
              </div>
            </div>
          </aside>

          {/* MAIN CONTENT */}
          <div className="lg:col-span-2 space-y-8">
            {/* 1. TITLE MIRROR */}
            <div id="title">
              <EffectCard
                tag="Widget 1"
                title="Title Mirror"
                subtitle="Sync the browser tab title with a text input."
                note="Type something — the tab title updates instantly. Deps: [title]"
              >
                <TitleMirror />
              </EffectCard>
            </div>

            {/* 2. SAVED NOTE */}
            <div id="note">
              <EffectCard
                tag="Widget 2"
                title="Saved Note"
                subtitle="Persist a note to localStorage so it survives page reloads."
                note="Type a note, refresh the page — it will still be here. Deps: [note]"
              >
                <SavedNote />
              </EffectCard>
            </div>

            {/* 3. LIVE CLOCK */}
            <div id="clock">
              <EffectCard
                tag="Widget 3"
                title="Live Clock"
                subtitle="A ticking clock that cleans up its interval on unmount."
                note="Toggle the clock — check the Console for the mount/unmount logs. Deps: []"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex-1 bg-gray-50 rounded-xl p-4 border border-gray-100">
                    {showClock ? <LiveClock /> : <p className="text-2xl font-bold text-gray-400">— paused —</p>}
                  </div>
                  <button
                    onClick={() => setShowClock((v) => !v)}
                    className="bg-green-600 hover:bg-green-700 text-white font-bold text-sm px-4 py-2 rounded-lg whitespace-nowrap"
                  >
                    {showClock ? 'Hide clock' : 'Show clock'}
                  </button>
                </div>
              </EffectCard>
            </div>

            {/* 4. WINDOW WIDTH */}
            <div id="width">
              <EffectCard
                tag="Widget 4"
                title="Window Width"
                subtitle="Listen to the resize event and display the current window width."
                note="Resize your browser — the number updates live. Deps: []"
              >
                <WindowWidth />
              </EffectCard>
            </div>
          </div>
        </div>
      </main>

      <footer className="text-center text-sm text-gray-400 py-8">
        Week 8 · Day 1 · Advanced Frontend Web Development
      </footer>
    </div>
  );
}