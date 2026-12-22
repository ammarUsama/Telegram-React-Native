// Seed messages for private chats (keyed by contact id) and group chats (keyed by group id).
// ChatsContext copies this into React state so sending a message can update the UI.
//
// status: 'sent' | 'read' (only shown on outgoing messages, like real Telegram ticks)
// senderId: 'me' or a contact id - used by MessageBubble to decide incoming vs outgoing
// ts: a real epoch-ms timestamp (unlike `time`, which is just the display string) -
//     this is what the Chat List sorts by to put the most recently active chat on top.

const NOW = Date.now();
const MIN = 60 * 1000;

// Builds a conversation where the *last* message is `lastMinutesAgo` old, and
// earlier messages are spaced `stepMinutes` further back - so seed data reads
// top-to-bottom in real chronological order without hand-computing every ts.
function thread(lastMinutesAgo, stepMinutes, messages) {
  const startMinutesAgo = lastMinutesAgo + (messages.length - 1) * stepMinutes;
  return messages.map((message, index) => ({
    ...message,
    ts: NOW - (startMinutesAgo - index * stepMinutes) * MIN,
  }));
}

export const initialMessages = {
  c1: thread(4, 2, [
    { id: 'm1', senderId: 'c1', text: 'Hey! Did you finish the login screens yet?', time: '09:10', status: 'read' },
    { id: 'm2', senderId: 'me', text: 'Almost! Just wiring up the verification code screen.', time: '09:12', status: 'read' },
    { id: 'm3', senderId: 'c1', text: 'Nice, send me a screenshot when you can 👍', time: '09:13', status: 'read' },
    { id: 'm4', senderId: 'me', text: 'Will do, give me 10 minutes.', time: '09:14', status: 'read' },
    { id: 'm5', senderId: 'c1', type: 'image', mediaUri: 'demo:study', text: 'Here is a sample design!', time: '09:17', status: 'read' },
    { id: 'm6', senderId: 'c1', type: 'image', mediaUri: 'demo:mountains', text: 'A background idea for the project.', time: '09:18', status: 'read' },
    { id: 'm7', senderId: 'c1', type: 'file', mediaUri: 'demo:notes', fileName: 'Project notes.txt', text: '', time: '09:19', status: 'read' },
    { id: 'm8', senderId: 'me', text: 'Thanks! See https://example.com for our demo link.', time: '09:20', status: 'read' },
  ]),
  c2: thread(90, 2, [
    { id: 'm1', senderId: 'c2', text: 'Are we still meeting tomorrow?', time: '18:40', status: 'read' },
    { id: 'm2', senderId: 'me', text: 'Yes, 10am at the usual place.', time: '18:42', status: 'read' },
  ]),
  c3: thread(1440, 5, [
    { id: 'm1', senderId: 'me', text: 'Thanks for reviewing my pull request!', time: 'Yesterday', status: 'read' },
    { id: 'm2', senderId: 'c3', text: 'Of course, looked great. One small comment on the MessageBubble component.', time: 'Yesterday', status: 'read' },
  ]),
  c4: thread(240, 1, [
    { id: 'm1', senderId: 'c4', type: 'image', mediaUri: 'demo:coast', text: 'Check out this photo from the trip', time: '20:05', status: 'read' },
  ]),
  c5: thread(360, 1, [
    { id: 'm1', senderId: 'c5', text: 'See you at the study group tonight.', time: '11:00', status: 'read' },
  ]),
  c6: thread(4000, 1, [
    { id: 'm1', senderId: 'c6', text: 'Can you resend the file?', time: 'Mon', status: 'read' },
  ]),
  g1: thread(18, 3, [
    { id: 'm1', senderId: 'c1', text: 'Welcome everyone to the study group!', time: '08:00', status: 'read' },
    { id: 'm2', senderId: 'c2', text: 'Excited to build the Telegram clone together.', time: '08:05', status: 'read' },
    { id: 'm3', senderId: 'me', text: 'I just finished the Chat List screen.', time: '08:20', status: 'read' },
    { id: 'm4', senderId: 'c4', text: 'Looks great, sharing a screenshot later today.', time: '08:22', status: 'read' },
    { id: 'm6', senderId: 'c4', type: 'image', mediaUri: 'demo:study', text: 'Sample project design', time: '08:25', status: 'read' },
    { id: 'm5', senderId: 'c7', text: "Don't forget the MessageBubble demo for the video!", time: '08:30', status: 'read' },
  ]),
  g2: thread(2880, 5, [
    { id: 'm1', senderId: 'c3', text: 'I booked the cabin for Friday to Sunday.', time: 'Sun', status: 'read' },
    { id: 'm2', senderId: 'me', text: "Perfect, I'll handle groceries.", time: 'Sun', status: 'read' },
  ]),
  // Saved Messages - a chat with yourself, always available, like real Telegram.
};
