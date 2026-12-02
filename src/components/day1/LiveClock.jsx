import { useEffect, useState } from 'react';

export default function LiveClock() {
  useEffect(() => {
    console.log('🕒 LiveClock mounted');
    return () => console.log('🛑 LiveClock unmounted');
  }, []);
  const [time, setTime] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return <p className="text-3xl font-extrabold text-green-600 tabular-nums">{time.toLocaleTimeString()}</p>;
}