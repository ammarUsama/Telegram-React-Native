import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Avatar from './Avatar';
import { useAppTheme } from '../context/ThemeContext';

// One row in the Chat List (Screen 4). Works for private chats, groups and
// channels alike - the screen decides what `name`/`preview` to pass in.
// Long-press opens the Pin/Mute menu.
export default function ChatListItem({ id, name, preview, time, unreadCount, pinned, muted, online, type = 'private', onPress, onLongPress }) {
  const { colors } = useAppTheme();
    const hasUnread = unreadCount > 0;

  return (
    <TouchableOpacity style={[styles.row, pinned && { backgroundColor: colors.chatListBackground }]} onPress={onPress} onLongPress={onLongPress} delayLongPress={300} activeOpacity={0.6}>
      <Avatar id={id} name={name} size={52} online={online} type={type} />

      <View style={[styles.middle, { borderBottomColor: colors.divider }]}>
        <View style={styles.topLine}>
          
          <Text style={[styles.name, { color: colors.text, fontSize: 16, textAlign: 'left' }]} numberOfLines={1}>
            {name}
          </Text>
          {muted && <Ionicons name="volume-mute-outline" size={14} color={colors.muteIcon} style={styles.typeIcon} />}
          <Text style={[styles.time, { color: colors.secondaryText }]}>{time}</Text>
        </View>

        <View style={styles.bottomLine}>
          <Text style={[styles.preview, { color: colors.secondaryText, fontSize: 15, textAlign: 'left' }]} numberOfLines={2}>
            {preview}
          </Text>

          <View style={[styles.badges]}>
            
            {pinned && (
              <Ionicons name="pin" size={14} color={colors.pinIcon} style={styles.badgeIcon} />
            )}
            {hasUnread && (
              <View style={[styles.unreadBadge, { backgroundColor: muted ? colors.secondaryText : colors.tickRead }]}>
                <Text style={styles.unreadText}>{unreadCount}</Text>
              </View>
            )}
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', paddingLeft: 12, paddingRight: 14, paddingVertical: 6, minHeight: 72, alignItems: 'center' },
  middle: { flex: 1, marginLeft: 12, minHeight: 64, paddingTop: 3, paddingBottom: 7, borderBottomWidth: 0.5 },
  topLine: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  name: { fontWeight: '600', flex: 1, minWidth: 0, marginRight: 8 },
  typeIcon: { marginRight: 4 },
  time: { fontSize: 12, flexShrink: 0, textAlign: 'right', writingDirection: 'ltr' },
  bottomLine: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 3 },
  preview: { flex: 1, marginRight: 8 },
  badges: { flexDirection: 'row', alignItems: 'center' },
  badgeIcon: { marginLeft: 4 },
  unreadBadge: { minWidth: 21, height: 21, borderRadius: 11, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 5, marginLeft: 4 },
  unreadText: { color: '#FFFFFF', fontSize: 12, fontWeight: '700' },
});
