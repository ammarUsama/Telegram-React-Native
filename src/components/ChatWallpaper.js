import React from 'react';
import { Image, View, StyleSheet } from 'react-native';
import { useAppTheme } from '../context/ThemeContext';

const dark = require('../../assets/chat/wallpaper_dark.jpg');
const light = require('../../assets/chat/wallpaper_light.jpg');

export default function ChatWallpaper({ children, style }) {
  const { colors, mode } = useAppTheme();
  return (
    <View style={[styles.flex, { backgroundColor: colors.chatWallpaper }, style]}>
      <Image source={mode === 'dark' ? dark : light} resizeMode="cover" style={styles.image} />
      {children}
    </View>
  );
}
const styles = StyleSheet.create({
  flex: { flex: 1, overflow: 'hidden' },
  image: { ...StyleSheet.absoluteFill, width: '100%', height: '100%' },
});
