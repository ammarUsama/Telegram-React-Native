import React, { useMemo, useState } from 'react';
import { View, Text, TextInput, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import SearchBar from '../../components/SearchBar';
import ScreenContainer from '../../components/ScreenContainer';
import ScreenHeader from '../../components/ScreenHeader';
import Avatar from '../../components/Avatar';
import SectionLabel from '../../components/SectionLabel';
import { useAppTheme } from '../../context/ThemeContext';
import { useChats } from '../../context/ChatsContext';
import { contacts } from '../../data/contacts';

// Screen 5 - Global Search.
// Filters local sample data as the user types and groups results into
// "Chats" (name matches) and "Messages" (text matches inside a conversation).
export default function GlobalSearchScreen({ navigation }) {
  const { colors, accentColor } = useAppTheme();
  const { chatMeta, messages, groupsList, channelsList } = useChats();
  const [query, setQuery] = useState('');

  function getChatName(id, type) {
    if (type === 'private') return contacts.find((c) => c.id === id)?.name || 'Unknown';
    if (type === 'group') return groupsList.find((g) => g.id === id)?.name || 'Unknown';
    if (type === 'channel') return channelsList.find((c) => c.id === id)?.name || 'Unknown';
    return 'Unknown';
  }

  const { chatResults, messageResults } = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return { chatResults: [], messageResults: [] };

    const chatIds = Object.keys(chatMeta);
    const chatMatches = chatIds
      .map((id) => ({ meta: chatMeta[id], name: getChatName(id, chatMeta[id].type) }))
      .filter((entry) => entry.name.toLowerCase().includes(trimmed));

    const messageMatches = [];
    chatIds.forEach((id) => {
      const localMessages = chatMeta[id].type === 'channel' ? channelsList.find(c => c.id === id)?.posts || [] : messages[id] || [];
      localMessages.forEach((message) => {
        if ((message.text || message.caption || '').toLowerCase().includes(trimmed)) {
          messageMatches.push({ chatId: id, type: chatMeta[id].type, chatName: getChatName(id, chatMeta[id].type), message });
        }
      });
    });

    return { chatResults: chatMatches, messageResults: messageMatches };
  }, [query, chatMeta, messages, groupsList, channelsList]);

  function openChat(id, type, highlightMessageId) {
    if (type === 'private') navigation.navigate('PrivateChat', { contactId: id, highlightMessageId });
    if (type === 'group') navigation.navigate('GroupChat', { groupId: id, highlightMessageId });
    if (type === 'channel') navigation.navigate('ChannelFeed', { channelId: id });
  }

  const sections = [];
  if (chatResults.length) sections.push({ title: 'Chats', data: chatResults, kind: 'chat' });
  if (messageResults.length) sections.push({ title: 'Messages', data: messageResults, kind: 'message' });

  return (
    <ScreenContainer>
      <ScreenHeader title="Search" onBack={() => navigation.goBack()} />

      <SearchBar value={query} onChangeText={setQuery} autoFocus />

      {!query.trim() ? (
        <FlatList keyboardShouldPersistTaps="handled" data={contacts} keyExtractor={item => item.id}
          ListHeaderComponent={<View><View style={styles.recentAvatars}>{contacts.slice(0, 4).map(c => <TouchableOpacity key={c.id} style={{ flex: 1, alignItems: 'center' }} onPress={() => openChat(c.id, 'private')}><Avatar id={c.id} name={c.name} size={58} /><Text numberOfLines={1} style={{ color: colors.text, fontSize: 12, marginTop: 6 }}>{c.name.split(' ')[0]}</Text></TouchableOpacity>)}</View><SectionLabel>RECENT</SectionLabel></View>}
          renderItem={({ item }) => <TouchableOpacity style={styles.row} onPress={() => openChat(item.id, 'private')}><Avatar id={item.id} name={item.name} size={46} /><View style={{ flex: 1, marginLeft: 12 }}><Text style={{ color: colors.text, fontSize: 17 }}>{item.name}</Text><Text style={{ color: colors.secondaryText }}>{item.status}</Text></View></TouchableOpacity>} />
      ) : (
        <FlatList
          data={sections}
          keyboardShouldPersistTaps="handled"
          keyExtractor={(item) => item.title}
          renderItem={({ item }) => (
            <View>
              <SectionLabel>{item.title.toUpperCase()}</SectionLabel>
              {item.data.map((entry, index) =>
                item.kind === 'chat' ? (
                  <TouchableOpacity key={index} style={styles.row} onPress={() => openChat(entry.meta.id, entry.meta.type)}>
                    <Avatar id={entry.meta.id} name={entry.name} size={44} type={entry.meta.type} />
                    <Text style={[styles.rowText, { color: colors.text }]}>{entry.name}</Text>
                  </TouchableOpacity>
                ) : (
                  <TouchableOpacity key={index} style={styles.row} onPress={() => openChat(entry.chatId, entry.type, entry.message.id)}>
                    <Avatar id={entry.chatId} name={entry.chatName} size={44} type={entry.type} />
                    <View style={styles.messagePreview}>
                      <Text style={[styles.rowText, { color: colors.text }]}>{entry.chatName}</Text>
                      <Text style={[styles.snippet, { color: colors.secondaryText }]} numberOfLines={1}>
                        {entry.message.text || entry.message.caption}
                      </Text>
                    </View>
                  </TouchableOpacity>
                )
              )}
            </View>
          )}
          ListEmptyComponent={
            <Text style={[styles.emptyHint, { color: colors.secondaryText }]}>No results for "{query}".</Text>
          }
        />
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  recentAvatars: { flexDirection: 'row', padding: 15 },
  searchBar: { flexDirection: 'row', alignItems: 'center', margin: 12, borderRadius: 10, paddingHorizontal: 12, height: 40 },
  input: { flex: 1, marginLeft: 8, fontSize: 15 },
  emptyHint: { textAlign: 'center', marginTop: 40, fontSize: 13, paddingHorizontal: 20 },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8, paddingHorizontal: 16 },
  rowText: { fontSize: 17, marginLeft: 12, fontWeight: '500' },
  messagePreview: { marginLeft: 12, flex: 1 },
  snippet: { fontSize: 13, marginTop: 2 },
});
