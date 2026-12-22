// Telegram-style color palette.
// `accents` are the little colored dots you pick in Chat Appearance (Screen 20).
// Picking an accent only changes the outgoing bubble / links / buttons tint,
// exactly like real Telegram - it does NOT repaint the whole app.

export const accents = {
  blue: '#4789F4',
  red: '#E05B52',
  orange: '#E09F52',
  green: '#50B263',
  pink: '#E062A8',
  purple: '#8A62E0',
};

// Outgoing message bubble color for each accent, one pair per theme mode.
// This is how MessageBubble changes its own look when the user picks a
// different accent color in Chat Appearance (Screen 20).
export const outgoingBubbleColors = {
  blue: { light: '#E3F2FF', dark: '#285C80' },
  red: { light: '#FDE9E7', dark: '#5A2E2B' },
  orange: { light: '#FDF1E3', dark: '#5A4228' },
  green: { light: '#E6F7E9', dark: '#274A30' },
  pink: { light: '#FCE9F3', dark: '#54293F' },
  purple: { light: '#EFE9FD', dark: '#634A8A' },
};

export const lightTheme = {
  mode: 'light',
  background: '#F8FAFC',
  chatListBackground: '#EDF3F7',
  chatWallpaper: '#DEE8EF',
  chatWallpaperPattern: 'rgba(51,144,236,0.05)',
  headerBackground: '#F8FAFC',
  headerText: '#152536',
  text: '#152536',
  secondaryText: '#8E8E93',
  divider: '#E4E7EA',
  searchBackground: '#F0F1F3',
  incomingBubble: '#FFFFFF',
  incomingText: '#152536',
  outgoingText: '#152536',
  tickRead: '#3390EC',
  tickSent: '#9AA0A6',
  pinIcon: '#9AA0A6',
  muteIcon: '#9AA0A6',
  unreadBadgeText: '#FFFFFF',
  dateSeparatorBackground: 'rgba(0,0,0,0.06)',
  dateSeparatorText: '#6D6D72',
  modalBackground: '#FFFFFF',
  inputBackground: '#F0F1F3',
  placeholder: '#A0A4A8',
  danger: '#E05B52',
  online: '#4FAE4E',
};

export const darkTheme = {
  mode: 'dark',
  background: '#000000',
  chatListBackground: '#171717',
  chatWallpaper: '#080808',
  chatWallpaperPattern: 'rgba(255,255,255,0.05)',
  headerBackground: '#000000',
  headerText: '#FFFFFF',
  text: '#FFFFFF',
  secondaryText: '#A8A8AD',
  divider: '#2A2A2A',
  searchBackground: '#1C1C1E',
  incomingBubble: '#242426',
  incomingText: '#FFFFFF',
  outgoingText: '#FFFFFF',
  tickRead: '#4789F4',
  tickSent: '#8E8E93',
  pinIcon: '#8E8E93',
  muteIcon: '#8E8E93',
  unreadBadgeText: '#FFFFFF',
  dateSeparatorBackground: 'rgba(255,255,255,0.08)',
  dateSeparatorText: '#E4E0E8',
  modalBackground: '#1C1C1E',
  inputBackground: '#1C1C1E',
  placeholder: '#929297',
  danger: '#E05B52',
  online: '#4FAE4E',
};

// Avatar background colors Telegram cycles through for contacts without a photo.
export const avatarPalette = ['#E17076', '#EDA86C', '#A695E7', '#7BC862', '#6EC9CB', '#65AADD', '#EE7AAE'];

export function getAvatarColor(id) {
  const index = Math.abs(hashCode(id)) % avatarPalette.length;
  return avatarPalette[index];
}

function hashCode(str) {
  let hash = 0;
  for (let i = 0; i < String(str).length; i++) {
    hash = (hash << 5) - hash + String(str).charCodeAt(i);
    hash |= 0;
  }
  return hash;
}
