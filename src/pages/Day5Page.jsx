import { useCallback, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { startingContacts } from '../data/contacts';
import ContactList from '../components/day5/ContactList';

export default function Day5Page() {
  const [contacts, setContacts] = useState(startingContacts);
  const [query, setQuery] = useState('');
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [dark, setDark] = useState(false);

  console.log('App rendered');

  const toggleFavorite = useCallback((id) => {
    setContacts((items) =>
      items.map((c) =>
        c.id === id ? { ...c, favorite: !c.favorite } : c
      )
    );
  }, []);

  const visible = useMemo(() => {
    return contacts
      .filter((c) => c.name.toLowerCase().includes(query.toLowerCase()))
      .filter((c) => !onlyFavorites || c.favorite)
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [contacts, query, onlyFavorites]);

  const favoriteCount = contacts.filter((c) => c.favorite).length;

  return (
    <div className={`min-h-screen ${dark ? 'bg-gray-900' : 'bg-gray-100'}`}>
      {/* NAVBAR */}
      <nav className={`${dark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-b sticky top-0 z-40`}>
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-green-600 flex items-center justify-center text-white font-extrabold text-sm">
              C
            </div>
            <span className={`font-bold ${dark ? 'text-white' : 'text-gray-900'}`}>Contacts</span>
            <span className="hidden sm:inline-block text-xs font-semibold uppercase tracking-wide text-gray-400 px-2 py-0.5 rounded bg-gray-100">Week 8</span>
          </div>
          <div className="flex items-center gap-2">
            <Link to="/" className={`text-sm font-semibold px-3 py-1.5 ${dark ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-green-600'}`}>Day 1</Link>
            <Link to="/day-2" className={`text-sm font-semibold px-3 py-1.5 ${dark ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-green-600'}`}>Day 2</Link>
            <Link to="/day-3" className={`text-sm font-semibold px-3 py-1.5 ${dark ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-green-600'}`}>Day 3</Link>
            <Link to="/day-4" className={`text-sm font-semibold px-3 py-1.5 ${dark ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-green-600'}`}>Day 4</Link>
            <span className="text-sm font-bold text-green-700 bg-green-50 px-3 py-1.5 rounded-full">Day 5</span>
            <button
              onClick={() => setDark((v) => !v)}
              className={`text-sm font-bold px-3 py-1.5 rounded-lg ${dark ? 'bg-gray-700 text-white' : 'bg-gray-100 text-gray-700'}`}
            >
              {dark ? '☀️' : '🌙'}
            </button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <header className={`${dark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'} border-b`}>
        <div className="max-w-6xl mx-auto px-6 py-10">
          <p className="text-xs font-bold uppercase tracking-widest text-green-600 mb-2">Team Directory</p>
          <h1 className={`text-3xl md:text-4xl font-extrabold ${dark ? 'text-white' : 'text-gray-900'}`}>
            Everyone you work with.
          </h1>
          <p className={`mt-2 max-w-2xl ${dark ? 'text-gray-300' : 'text-gray-600'}`}>
            Browse, search, and save your favorite teammates.
          </p>
        </div>
      </header>

      {/* MAIN */}
      <main className="max-w-6xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* LEFT: filters + list */}
          <div className="lg:col-span-2 space-y-6">
            {/* Filter card */}
            <section className={`${dark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} rounded-2xl border p-6`}>
              <div className="flex items-center justify-between mb-4">
                <h2 className={`text-lg font-bold ${dark ? 'text-white' : 'text-gray-900'}`}>Search</h2>
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${dark ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-600'}`}>
                  {visible.length} contact{visible.length === 1 ? '' : 's'}
                </span>
              </div>

              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by name..."
                className={`w-full rounded-lg px-4 py-2.5 text-sm border focus:outline-none focus:ring-2 focus:ring-green-500 ${
                  dark ? 'bg-gray-900 border-gray-700 text-white placeholder-gray-500' : 'bg-white border-gray-300 text-gray-900'
                }`}
              />

              <label className={`flex items-center gap-2 mt-3 text-sm cursor-pointer ${dark ? 'text-gray-300' : 'text-gray-700'}`}>
                <input
                  type="checkbox"
                  checked={onlyFavorites}
                  onChange={(e) => setOnlyFavorites(e.target.checked)}
                  className="accent-green-600 w-4 h-4"
                />
                Favorites only
              </label>
            </section>

            {/* Contact list */}
            <section>
              <ContactList contacts={visible} onToggle={toggleFavorite} />
            </section>
          </div>

          {/* RIGHT: stats + tips */}
          <aside className="space-y-6">
            <section className={`${dark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} rounded-2xl border p-6`}>
              <h2 className={`text-lg font-bold ${dark ? 'text-white' : 'text-gray-900'}`}>Overview</h2>
              <ul className="mt-3 space-y-2 text-sm">
                <li className={`flex justify-between ${dark ? 'text-gray-300' : 'text-gray-700'}`}>
                  <span>Total contacts</span>
                  <strong>{contacts.length}</strong>
                </li>
                <li className={`flex justify-between ${dark ? 'text-gray-300' : 'text-gray-700'}`}>
                  <span>Favorites</span>
                  <strong className="text-yellow-600">{favoriteCount}</strong>
                </li>
                <li className={`flex justify-between ${dark ? 'text-gray-300' : 'text-gray-700'}`}>
                  <span>Showing</span>
                  <strong>{visible.length}</strong>
                </li>
              </ul>
            </section>

            <section className={`${dark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} rounded-2xl border p-6`}>
              <h2 className={`text-lg font-bold ${dark ? 'text-white' : 'text-gray-900'} mb-2`}>Developer tip</h2>
              <p className={`text-sm ${dark ? 'text-gray-300' : 'text-gray-600'}`}>
                Open the Console (F12) and watch which components re-render as you interact.
              </p>
              <ul className={`mt-3 space-y-1 text-xs ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
                <li>• Toggle <strong>theme</strong> → App + ContactList re-render, ContactCard skip</li>
                <li>• Search → App re-renders, filtered list updates</li>
                <li>• Save a favorite → only that card gets a new object</li>
              </ul>
            </section>
          </aside>
        </div>
      </main>

      <footer className={`text-center text-xs py-8 ${dark ? 'text-gray-500' : 'text-gray-400'}`}>
        Contacts · {new Date().getFullYear()} · Week 8 Day 5
      </footer>
    </div>
  );
}