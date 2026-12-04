import ContactCard from './ContactCard';

export default function ContactList({ contacts, onToggle }) {
  console.log('ContactList rendered');

  if (contacts.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 p-10 text-center">
        <p className="text-4xl mb-2">🔍</p>
        <p className="font-bold text-gray-900">No contacts match</p>
        <p className="text-sm text-gray-500 mt-1">Try a different search or clear your filters.</p>
      </div>
    );
  }

  return (
    <ul className="space-y-2">
      {contacts.map((contact) => (
        <ContactCard key={contact.id} contact={contact} onToggle={onToggle} />
      ))}
    </ul>
  );
}