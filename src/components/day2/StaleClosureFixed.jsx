import { useEffect, useState } from 'react';

export default function StaleClosureFixed() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const id = setInterval(() => {
      console.log('[Fixed] Current count:', count);
    }, 1000);
    return () => clearInterval(id);
  }, [count]); // ✅ count included
  return (
    <div>
      <p className="text-green-600">Count: {count}</p>
      <button onClick={() => setCount((c) => c + 1)} className="bg-green-100 text-green-700 px-3 py-1 rounded">+1</button>
    </div>
  );
}