import { useEffect, useState } from 'react';

export default function WindowWidth() {
  const [width, setWidth] = useState(() => window.innerWidth);
  useEffect(() => {
    function handleResize() { setWidth(window.innerWidth); }
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
      <h2 className="text-xl font-bold mb-2">4. Window Width</h2>
      <p className="text-sm text-gray-500 mb-4">Resize your browser window to see this update live.</p>
      <p className="text-3xl font-extrabold text-green-600">{width}px</p>
    </div>
  );
}