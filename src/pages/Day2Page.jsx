import { useState } from 'react';
import { Link } from 'react-router-dom';
import VersionToggle from '../components/day2/VersionToggle';
import IntervalLeakBroken from '../components/day2/IntervalLeakBroken';
import IntervalLeakFixed from '../components/day2/IntervalLeakFixed';
import RaceConditionBroken from '../components/day2/RaceConditionBroken';
import RaceConditionFixed from '../components/day2/RaceConditionFixed';
import ListenerLeakBroken from '../components/day2/ListenerLeakBroken';
import ListenerLeakFixed from '../components/day2/ListenerLeakFixed';
import StaleClosureBroken from '../components/day2/StaleClosureBroken';
import StaleClosureFixed from '../components/day2/StaleClosureFixed';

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

export default function Day2Page() {
  const [intervalFixed, setIntervalFixed] = useState(false);
  const [listenerFixed, setListenerFixed] = useState(false);
  const [staleFixed, setStaleFixed] = useState(false);
  const [raceFixed, setRaceFixed] = useState(false);
  const [showBrokenInterval, setShowBrokenInterval] = useState(true);
  const [showFixedInterval, setShowFixedInterval] = useState(true);
  const [showBrokenListener, setShowBrokenListener] = useState(true);
  const [showFixedListener, setShowFixedListener] = useState(true);
  const [userId, setUserId] = useState(1);

  return (
    <div className="min-h-screen bg-gray-100">
      {/* NAVBAR */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-green-600 flex items-center justify-center text-white font-extrabold text-sm">
              S
            </div>
            <span className="font-bold text-gray-900">Stability Console</span>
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
          <p className="text-xs font-bold uppercase tracking-widest text-green-600 mb-2">Runtime Inspector</p>
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900">Find the leaks before your users do.</h1>
          <p className="text-gray-600 mt-2 max-w-2xl">
            Switch each module between <strong>Leaky</strong> and <strong>Fixed</strong> to see the difference in memory, requests, and closures.
          </p>
        </div>
      </header>

      {/* BODY */}
      <main className="max-w-6xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* SIDEBAR */}
          <aside className="lg:col-span-1">
            <div className="bg-white rounded-2xl border border-gray-200 p-5 sticky top-24">
              <h2 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-3">Modules</h2>
              <nav className="space-y-1">
                {[
                  { id: 'interval', label: 'Live counter' },
                  { id: 'race', label: 'User lookup' },
                  { id: 'listener', label: 'Viewport watch' },
                  { id: 'stale', label: 'Ticker log' },
                ].map((item) => (
                  <a key={item.id} href={`#${item.id}`} className="block px-3 py-2 text-sm font-medium text-gray-700 hover:bg-green-50 hover:text-green-700 rounded-lg transition">
                    {item.label}
                  </a>
                ))}
              </nav>
              <div className="mt-5 pt-5 border-t border-gray-100">
                <p className="text-xs text-gray-500">Open DevTools (F12) to inspect live logs.</p>
              </div>
            </div>
          </aside>

          {/* MODULES */}
          <div className="lg:col-span-2 space-y-6">
            {/* Live counter */}
            <div id="interval">
              <Card
                title="Live counter"
                description="A background ticker for live dashboards."
                action={<VersionToggle isFixed={intervalFixed} onChange={setIntervalFixed} />}
              >
                <div className={`p-5 rounded-xl ${intervalFixed ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
                  <div className="text-4xl font-extrabold mb-4">
                    {intervalFixed ? <IntervalLeakFixed /> : <IntervalLeakBroken />}
                  </div>
                  <button
                    onClick={() => intervalFixed ? setShowFixedInterval(v => !v) : setShowBrokenInterval(v => !v)}
                    className={`text-sm font-bold px-4 py-2 rounded-lg text-white ${intervalFixed ? 'bg-green-600 hover:bg-green-700' : 'bg-red-600 hover:bg-red-700'}`}
                  >
                    {(intervalFixed ? showFixedInterval : showBrokenInterval) ? 'Stop ticker' : 'Start ticker'}
                  </button>
                </div>
              </Card>
            </div>

            {/* User lookup */}
            <div id="race">
              <Card
                title="User lookup"
                description="Fetching users by ID."
                action={<VersionToggle isFixed={raceFixed} onChange={setRaceFixed} />}
              >
                <div className="flex flex-wrap gap-2 mb-4">
                  {[1, 2, 3, 4, 5].map((id) => (
                    <button
                      key={id}
                      onClick={() => setUserId(id)}
                      className={`px-4 py-1.5 rounded-lg font-bold text-sm transition ${userId === id ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                    >
                      User {id}
                    </button>
                  ))}
                </div>
                <div className={`p-5 rounded-xl ${raceFixed ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
                  <p className="text-sm font-semibold mb-1 text-gray-600">Currently viewing:</p>
                  <div className="text-2xl font-extrabold">
                    {raceFixed ? <RaceConditionFixed id={userId} /> : <RaceConditionBroken id={userId} />}
                  </div>
                </div>
              </Card>
            </div>

            {/* Viewport watch */}
            <div id="listener">
              <Card
                title="Viewport watch"
                description="Track window resize events."
                action={<VersionToggle isFixed={listenerFixed} onChange={setListenerFixed} />}
              >
                <div className={`p-5 rounded-xl ${listenerFixed ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
                  <div className="text-4xl font-extrabold mb-4">
                    {listenerFixed ? <ListenerLeakFixed /> : <ListenerLeakBroken />}
                  </div>
                  <button
                    onClick={() => listenerFixed ? setShowFixedListener(v => !v) : setShowBrokenListener(v => !v)}
                    className={`text-sm font-bold px-4 py-2 rounded-lg text-white ${listenerFixed ? 'bg-green-600 hover:bg-green-700' : 'bg-red-600 hover:bg-red-700'}`}
                  >
                    {(listenerFixed ? showFixedListener : showBrokenListener) ? 'Stop watching' : 'Start watching'}
                  </button>
                </div>
              </Card>
            </div>

            {/* Ticker log */}
            <div id="stale">
              <Card
                title="Ticker log"
                description="Log the latest value every second."
                action={<VersionToggle isFixed={staleFixed} onChange={setStaleFixed} />}
              >
                <div className={`p-5 rounded-xl ${staleFixed ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
                  <div className="text-2xl font-extrabold">
                    {staleFixed ? <StaleClosureFixed /> : <StaleClosureBroken />}
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <footer className="text-center text-xs text-gray-400 py-8">
        Stability Console · {new Date().getFullYear()} · Week 8 Day 2
      </footer>
    </div>
  );
}