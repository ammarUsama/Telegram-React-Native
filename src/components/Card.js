import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useAppTheme } from '../context/ThemeContext';

// Rounded grouped-row container, e.g. a block of ListRows in Settings.
export default function Card({ children, style }) {
  const { colors } = useAppTheme();
  return <View style={[styles.card, { backgroundColor: colors.chatListBackground }, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  card: { borderRadius: 24, marginHorizontal: 16, overflow: 'hidden' },
});
