import { useEffect, useState } from 'react';

export default function RaceConditionFixed({ id }) {
  const [user, setUser] = useState(null);
  useEffect(() => {
    let ignore = false;
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((r) => r.json())
      .then((data) => {
        if (ignore) return;
        console.log('[Fixed] Fetched user', id);
        setUser(data);
      });
    return () => {
      ignore = true;
      console.log('[Fixed] 🛑 Ignoring stale fetch for id', id);
    };
  }, [id]);
  return <p className="text-green-600">Fixed user: <strong>{user?.name ?? '...'}</strong></p>;
}