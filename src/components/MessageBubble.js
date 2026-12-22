import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, useWindowDimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppTheme } from '../context/ThemeContext';
import { outgoingBubbleColors, getAvatarColor } from '../constants/colors';
import { getPerson } from '../utils/people';
import { messageTime } from '../utils/messageTime';
import { mediaSource } from '../utils/demoMedia';
import Avatar from './Avatar';

// Reusable UI component: the message object determines its content, position,
// tint, sender name, timestamp and outgoing read indicator.
export default function MessageBubble({ message, showSenderName = false, showAvatar = false, onOpenMedia, isHighlighted = false }) {
  const { colors, mode, accentKey, fontSize } = useAppTheme();
  const isOutgoing = message.senderId === 'me';
  const sender = isOutgoing ? null : getPerson(message.senderId);
  const bubbleColor = isOutgoing ? outgoingBubbleColors[accentKey][mode] : colors.incomingBubble;
  const textColor = isOutgoing ? colors.outgoingText : colors.incomingText;
  const metaColor = isOutgoing && mode === 'dark' ? 'rgba(255,255,255,0.72)' : colors.secondaryText;
  const isImage = message.type === 'image' && !!message.mediaUri;

  return (
    <View style={[styles.row, { justifyContent: isOutgoing ? 'flex-end' : 'flex-start' }]}>
      {showAvatar && sender && (
        <View style={styles.avatarWrap}><Avatar id={sender.id} name={sender.name} size={28} /></View>
      )}
      <View style={[
        styles.bubble,
        { backgroundColor: bubbleColor },
        isOutgoing ? styles.bubbleOutgoing : styles.bubbleIncoming,
        isImage && { paddingHorizontal: 5, paddingTop: 5 },
        isHighlighted && { borderColor: colors.tickRead, borderWidth: 1 },
      ]}>
        {showSenderName && sender && (
          <Text numberOfLines={1} style={[styles.senderName, { color: getAvatarColor(sender.id), fontSize: fontSize - 2 }]}>{sender.name}</Text>
        )}
        {isImage ? (
          <ImageMessage message={message} textColor={textColor} fontSize={fontSize} onOpenMedia={onOpenMedia} />
        ) : message.type === 'file' ? (
          <View style={styles.fileRow}>
            <Ionicons name="document-text" size={27} color={textColor} />
            <Text style={{ color: textColor, fontSize, flexShrink: 1 }}>{message.fileName || 'File'}</Text>
          </View>
        ) : (
          <Text style={[styles.text, { color: textColor, fontSize, lineHeight: fontSize + 5 }]}>{message.text}</Text>
        )}
        <View style={styles.metaRow}>
          <Text style={{ color: metaColor, fontSize: Math.max(11, fontSize - 5) }}>{messageTime(message)}</Text>
          {isOutgoing && (
            <Ionicons name={message.status === 'read' ? 'checkmark-done' : 'checkmark'} size={fontSize - 2}
              color={message.status === 'read' && mode === 'light' ? colors.tickRead : metaColor} style={styles.tick} />
          )}
        </View>
      </View>
    </View>
  );
}

function ImageMessage({ message, textColor, fontSize, onOpenMedia }) {
  const { width } = useWindowDimensions();
  const imageWidth = Math.min(width * 0.64, 300);
  const ratio = message.width && message.height ? message.width / message.height : 4 / 3;
  return (
    <TouchableOpacity activeOpacity={0.8} onPress={() => onOpenMedia?.(message)} style={{ width: imageWidth }}>
      <Image source={mediaSource(message.mediaUri)}
        style={{ width: imageWidth, height: Math.max(100, Math.min(250, imageWidth / ratio)), borderRadius: 10 }}
        resizeMode="contain" />
      {!!message.text && <Text style={[styles.text, { color: textColor, fontSize, marginTop: 6, paddingHorizontal: 4 }]}>{message.text}</Text>}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: { paddingHorizontal: 10, marginVertical: 2, flexDirection: 'row' },
  bubble: { maxWidth: '84%', borderRadius: 18, paddingHorizontal: 11, paddingVertical: 6, elevation: 1 },
  avatarWrap: { marginRight: 6, alignSelf: 'flex-end' },
  bubbleIncoming: { borderBottomLeftRadius: 4 },
  bubbleOutgoing: { borderBottomRightRadius: 4 },
  senderName: { fontWeight: '700', marginBottom: 2 },
  text: { textAlign: 'left' },
  metaRow: { flexDirection: 'row', alignSelf: 'flex-end', alignItems: 'center', marginTop: 2 },
  tick: { marginLeft: 4 },
  fileRow: { flexDirection: 'row', alignItems: 'center', gap: 8, maxWidth: 210 },
});
