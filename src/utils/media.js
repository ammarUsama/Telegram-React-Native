import { dayLabel, messageTime } from './messageTime';
import { getPerson } from './people';

// Shared Media (Screen 10) + Media Viewer (Screen 11) used to read from a
// static seed file, completely disconnected from what was actually sent in
// the conversation - these derive the real thing from ChatsContext instead,
// so a photo/file you actually attached shows up here, and nothing does if
// you haven't sent any.
const LINK_REGEX = /(https?:\/\/\S+|www\.\S+)/gi;

export function extractImagesFromMessages(messages) {
  return messages
    .filter((m) => m.type === 'image' && m.mediaUri)
    .map((m) => ({
      id: m.id,
      mediaUri: m.mediaUri,
      caption: m.text || '',
      senderName: m.senderId === 'me' ? 'You' : getPerson(m.senderId).name,
      date: [dayLabel(m.ts), messageTime(m)].filter(Boolean).join(' · '),
    }));
}

export function extractFilesFromMessages(messages) {
  return messages
    .filter((m) => m.type === 'file' && m.mediaUri)
    .map((m) => ({ id: m.id, name: m.fileName || 'File', size: m.fileSize ? Math.ceil(m.fileSize / 1024) + ' KB' : '', mediaUri: m.mediaUri, mimeType: m.mimeType }));
}

export function extractLinksFromMessages(messages) {
  const links = [];
  messages.forEach((m) => {
    if (!m.text) return;
    const matches = m.text.match(LINK_REGEX);
    if (matches) matches.forEach((url, i) => links.push({ id: `${m.id}-${i}`, title: url, url }));
  });
  return links;
}

export function extractImagesFromChannelPosts(posts) {
  return posts
    .filter((p) => p.type === 'image' && p.mediaUri)
    .map((p) => ({ id: p.id, mediaUri: p.mediaUri, caption: p.caption || p.text || '', senderName: '', date: [dayLabel(p.ts), messageTime(p)].filter(Boolean).join(' · ') }));
}
