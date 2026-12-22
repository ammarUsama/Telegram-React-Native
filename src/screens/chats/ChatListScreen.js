import React, { useMemo, useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import SearchBar from '../../components/SearchBar';
import ScreenContainer from '../../components/ScreenContainer';
import ChatListItem from '../../components/ChatListItem';
import ActionSheet from '../../components/ActionSheet';
import { useAppTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import { useChats } from '../../context/ChatsContext';
import { chatTime } from '../../utils/messageTime';
import { getContactById } from '../../data/contacts';

// Screen 4 - Chat List.
// Builds each row from chatMeta (pinned/muted/unread) + the matching
// contact/group/channel + the last message, so everything stays in sync.
// Ordering: pinned chats first, then everyone else - both groups sorted by
// which chat was most recently active (ChatsContext.getLastActivityTs).
export default function ChatListScreen({ navigation }) {
  const { colors, accentColor } = useAppTheme();
  const { t } = useLanguage();
  const { chatMeta, messages, getLastMessage, getLastActivityTs, groupsList, channelsList, togglePinned, toggleMuted, markChatRead } = useChats();
  const [activeChat, setActiveChat] = useState(null);
  const [editing, setEditing] = useState(false);
  const insets = useSafeAreaInsets();

  const rows = useMemo(() => {
    const items = Object.values(chatMeta)
      .map((meta) => {
      let name = 'Unknown';
      let online = false;

      if (meta.type === 'private') {
        const contact = getContactById(meta.id);
        name = contact?.name || name;
        online = contact?.status === 'online';
      } else if (meta.type === 'group') {
        name = groupsList.find((g) => g.id === meta.id)?.name || name;
      } else if (meta.type === 'channel') {
        name = channelsList.find((c) => c.id === meta.id)?.name || name;

      }

      const lastMessage = getLastMessage(meta.id);
      const channel = meta.type === 'channel' ? channelsList.find((c) => c.id === meta.id) : null;
      const lastPost = channel?.posts?.length ? channel.posts[channel.posts.length - 1] : null;

      return {
        ...meta,
        name,
        online,
        preview: lastMessage ? (lastMessage.text || (lastMessage.type === 'image' ? 'Photo' : lastMessage.fileName || 'Attachment')) : lastPost ? (lastPost.type === 'image' ? 'Photo' : lastPost.type === 'file' ? lastPost.fileName || 'File' : lastPost.text) : t('noMessagesYet'),
        time: chatTime(lastMessage || lastPost || { ts: meta.createdAt }),
        activityTs: getLastActivityTs(meta.id),
      };
    });

    return items.sort((a, b) => {
      if (!!a.pinned !== !!b.pinned) return a.pinned ? -1 : 1;
      return b.activityTs - a.activityTs;
    });
  }, [chatMeta, messages, groupsList, channelsList, t]);

  function openChat(row) {
    if (row.type === 'private') navigation.navigate('PrivateChat', { contactId: row.id });
    if (row.type === 'group') navigation.navigate('GroupChat', { groupId: row.id });
    if (row.type === 'channel') navigation.navigate('ChannelFeed', { channelId: row.id });
  }

  function handlePinToggle(row) {
    const result = togglePinned(row.id);
    if (!result.ok && result.reason === 'limit') Alert.alert(t('pin'), t('pinLimitReached'));
  }

  function buildActions(row) {
    if (!row) return [];
    const actions = [
      { label: row.pinned ? t('unpin') : t('pin'), icon: 'pin-outline', onPress: () => handlePinToggle(row) },
      { label: row.muted ? t('unmute') : t('mute'), icon: 'notifications-off-outline', onPress: () => toggleMuted(row.id) },
    ];
    return actions;
  }

  return (
    <ScreenContainer safeBottom={false}>
      <View style={[styles.header, { paddingTop: insets.top + 6, backgroundColor: colors.background }]}>
        <TouchableOpacity style={[styles.editButton, { backgroundColor: colors.inputBackground }]} onPress={() => setEditing(!editing)}>
          <Text style={{ color: colors.text, fontSize: 15 }}>{editing ? t('done') : t('edit')}</Text>
        </TouchableOpacity>
        <Text style={[styles.title, { color: colors.text }]}>{t('chats')}</Text>
        <TouchableOpacity accessibilityLabel="New Message" style={[styles.compose, { backgroundColor: accentColor }]} onPress={() => navigation.navigate('NewMessage')}>
          <Ionicons name="create-outline" size={25} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
      <SearchBar onPress={() => navigation.navigate('GlobalSearch')} />

      <FlatList
        data={rows}
        contentContainerStyle={{ paddingBottom: 12 }}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ChatListItem
            id={item.id}
            name={item.name}
            preview={item.preview}
            time={item.time}
            unreadCount={item.unreadCount}
            pinned={item.pinned}
            muted={item.muted}
            online={item.online}
            type={item.type}
            onPress={() => editing ? setActiveChat(item) : openChat(item)}
            onLongPress={() => setActiveChat(item)}
          />
        )}
      />

      <ActionSheet visible={!!activeChat} onClose={() => setActiveChat(null)} actions={buildActions(activeChat)} title={activeChat?.name} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 15, paddingBottom: 4 },
  title: { fontSize: 20, fontWeight: '600' },
  editButton: { minWidth: 54, height: 44, borderRadius: 24, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 12 },
  compose: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
});
