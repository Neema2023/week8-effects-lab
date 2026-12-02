import { useEffect, useState } from 'react';

export default function ListenerLeakFixed() {
  const [width, setWidth] = useState(window.innerWidth);
  useEffect(() => {
    function handler() {
      setWidth(window.innerWidth);
      console.log('[Fixed] Resize listener fired');
    }
    window.addEventListener('resize', handler);
    return () => {
      window.removeEventListener('resize', handler);
      console.log('[Fixed] 🛑 Resize listener removed');
    };
  }, []);
  return <p className="text-green-600">{width}px</p>;
}