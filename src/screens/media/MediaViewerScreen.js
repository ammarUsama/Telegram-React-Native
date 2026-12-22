import { mediaSource } from '../../utils/demoMedia';
import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useChats } from '../../context/ChatsContext';
import { extractImagesFromMessages, extractImagesFromChannelPosts } from '../../utils/media';


// Screen 11 - Media Viewer.
// Dark, full-screen viewer (matches Telegram) with left/right controls to
// move between this chat's actually-sent images, and a close button.
export default function MediaViewerScreen({ route, navigation }) {
  const { chatId, index, messageId, isChannel } = route.params;
  const insets = useSafeAreaInsets();
  const { getMessages, channelsList } = useChats();

  const images = isChannel
    ? extractImagesFromChannelPosts(channelsList.find((c) => c.id === chatId)?.posts || [])
    : extractImagesFromMessages(getMessages(chatId));
  const [current, setCurrent] = useState(() => messageId ? Math.max(0, images.findIndex(item => item.id === messageId)) : (index || 0));
  const image = images[current];

  function go(delta) {
    const next = current + delta;
    if (next >= 0 && next < images.length) setCurrent(next);
  }

  if (!image) {
    return (
      <View style={[styles.container, { paddingBottom: insets.bottom }]}>
        <TouchableOpacity style={{ marginTop: 70, padding: 20 }} onPress={() => navigation.goBack()}><Text style={styles.caption}>Close · No image to show.</Text></TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom }]}>
      <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
          <Ionicons name="close" size={28} color="#FFFFFF" />
        </TouchableOpacity>
        <View style={styles.headerText}>
          <Text style={styles.sender}>{image.senderName || channelsList.find(c => c.id === chatId)?.name || 'Media'}</Text>
          <Text style={styles.date}>{image.date}</Text>
        </View>
        <Text style={styles.counter}>{current + 1} / {images.length}</Text>
      </View>

      <View style={styles.imageArea}>
        {current > 0 && (
          <TouchableOpacity style={[styles.navButton, styles.navLeft]} onPress={() => go(-1)}>
            <Ionicons name="chevron-back" size={28} color="#FFFFFF" />
          </TouchableOpacity>
        )}

        <Image source={mediaSource(image.mediaUri)} style={styles.image} resizeMode="contain" />

        {current < images.length - 1 && (
          <TouchableOpacity style={[styles.navButton, styles.navRight]} onPress={() => go(1)}>
            <Ionicons name="chevron-forward" size={28} color="#FFFFFF" />
          </TouchableOpacity>
        )}
      </View>

      {image.caption ? <Text style={styles.caption}>{image.caption}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000000' },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingBottom: 12 },
  headerText: { flex: 1, marginLeft: 16 },
  sender: { color: '#FFFFFF', fontWeight: '600', fontSize: 15 },
  date: { color: 'rgba(255,255,255,0.6)', fontSize: 12, marginTop: 2 },
  counter: { color: 'rgba(255,255,255,0.6)', fontSize: 13 },
  imageArea: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  image: { width: '100%', height: '100%' },
  navButton: { position: 'absolute', zIndex: 2, top: '50%', marginTop: -20, padding: 10 },
  navLeft: { left: 4 },
  navRight: { right: 4 },
  caption: { color: '#FFFFFF', textAlign: 'center', paddingHorizontal: 24, paddingBottom: 30, fontSize: 14 },
});
