import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { useAppTheme } from '../context/ThemeContext';

// Small uppercase label above a group of ListRows, e.g. "NOTIFICATIONS".
export default function SectionLabel({ children }) {
  const { colors } = useAppTheme();
  return <Text style={[styles.label, { color: colors.secondaryText }]}>{children}</Text>;
}

const styles = StyleSheet.create({
  label: { fontSize: 13, fontWeight: '600', marginTop: 18, marginBottom: 6, marginLeft: 16, letterSpacing: 0.3 },
});
