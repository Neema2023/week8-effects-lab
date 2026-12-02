import { useEffect, useState } from 'react';

export default function RaceConditionBroken({ id }) {
  const [user, setUser] = useState(null);
  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((r) => r.json())
      .then((data) => {
        console.log('[Broken] Fetched user', id);
        setUser(data);
      });
    // ❌ No ignore flag — stale fetches still update state
  }, [id]);
  return <p className="text-red-600">Broken user: <strong>{user?.name ?? '...'}</strong></p>;
}