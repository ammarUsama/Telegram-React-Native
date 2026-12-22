// Display local clock time for real demo events, rather than the device
// language deciding the arrangement of numbers and punctuation.
export function messageTime(message) {
  if (!Number.isFinite(message?.ts)) return message?.time || '';
  const date = new Date(message.ts);
  return String(date.getHours()).padStart(2, '0') + ':' + String(date.getMinutes()).padStart(2, '0');
}

export function dayLabel(ts, now = Date.now()) {
  if (!Number.isFinite(ts)) return '';
  const date = new Date(ts);
  const today = new Date(now);
  if (date.toDateString() === today.toDateString()) return 'Today';
  today.setDate(today.getDate() - 1);
  if (date.toDateString() === today.toDateString()) return 'Yesterday';
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
}

export function chatTime(message, now = Date.now()) {
  if (!Number.isFinite(message?.ts)) return message?.time || '';
  const day = dayLabel(message.ts, now);
  return day === 'Today' ? messageTime(message) : day;
}
