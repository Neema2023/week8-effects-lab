import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useToggle } from '../hooks/useToggle';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useDebounce } from '../hooks/useDebounce';
import { useWindowSize } from '../hooks/useWindowSize';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useKeyPress } from '../hooks/useKeyPress';
import { useClickOutside } from '../hooks/useClickOutside';

/* ============================================================
   SHARED UI
   ============================================================ */
function Panel({ title, description, children }) {
  return (
    <section className="bg-white rounded-2xl border border-gray-200 p-6">
      <div className="mb-4">
        <h2 className="text-lg font-bold text-gray-900">{title}</h2>
        {description && <p className="text-sm text-gray-500 mt-1">{description}</p>}
      </div>
      {children}
    </section>
  );
}

function Toggle({ checked, onChange, label }) {
  return (
    <button
      onClick={() => onChange(!checked)}
      aria-pressed={checked}
      aria-label={label}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition ${checked ? 'bg-green-600' : 'bg-gray-300'}`}
    >
      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${checked ? 'translate-x-6' : 'translate-x-1'}`} />
    </button>
  );
}

/* ============================================================
   APP SHELL
   ============================================================ */
export default function Day3Page() {
  useDocumentTitle('Dashboard — Effects Lab');

  /* ------------------------------------------------------------
     STATE for each feature (hooks used under the hood)
     ------------------------------------------------------------ */

  // useToggle — 3 independent toggles
  const [emailNotifs, toggleEmail] = useToggle(true);
  const [pushNotifs, togglePush] = useToggle(false);
  const [darkPreview, toggleDark] = useToggle(false);

  // useLocalStorage — saved profile fields
  const [displayName, setDisplayName] = useLocalStorage('profile-name', '');
  const [bio, setBio] = useLocalStorage('profile-bio', '');

  // useDebounce — search filter
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 350);
  const items = ['React Basics', 'Advanced Hooks', 'Data Fetching', 'Context API', 'Custom Hooks', 'Performance'];
  const filtered = items.filter((i) => i.toLowerCase().includes(debouncedSearch.toLowerCase()));

  // useWindowSize
  const { width, height } = useWindowSize();
  const breakpoint = width >= 1024 ? 'Desktop' : width >= 768 ? 'Tablet' : 'Mobile';

  // useOnlineStatus
  const online = useOnlineStatus();

  // useKeyPress
  const searchFocus = useKeyPress('/'); // press "/" to focus search

  // useClickOutside — user menu
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  useClickOutside(menuRef, () => setMenuOpen(false));

  return (
    <div className="min-h-screen bg-gray-100">
      {/* ------------------------------------------------------------
         TOP BAR
         ------------------------------------------------------------ */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-green-600 flex items-center justify-center text-white font-extrabold text-sm">
              A
            </div>
            <span className="font-bold text-gray-900">Acme Studio</span>
            <span className="hidden sm:inline-block text-xs font-semibold uppercase tracking-wide text-gray-400 ml-2 px-2 py-0.5 rounded bg-gray-100">
              Dashboard
            </span>
          </div>

          <div className="flex items-center gap-3">
            {/* Connection status pill */}
            <span
              className={`hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full ${
                online ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${online ? 'bg-green-500' : 'bg-red-500'}`} />
              {online ? 'Connected' : 'Offline'}
            </span>

            <Link to="/" className="text-sm font-semibold text-gray-600 hover:text-green-600 px-3 py-1.5">Day 1</Link>
            <Link to="/day-2" className="text-sm font-semibold text-gray-600 hover:text-green-600 px-3 py-1.5">Day 2</Link>

            {/* User menu (uses useClickOutside) */}
            <div className="relative" ref={menuRef}>
              <button
                onClick={() => setMenuOpen((v) => !v)}
                className="flex items-center gap-2 rounded-full border border-gray-200 pl-1 pr-3 py-1 hover:bg-gray-50"
                aria-expanded={menuOpen}
              >
                <span className="w-7 h-7 rounded-full bg-gray-200 flex items-center justify-center text-xs font-bold text-gray-700">
                  {(displayName || 'U')[0].toUpperCase()}
                </span>
                <span className="text-sm font-semibold text-gray-700 max-w-[120px] truncate">
                  {displayName || 'Guest'}
                </span>
                <span className="text-gray-400 text-xs">▼</span>
              </button>
              {menuOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-xl shadow-lg py-1">
                  <p className="px-3 py-2 text-xs text-gray-400 uppercase font-bold">Account</p>
                  <button className="block w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50">Profile</button>
                  <button className="block w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50">Settings</button>
                  <button className="block w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-red-50">Sign out</button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* ------------------------------------------------------------
         MAIN LAYOUT
         ------------------------------------------------------------ */}
      <main className="max-w-6xl mx-auto px-6 py-10">
        {/* Page header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900">Dashboard</h1>
            <p className="text-gray-500 mt-1">
              Welcome back{displayName ? `, ${displayName}` : ''}. Here's what's happening today.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border border-gray-200">
              {breakpoint} · {width}×{height}
            </span>
          </div>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-2 space-y-6">
            {/* Quick search */}
            <Panel
              title="Quick search"
              description={`Press "/" to focus · ${filtered.length} result${filtered.length === 1 ? '' : 's'}`}
            >
              <input
                autoFocus={searchFocus}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search courses..."
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              <ul className="mt-4 divide-y divide-gray-100">
                {filtered.length === 0 ? (
                  <li className="py-4 text-sm text-gray-500 text-center">No results</li>
                ) : (
                  filtered.map((item) => (
                    <li key={item} className="py-2.5 text-sm text-gray-700 flex justify-between">
                      <span>{item}</span>
                      <span className="text-gray-400">→</span>
                    </li>
                  ))
                )}
              </ul>
            </Panel>

            {/* Profile */}
            <Panel title="Your profile" description="These fields save automatically.">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Display name</label>
                  <input
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Bio</label>
                  <textarea
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    rows={3}
                    placeholder="A short bio..."
                    className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
                  />
                </div>
                <p className="text-xs text-gray-400">Saved automatically — reload to confirm.</p>
              </div>
            </Panel>

            {/* Notifications */}
            <Panel title="Notifications">
              <ul className="divide-y divide-gray-100">
                {[
                  { label: 'Email notifications', desc: 'Receive weekly digest and updates', value: emailNotifs, onChange: toggleEmail },
                  { label: 'Push notifications', desc: 'Alerts in your browser', value: pushNotifs, onChange: togglePush },
                  { label: 'Dark preview', desc: 'Preview dark UI in cards below', value: darkPreview, onChange: toggleDark },
                ].map((row) => (
                  <li key={row.label} className="flex items-center justify-between py-3">
                    <div>
                      <p className="text-sm font-semibold text-gray-800">{row.label}</p>
                      <p className="text-xs text-gray-500">{row.desc}</p>
                    </div>
                    <Toggle checked={row.value} onChange={row.onChange} label={row.label} />
                  </li>
                ))}
              </ul>
            </Panel>
          </div>

          {/* RIGHT COLUMN */}
          <div className="space-y-6">
            {/* Keyboard shortcut */}
            <Panel title="Keyboard" description="Hold Shift to highlight">
              <div className={`rounded-xl p-4 text-center transition ${useKeyPress('Shift') ? 'bg-green-50 ring-2 ring-green-400' : 'bg-gray-50'}`}>
                <p className="text-3xl font-extrabold text-gray-900">⇧ Shift</p>
                <p className="text-xs text-gray-500 mt-1">Press and hold Shift</p>
              </div>
            </Panel>

            {/* Status overview (uses toggles + dark preview) */}
            <Panel title="Status">
              <ul className="space-y-3 text-sm">
                <li className="flex justify-between">
                  <span className="text-gray-600">Email</span>
                  <span className={emailNotifs ? 'text-green-600 font-semibold' : 'text-gray-400'}>{emailNotifs ? 'On' : 'Off'}</span>
                </li>
                <li className="flex justify-between">
                  <span className="text-gray-600">Push</span>
                  <span className={pushNotifs ? 'text-green-600 font-semibold' : 'text-gray-400'}>{pushNotifs ? 'On' : 'Off'}</span>
                </li>
                <li className="flex justify-between">
                  <span className="text-gray-600">Theme</span>
                  <span className={darkPreview ? 'text-gray-900 font-semibold' : 'text-gray-400'}>{darkPreview ? 'Dark preview' : 'Light'}</span>
                </li>
                <li className="flex justify-between">
                  <span className="text-gray-600">Network</span>
                  <span className={online ? 'text-green-600 font-semibold' : 'text-red-600 font-semibold'}>{online ? 'Online' : 'Offline'}</span>
                </li>
              </ul>
            </Panel>

            {/* Recent activity (uses dark preview + toggle) */}
            <div className={`rounded-2xl border p-6 transition ${darkPreview ? 'bg-gray-900 border-gray-800 text-white' : 'bg-white border-gray-200'}`}>
              <h2 className={`text-lg font-bold ${darkPreview ? 'text-white' : 'text-gray-900'}`}>Recent activity</h2>
              <ul className="mt-3 space-y-2 text-sm">
                <li className={darkPreview ? 'text-gray-300' : 'text-gray-600'}>• Completed "Advanced Hooks"</li>
                <li className={darkPreview ? 'text-gray-300' : 'text-gray-600'}>• Saved 3 new notes</li>
                <li className={darkPreview ? 'text-gray-300' : 'text-gray-600'}>• Updated profile</li>
              </ul>
            </div>
          </div>
        </div>
      </main>

      <footer className="text-center text-xs text-gray-400 py-8">
        Acme Studio · {new Date().getFullYear()} · Week 8 Day 3
      </footer>
    </div>
  );
}