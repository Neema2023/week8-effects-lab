export default function VersionToggle({ isFixed, onChange }) {
  return (
    <div className="inline-flex items-center gap-2 bg-gray-100 rounded-full p-1">
      <button
        onClick={() => onChange(false)}
        className={`px-4 py-1.5 text-sm font-bold rounded-full transition ${
          !isFixed
            ? 'bg-red-500 text-white shadow'
            : 'text-gray-600 hover:text-red-600'
        }`}
      >
        ❌ Leaky
      </button>
      <button
        onClick={() => onChange(true)}
        className={`px-4 py-1.5 text-sm font-bold rounded-full transition ${
          isFixed
            ? 'bg-green-500 text-white shadow'
            : 'text-gray-600 hover:text-green-600'
        }`}
      >
        ✅ Fixed
      </button>
    </div>
  );
}