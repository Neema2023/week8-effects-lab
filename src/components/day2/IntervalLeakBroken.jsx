import { useEffect, useState } from 'react';

export default function IntervalLeakBroken() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    setInterval(() => {
      setCount((c) => c + 1);
      console.log('[Broken] Tick — timer is still running even after unmount!');
    }, 1000);
    // ❌ No cleanup
  }, []);
  return <p className="text-2xl font-bold text-red-600">{count}</p>;
}