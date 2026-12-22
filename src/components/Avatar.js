import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { getAvatarColor } from '../constants/colors';
import { getInitials } from '../utils/people';

// Bundled, fictional AI-generated portraits and group/channel images.
const photos = {
  c1: require('../../assets/avatars/c1.jpg'),
  c2: require('../../assets/avatars/c2.jpg'),
  c3: require('../../assets/avatars/c3.jpg'),
  c4: require('../../assets/avatars/c4.jpg'),
  c5: require('../../assets/avatars/c5.jpg'),
  c6: require('../../assets/avatars/c6.jpg'),
  c7: require('../../assets/avatars/c7.jpg'),
  c8: require('../../assets/avatars/c8.jpg'),
  c9: require('../../assets/avatars/c9.jpg'),
  c10: require('../../assets/avatars/c10.jpg'),
  me: require('../../assets/avatars/me.jpg'),
  g1: require('../../assets/avatars/g1.jpg'),
  g2: require('../../assets/avatars/g2.jpg'),
  ch1: require('../../assets/avatars/ch1.jpg'),
};
const groupPhoto = require('../../assets/avatars/default-group.jpg');
const channelPhoto = require('../../assets/avatars/default-channel.jpg');

// Reuse the same picture wherever a person, group or channel appears.
export default function Avatar({ id, name, size = 50, online = false, photoUri = null, type = 'private' }) {
  const color = getAvatarColor(id);
  const initials = getInitials(name || '?');
  const source = photoUri ? { uri: photoUri } : photos[id] ||
    (type === 'group' ? groupPhoto : type === 'channel' ? channelPhoto : null);

  return (
    <View style={[styles.wrapper, { width: size, height: size }]}>
      {source ? (
        <Image source={source} resizeMode="cover" style={{ width: size, height: size, borderRadius: size / 2 }} />
      ) : (
        <LinearGradient colors={[color + 'CC', color]} style={[styles.circle, { width: size, height: size, borderRadius: size / 2 }]}>
          <Text style={[styles.initials, { fontSize: size * 0.38 }]}>{initials}</Text>
        </LinearGradient>
      )}
      {online && <View style={[styles.onlineDot, { width: size * 0.26, height: size * 0.26, borderRadius: size * 0.13 }]} />}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { alignItems: 'center', justifyContent: 'center' },
  circle: { alignItems: 'center', justifyCo ntent: 'center' },
  initials: { color: '#FFFFFF', fontWeight: '600' },
  onlineDot: {
    position: 'absolute',
    right: -1,
    bottom: -1,
    backgroundColor: '#4FAE4E',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
});
