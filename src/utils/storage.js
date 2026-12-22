import AsyncStorage from '@react-native-async-storage/async-storage';

// Local storage for this course-only edition.
export const STORAGE_KEYS = {
  auth: '@telegram_course20/auth',
  chatMeta: 'chatMeta',
  messages: 'messages',
  groups: 'groups',
  channels: 'channels',
  settings: '@telegram_course20/settings',
};

// Turns a phone number into a safe, stable storage-key fragment (keeps only
// digits/+, so formatting differences like spaces or dashes never create
// two separate accounts for the same number).
export function normalizeAccountId(phone) {
  const digitsAndPlus = (phone || '').replace(/[^0-9+]/g, '');
  return digitsAndPlus || null;
}

export function scopedKey(accountId, key) {
  return `@telegram_course20/acct/${accountId}/${key}`;
}

export async function loadJSON(key, fallback) {
  try {
    const raw = await AsyncStorage.getItem(key);
    if (raw == null) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export async function saveJSON(key, value) {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage failures shouldn't crash the app - the in-memory state still works
    // for the rest of the session, it just won't survive a restart.
  }
}

let settingsQueue = Promise.resolve();
export function updateSettings(fields) {
  settingsQueue = settingsQueue.then(async () => {
    const saved = await loadJSON(STORAGE_KEYS.settings, {});
    await saveJSON(STORAGE_KEYS.settings, { ...saved, ...fields });
  });
  return settingsQueue;
}
