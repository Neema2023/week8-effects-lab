import { useEffect, useState } from 'react';

export default function IntervalLeakFixed() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const id = setInterval(() => {
      setCount((c) => c + 1);
      console.log('[Fixed] Tick');
    }, 1000);
    return () => {
      clearInterval(id);
      console.log('[Fixed] 🛑 Interval cleared');
    };
  }, []);
  return <p className="text-2xl font-bold text-green-600">{count}</p>;
}