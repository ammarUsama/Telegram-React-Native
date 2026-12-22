import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppTheme } from '../context/ThemeContext';

// Shared iOS-style header. The name and photo both open the chat profile.
export default function ScreenHeader({ title, subtitle, onBack, avatar, onTitlePress, actions = [], accentTitle = false }) {
  const insets = useSafeAreaInsets();
  const { colors, accentColor } = useAppTheme();
  const glass = { backgroundColor: colors.inputBackground, borderColor: colors.divider };
  const TitleWrapper = onTitlePress ? TouchableOpacity : View;

  return (
    <View style={[styles.wrapper, { backgroundColor: colors.background, paddingTop: insets.top + 5 }]}>
      <View style={styles.row}>
        {onBack ? (
          <TouchableOpacity accessibilityLabel="Back" onPress={onBack} style={[styles.button, glass]}>
            <Ionicons name="chevron-back" size={24} color={colors.text} />
          </TouchableOpacity>
        ) : <View style={styles.spacer} />}
        {avatar && <TouchableOpacity onPress={onTitlePress} disabled={!onTitlePress} style={styles.avatar}>{avatar}</TouchableOpacity>}
        <TitleWrapper {...(onTitlePress ? { onPress: onTitlePress } : {})} style={[styles.titleWrapper, avatar && { alignItems: 'flex-start' }]}>
          <Text numberOfLines={1} style={[styles.title, { color: accentTitle ? accentColor : colors.text }]}>{title}</Text>
          {!!subtitle && <Text numberOfLines={1} style={[styles.subtitle, { color: colors.secondaryText }]}>{subtitle}</Text>}
        </TitleWrapper>
        {actions.map((action, index) => (
          <TouchableOpacity key={index} onPress={action.onPress} style={[styles.button, glass]}>
            <Ionicons name={action.icon} size={23} color={accentColor} />
          </TouchableOpacity>
        ))}
        {!avatar && !actions.length && <View style={styles.spacer} />}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { paddingBottom: 8 },
  row: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, gap: 8, minHeight: 48 },
  button: { width: 44, height: 44, borderRadius: 14, alignItems: 'center', justifyContent: 'center', borderWidth: 0.7 },
  spacer: { width: 44 },
  titleWrapper: { flex: 1, minWidth: 0, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 5 },
  titlePill: { borderRadius: 25, borderWidth: 0.7, paddingVertical: 6, paddingHorizontal: 10, minHeight: 44 },
  title: { fontSize: 17, fontWeight: '600', textAlign: 'center' },
  subtitle: { fontSize: 12, marginTop: 1, textAlign: 'center' },
  avatar: { padding: 2 },
});
