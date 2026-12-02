import { useEffect, useState } from 'react';

export default function StaleClosureBroken() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const id = setInterval(() => {
      console.log('[Broken] Stale count:', count);
    }, 1000);
    return () => clearInterval(id);
  }, []); // ❌ Missing count in deps
  return (
    <div>
      <p className="text-red-600">Count: {count}</p>
      <button onClick={() => setCount((c) => c + 1)} className="bg-red-100 text-red-700 px-3 py-1 rounded">+1</button>
    </div>
  );
}