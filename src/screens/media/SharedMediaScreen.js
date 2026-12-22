import { mediaSource } from '../../utils/demoMedia';
import React, { useState } from 'react';
import { View, Text, Image, FlatList, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ScreenContainer from '../../components/ScreenContainer';
import ScreenHeader from '../../components/ScreenHeader';
import { useAppTheme } from '../../context/ThemeContext';
import { useChats } from '../../context/ChatsContext';
import { extractImagesFromMessages, extractFilesFromMessages, extractLinksFromMessages, extractImagesFromChannelPosts } from '../../utils/media';

const TABS = ['Media', 'Files', 'Links'];
const GRID_SIZE = Dimensions.get('window').width / 3;

// Screen 10 - Shared Media. Three tabs for one conversation's shared
// content, derived live from the chat's actual messages (or a channel's
// actual posts) - never a static seed list - so it reflects whatever has
// really been sent, persists, and survives a restart along with the chat.
export default function SharedMediaScreen({ route, navigation }) {
  const { chatId, title } = route.params;
  const { colors, accentColor } = useAppTheme();
  const [tab, setTab] = useState('Media');
  const { chatMeta, getMessages, channelsList } = useChats();

  const isChannel = chatMeta[chatId]?.type === 'channel';
  const channel = isChannel ? channelsList.find((c) => c.id === chatId) : null;
  const messages = isChannel ? channel?.posts || [] : getMessages(chatId);

  const images = isChannel ? extractImagesFromChannelPosts(channel?.posts || []) : extractImagesFromMessages(messages);
  const files = extractFilesFromMessages(messages);
  const links = extractLinksFromMessages(messages);

  return (
    <ScreenContainer>
      <ScreenHeader title="Shared Media" subtitle={title} onBack={() => navigation.goBack()} />

      <View style={[styles.tabRow, { backgroundColor: colors.inputBackground }]}>
        {TABS.map((item) => (
          <TouchableOpacity key={item} style={[styles.tabButton, tab === item && { backgroundColor: colors.background }]} onPress={() => setTab(item)}>
            <Text style={[styles.tabText, { color: tab === item ? colors.text : colors.secondaryText }]}>{item}</Text>

          </TouchableOpacity>
        ))}
      </View>

      {tab === 'Media' && (
        <FlatList
          data={images}
          keyExtractor={(item) => item.id}
          numColumns={3}
          renderItem={({ item, index }) => (
            <TouchableOpacity style={styles.thumb} onPress={() => navigation.navigate('MediaViewer', { chatId, index, isChannel })}>
              <Image source={mediaSource(item.mediaUri)} style={styles.thumbImage} />
            </TouchableOpacity>
          )}
          ListEmptyComponent={<EmptyState colors={colors} text="No shared photos yet." />}
        />
      )}

      {tab === 'Files' && (
        <FlatList
          data={files}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={[styles.fileRow, { borderBottomColor: colors.divider }]} >
              <Ionicons name="document-text-outline" size={26} color={accentColor} />
              <View style={styles.fileInfo}>
                <Text style={[styles.fileName, { color: colors.text }]}>{item.name}</Text>
                {item.size ? <Text style={[styles.fileSize, { color: colors.secondaryText }]}>{item.size}</Text> : null}
              </View>
            </View>
          )}
          ListEmptyComponent={<EmptyState colors={colors} text="No shared files yet." />}
        />
      )}

      {tab === 'Links' && (
        <FlatList
          data={links}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={[styles.fileRow, { borderBottomColor: colors.divider }]}>
              <Ionicons name="link-outline" size={24} color={accentColor} />
              <View style={styles.fileInfo}>
                <Text style={[styles.fileName, { color: colors.text }]} numberOfLines={1}>{item.title.replace(/^https?:\/\//, '').split('/')[0]}</Text>
                <Text numberOfLines={1} style={{ color: accentColor, fontSize: 13, marginTop: 4 }}>{item.url}</Text>
              </View>
            </View>
          )}
          ListEmptyComponent={<EmptyState colors={colors} text="No shared links yet." />}
        />
      )}
    </ScreenContainer>
  );
}

function EmptyState({ colors, text }) {
  return <Text style={{ color: colors.secondaryText, textAlign: 'center', marginTop: 40 }}>{text}</Text>;
}

const styles = StyleSheet.create({
  tabRow: { flexDirection: 'row', margin: 15, borderRadius: 25, padding: 4 },
  tabButton: { flex: 1, alignItems: 'center', paddingVertical: 10, borderRadius: 24 },
  tabText: { fontSize: 14, fontWeight: '600' },
  tabIndicator: { height: 2, width: '60%', borderRadius: 1, marginTop: 6 },
  thumb: { width: GRID_SIZE, height: GRID_SIZE, borderWidth: 0.5, borderColor: 'rgba(0,0,0,0.05)' },
  thumbImage: { width: '100%', height: '100%' },
  fileRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, paddingHorizontal: 16, borderBottomWidth: 0.5 },
  fileInfo: { marginLeft: 14, flex: 1 },
  fileName: { fontSize: 15, fontWeight: '500' },
  fileSize: { fontSize: 12, marginTop: 2 },
});
