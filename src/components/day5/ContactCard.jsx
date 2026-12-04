import { memo } from 'react';

const ContactCard = memo(function ContactCard({ contact, onToggle }) {
  console.log('ContactCard:', contact.name);

  return (
    <li className="bg-white rounded-xl border border-gray-200 p-4 flex items-center gap-4 hover:shadow-sm transition">
      <div className="w-10 h-10 rounded-full bg-green-100 text-green-700 font-extrabold flex items-center justify-center flex-shrink-0">
        {contact.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
      </div>

      <div className="flex-1 min-w-0">
        <p className="font-bold text-gray-900 truncate">{contact.name}</p>
        <p className="text-sm text-gray-500 truncate">{contact.role} · {contact.city}</p>
      </div>

      <button
        onClick={() => onToggle(contact.id)}
        aria-pressed={contact.favorite}
        className={`text-sm font-bold px-3 py-1.5 rounded-lg transition ${
          contact.favorite
            ? 'bg-yellow-50 text-yellow-700 hover:bg-yellow-100'
            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
        }`}
      >
        {contact.favorite ? '★ Saved' : '☆ Save'}
      </button>
    </li>
  );
});

export default ContactCard;