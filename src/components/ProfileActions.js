import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppTheme } from '../context/ThemeContext';

export default function ProfileActions({ actions }) {
  const { colors, accentColor } = useAppTheme();
  return <View style={styles.row}>{actions.map(action => (
    <TouchableOpacity key={action.label} style={[styles.tile, { backgroundColor: colors.chatListBackground }]} onPress={action.onPress}>
      <Ionicons name={action.icon} size={24} color={accentColor} />
      <Text numberOfLines={1} style={[styles.label, { color: accentColor }]}>{action.label}</Text>
    </TouchableOpacity>
  ))}</View>;
}
const styles = StyleSheet.create({
  row: { flexDirection: 'row', paddingHorizontal: 16, gap: 8, marginBottom: 18 },
  tile: { flex: 1, height: 67, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  label: { fontSize: 12, marginTop: 5, textAlign: 'center' },
});
