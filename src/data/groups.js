// Fictional group data for the course demo.
export const groups = [
  {
    id: 'g1',
    name: 'React Native Study Group',
    description: 'A small group for our course project - sharing progress and screenshots.',
    memberIds: ['me', 'c1', 'c2', 'c4', 'c7'],
    adminId: 'c1',

  },
  {
    id: 'g2',
    name: 'Weekend Trip',
    description: 'Planning the weekend trip - itinerary and expenses.',
    memberIds: ['me', 'c3', 'c5', 'c6'],
    adminId: 'me',

  },
];

export function getGroupById(id) {
  return groups.find((group) => group.id === id);
}

// Used by "New Group" flow (Screens 14-15) to create a group at runtime.
let nextGroupNumber = groups.length + 1;
export function createGroup({ name, memberIds }) {
  const group = {
    id: `g${Date.now()}-${nextGroupNumber++}`,
    name,
    description: 'New group created from the demo app.',
    memberIds: ['me', ...memberIds],
    adminId: 'me',

  };
  return group;
}
