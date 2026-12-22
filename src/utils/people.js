import { currentUser as defaultProfile } from '../data/currentUser';
import { getContactById } from '../data/contacts';
import { getAvatarColor } from '../constants/colors';

// Resolves a senderId ('me' or a contact id) into display info used by
// MessageBubble and the group chat screen. Keeping this in one place is what
// makes the sender name/avatar consistent everywhere a message appears.
//
// `getPerson` is a plain function (not a hook) because it's called from deep
// inside render trees and loops. AuthContext keeps this module's "me" snapshot
// in sync via `setMyProfile` whenever the user edits their profile, so every
// caller picks up the change without needing the profile threaded through
// props everywhere.
let myProfile = defaultProfile;

export function setMyProfile(profile) {
  myProfile = profile;
}

export function getPerson(senderId) {
  if (senderId === 'me') {
    return { id: 'me', name: myProfile.name, initials: getInitials(myProfile.name), color: getAvatarColor('me') };
  }
  const contact = getContactById(senderId);
  if (!contact) {
    return { id: senderId, name: 'Unknown', initials: '?', color: '#8E8E93' };
  }
  return { id: contact.id, name: contact.name, initials: getInitials(contact.name), color: getAvatarColor(contact.id) };
}

export function getInitials(name) {
  const parts = name.trim().split(' ');
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}
