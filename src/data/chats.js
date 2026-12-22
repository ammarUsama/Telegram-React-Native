// The Chat List (Screen 4) is built from this list + the live message data.
// `id` is the contact id (private), group id, or channel id - this keeps every
// screen that needs "who is this chat with" pointed at the same source of truth.
//
// Preview text and timestamp are read from the last message in messages.js at
// render time (see ChatsContext), so they can never go out of sync. `createdAt`
// is only a fallback sort key for chats that have no messages/posts yet.

export const initialChatMeta = [
  { id: 'c1', type: 'private', pinned: true, muted: false, unreadCount: 2, createdAt: Date.now() },
  { id: 'g1', type: 'group', pinned: true, muted: false, unreadCount: 3, createdAt: Date.now() },
  { id: 'c2', type: 'private', pinned: false, muted: false, unreadCount: 0, createdAt: Date.now() },
  { id: 'ch1', type: 'channel', pinned: false, muted: true, unreadCount: 1, createdAt: Date.now() },
  { id: 'c3', type: 'private', pinned: false, muted: false, unreadCount: 0, createdAt: Date.now() },
  { id: 'c4', type: 'private', pinned: false, muted: false, unreadCount: 1, createdAt: Date.now() },
  { id: 'g2', type: 'group', pinned: false, muted: false, unreadCount: 0, createdAt: Date.now() },
  { id: 'c5', type: 'private', pinned: false, muted: true, unreadCount: 0, createdAt: Date.now() },
  { id: 'c6', type: 'private', pinned: false, muted: false, unreadCount: 0, createdAt: Date.now() },

];

export const MAX_PINNED_CHATS = 3;
