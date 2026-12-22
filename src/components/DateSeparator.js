import React from 'react';
import { View, Text } from 'react-native';
import { useAppTheme } from '../context/ThemeContext';
import { dayLabel } from '../utils/messageTime';

export default function DateSeparator({ message, previous }) {
  const { colors } = useAppTheme();
  const label = dayLabel(message.ts);
  if (!label || (previous && new Date(previous.ts).toDateString() === new Date(message.ts).toDateString())) return null;
  return <View style={{ alignItems: 'center', marginVertical: 8 }}>
    <Text style={{ backgroundColor: colors.dateSeparatorBackground, color: colors.dateSeparatorText, fontSize: 12, paddingHorizontal: 12, paddingVertical: 4, borderRadius: 10 }}>{label}</Text>
  </View>;
}
