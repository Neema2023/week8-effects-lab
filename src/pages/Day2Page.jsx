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

/* ============================================================
   REUSABLE CARD
   ============================================================ */
function EffectCard({ title, subtitle, tag, children, note }) {
  return (
    <section className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <header className="flex items-start justify-between gap-4 p-6 border-b border-gray-100">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-bold uppercase tracking-wider text-green-600 bg-green-50 px-2 py-0.5 rounded">
              {tag}
            </span>
          </div>
          <h3 className="text-xl font-extrabold text-gray-900">{title}</h3>
          <p className="text-sm text-gray-500 mt-1">{subtitle}</p>
        </div>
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
              <p className="text-xs text-gray-500">Week 8 · Day 2</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Link to="/" className="text-sm font-semibold text-gray-600 hover:text-green-600 px-4 py-2">
              ← Day 1
            </Link>
            <span className="text-sm font-bold text-green-600 bg-green-50 px-3 py-1.5 rounded-full">
              Day 2 · Cleanup
            </span>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <header className="bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 py-12">
          <p className="text-sm font-bold uppercase tracking-widest text-green-600 mb-2">
            useEffect Deep Dive
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-3">
            Fix the Leaky Effects
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl">
            Learn how to clean up timers, cancel stale requests, remove event listeners,
            and fix stale closures — the four most common <code className="bg-gray-100 px-1.5 py-0.5 rounded text-sm">useEffect</code> bugs in real apps.
          </p>
          <div className="mt-6 inline-flex items-center gap-2 bg-yellow-50 border border-yellow-200 text-yellow-800 text-sm font-medium px-4 py-2 rounded-lg">
            💡 Open the browser Console (F12) to see live log differences.
          </div>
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
                  { id: 'interval', label: '1. Interval Leak' },
                  { id: 'race', label: '2. Race Condition' },
                  { id: 'listener', label: '3. Listener Leak' },
                  { id: 'stale', label: '4. Stale Closure' },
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
            </div>
          </aside>

          {/* MAIN CONTENT */}
          <div className="lg:col-span-2 space-y-8">
            {/* BUG 1 */}
            <div id="interval">
              <EffectCard
                tag="Bug 1"
                title="Interval Leak"
                subtitle="A timer that keeps running after the component is removed from the screen."
                note="Toggle between Leaky and Fixed above, then click Hide/Show. In Fixed mode you'll see '🛑 Interval cleared' in the console."
              >
                <div className="flex items-center justify-between mb-4">
                  <VersionToggle isFixed={intervalFixed} onChange={setIntervalFixed} />
                </div>

                {intervalFixed ? (
                  <div className="bg-green-50 p-6 rounded-xl border border-green-200">
                    <p className="text-sm font-semibold text-green-700 mb-3">Count:</p>
                    <div className="text-4xl font-extrabold text-green-700 mb-4">
                      <IntervalLeakFixed />
                    </div>
                    <button
                      onClick={() => setShowFixedInterval((v) => !v)}
                      className="bg-green-600 hover:bg-green-700 text-white text-sm font-bold px-4 py-2 rounded-lg"
                    >
                      {showFixedInterval ? 'Hide (unmount)' : 'Show (mount)'}
                    </button>
                  </div>
                ) : (
                  <div className="bg-red-50 p-6 rounded-xl border border-red-200">
                    <p className="text-sm font-semibold text-red-700 mb-3">Count:</p>
                    <div className="text-4xl font-extrabold text-red-700 mb-4">
                      <IntervalLeakBroken />
                    </div>
                    <button
                      onClick={() => setShowBrokenInterval((v) => !v)}
                      className="bg-red-600 hover:bg-red-700 text-white text-sm font-bold px-4 py-2 rounded-lg"
                    >
                      {showBrokenInterval ? 'Hide (unmount)' : 'Show (mount)'}
                    </button>
                  </div>
                )}
              </EffectCard>
            </div>

            {/* BUG 2 */}
            <div id="race">
              <EffectCard
                tag="Bug 2"
                title="Race Condition"
                subtitle="Fast clicks cause old fetch results to overwrite newer ones."
                note="Click User 2, then User 5 quickly. In Leaky mode you'll briefly see User 2's name. In Fixed mode the answer is always correct."
              >
                <div className="flex items-center justify-between mb-4">
                  <VersionToggle isFixed={raceFixed} onChange={setRaceFixed} />
                </div>

                <div className="mb-4">
                  <p className="text-sm font-semibold text-gray-700 mb-2">Choose user (rapid-fire):</p>
                  <div className="flex flex-wrap gap-2">
                    {[1, 2, 3, 4, 5].map((id) => (
                      <button
                        key={id}
                        onClick={() => setUserId(id)}
                        className={`px-4 py-1.5 rounded-lg font-bold text-sm transition ${
                          userId === id
                            ? 'bg-green-600 text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        User {id}
                      </button>
                    ))}
                  </div>
                </div>

                <div className={`p-6 rounded-xl border ${raceFixed ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
                  <p className={`text-sm font-semibold mb-2 ${raceFixed ? 'text-green-700' : 'text-red-700'}`}>
                    {raceFixed ? '✅ Result (Fixed)' : '❌ Result (Leaky)'}
                  </p>
                  <div className="text-2xl font-extrabold">
                    {raceFixed ? <RaceConditionFixed id={userId} /> : <RaceConditionBroken id={userId} />}
                  </div>
                </div>
              </EffectCard>
            </div>

            {/* BUG 3 */}
            <div id="listener">
              <EffectCard
                tag="Bug 3"
                title="Event Listener Leak"
                subtitle="Resize listeners pile up every mount, silently wasting memory."
                note="In Leaky mode, hide/show 3 times, then resize the window — the console shows 3 log lines per resize. In Fixed mode only 1 line per resize."
              >
                <div className="flex items-center justify-between mb-4">
                  <VersionToggle isFixed={listenerFixed} onChange={setListenerFixed} />
                </div>

                {listenerFixed ? (
                  <div className="bg-green-50 p-6 rounded-xl border border-green-200">
                    <p className="text-sm font-semibold text-green-700 mb-3">Window width:</p>
                    <div className="text-4xl font-extrabold text-green-700 mb-4">
                      <ListenerLeakFixed />
                    </div>
                    <button
                      onClick={() => setShowFixedListener((v) => !v)}
                      className="bg-green-600 hover:bg-green-700 text-white text-sm font-bold px-4 py-2 rounded-lg"
                    >
                      {showFixedListener ? 'Hide (unmount)' : 'Show (mount)'}
                    </button>
                  </div>
                ) : (
                  <div className="bg-red-50 p-6 rounded-xl border border-red-200">
                    <p className="text-sm font-semibold text-red-700 mb-3">Window width:</p>
                    <div className="text-4xl font-extrabold text-red-700 mb-4">
                      <ListenerLeakBroken />
                    </div>
                    <button
                      onClick={() => setShowBrokenListener((v) => !v)}
                      className="bg-red-600 hover:bg-red-700 text-white text-sm font-bold px-4 py-2 rounded-lg"
                    >
                      {showBrokenListener ? 'Hide (unmount)' : 'Show (mount)'}
                    </button>
                  </div>
                )}
              </EffectCard>
            </div>

            {/* BUG 4 */}
            <div id="stale">
              <EffectCard
                tag="Bug 4"
                title="Stale Closure"
                subtitle="An empty dependency array makes the effect see the initial value forever."
                note="Click +1. In Leaky mode the console keeps logging 0 — the effect never sees the updated count."
              >
                <div className="flex items-center justify-between mb-4">
                  <VersionToggle isFixed={staleFixed} onChange={setStaleFixed} />
                </div>

                <div className={`p-6 rounded-xl border ${staleFixed ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
                  <p className={`text-sm font-semibold mb-3 ${staleFixed ? 'text-green-700' : 'text-red-700'}`}>
                    {staleFixed ? '✅ Fixed — deps include [count]' : '❌ Leaky — deps are []'}
                  </p>
                  <div className="text-2xl font-extrabold mb-4">
                    {staleFixed ? <StaleClosureFixed /> : <StaleClosureBroken />}
                  </div>
                </div>
              </EffectCard>
            </div>
          </div>
        </div>
      </main>

      <footer className="text-center text-sm text-gray-400 py-8">
        Week 8 · Day 2 · Advanced Frontend Web Development
      </footer>
    </div>
  );
}