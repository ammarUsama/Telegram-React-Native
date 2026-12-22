// Fictional contact list used across Contacts, Chat List, Groups and Channels.
export const contacts = [
  { id: 'c1', name: 'Lina Haddad', phone: '+966 50 111 2222', username: '@lina.h', status: 'online' },
  { id: 'c2', name: 'Omar Siddiqui', phone: '+966 50 222 3333', username: '@omar_s', status: 'last seen recently' },
  { id: 'c3', name: 'Maya Chen', phone: '+966 50 333 4444', username: '@mayachen', status: 'last seen 2 hours ago' },
  { id: 'c4', name: 'Fahad Al-Otaibi', phone: '+966 50 444 5555', username: '@fahad.o', status: 'online' },
  { id: 'c5', name: 'Sara Kim', phone: '+966 50 555 6666', username: '@sara.kim', status: 'last seen yesterday' },
  { id: 'c6', name: 'Noura Abdullah', phone: '+966 50 666 7777', username: '@noura.a', status: 'last seen recently' },
  { id: 'c7', name: 'Ahmed Zidane', phone: '+966 50 777 8888', username: '@ahmed.z', status: 'online' },
  { id: 'c8', name: 'Ibrahim Nasser', phone: '+966 50 888 9999', username: '@ibrahim.n', status: 'last seen 5 minutes ago' },
  { id: 'c9', name: 'Hana Youssef', phone: '+966 50 999 0000', username: '@hana.y', status: 'last seen recently' },
  { id: 'c10', name: 'Khalid Rahman', phone: '+966 50 123 7890', username: '@khalid.r', status: 'last seen 3 days ago' },
];

export function getContactById(id) {
  return contacts.find((contact) => contact.id === id);
}
