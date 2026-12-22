import { messageTime } from '../../utils/messageTime';
import { mediaSource } from '../../utils/demoMedia';
import React, { useEffect } from 'react';
import { View, Text, Image, FlatList, StyleSheet, TouchableOpacity, Keyboard } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ScreenContainer from '../../components/ScreenContainer';
import ScreenHeader from '../../components/ScreenHeader';
import ChatWallpaper from '../../components/ChatWallpaper';
import Avatar from '../../components/Avatar';
import { useAppTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import { useChats } from '../../context/ChatsContext';

// Screen 16 - Channel Feed.
// A local broadcast feed with two post types and interactive reactions.
export default function ChannelFeedScreen({ route, navigation }) {
  const { channelId } = route.params;
  const { colors, accentColor } = useAppTheme();
  const { t } = useLanguage();
  const { channelsList, toggleChannelPostReaction, chatMeta, toggleMuted, markChatRead } = useChats();
  const channel = channelsList.find((c) => c.id === channelId);

  useEffect(() => { markChatRead(channelId); }, [channelId]);

  if (!channel) return null;

  const postsByTime = [...channel.posts].sort((a, b) => a.ts - b.ts);

  function openMedia(post) {
    Keyboard.dismiss();
    if (post.type === 'image') navigation.navigate('MediaViewer', { chatId: channelId, messageId: post.id, isChannel: true });

  }

  return (
    <ScreenContainer>
      <ScreenHeader
        title={channel.name}
        subtitle={`${formatCount(channel.subscriberCount)} subscribers`}
        onBack={() => navigation.goBack()}
        onTitlePress={() => navigation.navigate('ChannelInfo', { channelId })}
        avatar={<Avatar id={channel.id} name={channel.name} size={42} type="channel" />}
      />

      <View style={styles.flex}>
        <ChatWallpaper>
        <FlatList
          style={styles.flex}
          keyboardShouldPersistTaps="handled"


          data={postsByTime}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <View
              style={[styles.post, { backgroundColor: colors.incomingBubble }]}
            >
              <View style={styles.postHeader}>
                <Avatar id={channel.id} name={channel.name} size={28} type="channel" />
                <Text style={[styles.channelName, { color: colors.text }]}>{channel.name}</Text>
              </View>

              {item.type === 'image' && item.mediaUri && (
                <TouchableOpacity onPress={() => openMedia(item)}><Image source={mediaSource(item.mediaUri)} style={styles.postImage} resizeMode="contain" /></TouchableOpacity>
              )}
              {item.type === 'image' && !item.mediaUri && (
                <View style={[styles.postImage, styles.postImagePlaceholder, { backgroundColor: item.imageColor }]}>
                  <Ionicons name="image" size={36} color="rgba(255,255,255,0.8)" />
                </View>
              )}
              {(item.text || item.caption) ? (
                <Text style={[styles.postText, { color: colors.text }]}>{item.caption || item.text}</Text>
              ) : null}

              <View style={styles.postMeta}>
                <View style={styles.reactionsRow}>
                  {(item.reactions || []).map((reaction) => (
                    <TouchableOpacity
                      key={reaction.emoji}
                      onPress={() => toggleChannelPostReaction(channelId, item.id, reaction.emoji)}
                      style={[
                        styles.reactionChip,
                        { backgroundColor: colors.background, borderColor: item.myReaction === reaction.emoji ? accentColor : colors.divider },
                      ]}
                    >
                      <Text style={styles.reactionEmoji}>{reaction.emoji}</Text>
                      <Text style={[styles.reactionCount, { color: colors.secondaryText }]}>{reaction.count}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
                <View style={styles.statsRow}>
                  <Ionicons name="eye-outline" size={13} color={colors.secondaryText} />
                  <Text style={[styles.statsText, { color: colors.secondaryText }]}>{formatCount(item.views)}</Text>
                  <Text style={[styles.statsText, { color: colors.secondaryText, marginLeft: 8 }]}>{messageTime(item)}</Text>
                </View>
              </View>
            </View>
          )}
        />
        {<TouchableOpacity style={[styles.channelFooter, { backgroundColor: colors.inputBackground, borderColor: colors.divider }]} onPress={() => toggleMuted(channelId)}><Text style={{ color: colors.text, fontSize: 16, fontWeight: '500' }}>{chatMeta[channelId]?.muted ? t('unmute') : t('mute')}</Text></TouchableOpacity>}
        </ChatWallpaper>

      </View>
    </ScreenContainer>
  );
}

function formatCount(n) {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}K`;
  return String(n);
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  list: { padding: 12 },
  post: { borderRadius: 17, padding: 10, marginBottom: 6, width: '88%', alignSelf: 'flex-start' },
  channelFooter: { alignSelf: 'center', marginVertical: 12, marginBottom: 10, paddingHorizontal: 42, paddingVertical: 12, borderRadius: 25, borderWidth: 0.7 },
  postHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  channelName: { fontWeight: '700', marginLeft: 8, fontSize: 14 },
  postImage: { width: '100%', height: 180, borderRadius: 10, marginBottom: 8 },
  postImagePlaceholder: { alignItems: 'center', justifyContent: 'center' },
  filePill: { flexDirection: 'row', alignItems: 'center', borderWidth: 0.5, borderRadius: 10, padding: 10, marginBottom: 8 },
  fileName: { fontSize: 14, marginLeft: 8, flex: 1 },
  postText: { fontSize: 16, lineHeight: 22, marginBottom: 10 },
  postMeta: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  reactionsRow: { flexDirection: 'row' },
  reactionChip: { flexDirection: 'row', alignItems: 'center', borderWidth: 0.5, borderRadius: 14, paddingHorizontal: 8, paddingVertical: 3, marginRight: 6 },
  reactionEmoji: { fontSize: 13 },
  reactionCount: { fontSize: 12, marginLeft: 4 },
  statsRow: { flexDirection: 'row', alignItems: 'center' },
  statsText: { fontSize: 12, marginLeft: 3 },
});
