import { useEffect, useState } from 'react';

export default function ListenerLeakBroken() {
  const [width, setWidth] = useState(window.innerWidth);
  useEffect(() => {
    window.addEventListener('resize', () => {
      setWidth(window.innerWidth);
      console.log('[Broken] Resize listener fired');
    });
    // ❌ No cleanup
  }, []);
  return <p className="text-red-600">{width}px</p>;
}