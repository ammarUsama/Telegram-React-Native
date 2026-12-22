import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ChatWallpaper from '../../components/ChatWallpaper';
import ScreenContainer from '../../components/ScreenContainer';
import ScreenHeader from '../../components/ScreenHeader';
import MessageBubble from '../../components/MessageBubble';
import SectionLabel from '../../components/SectionLabel';
import Card from '../../components/Card';
import { useAppTheme } from '../../context/ThemeContext';
import { accents } from '../../constants/colors';

const previewMessages = [
  { id: 'p1', senderId: 'c1', text: 'This is how incoming messages look.', time: '09:40', status: 'read' },
  { id: 'p2', senderId: 'me', text: 'And this is how your messages look!', time: '09:41', status: 'read' },
];

// Screen 20 - Chat Appearance.
// Every control here writes straight into ThemeContext, so MessageBubble
// below (and every other screen) re-renders immediately with the new look.
export default function ChatAppearanceScreen({ navigation }) {
  const { colors, mode, setMode, accentKey, setAccentKey, textSizeKey, setTextSizeKey } = useAppTheme();

  return (
    <ScreenContainer>
      <ScreenHeader title="Chat Appearance" onBack={() => navigation.goBack()} />
      <ScrollView>
        <View style={[styles.previewWrap, { backgroundColor: colors.background }]}>
          <ChatWallpaper style={{ paddingVertical: 18, flex: 0 }}><MessageBubble message={previewMessages[0]} />
          <MessageBubble message={previewMessages[1]} /></ChatWallpaper>
        </View>

        <SectionLabel>THEME</SectionLabel>
        <Card style={styles.row}>
          <ThemeOption label="Light" active={mode === 'light'} onPress={() => setMode('light')} colors={colors} />
          <ThemeOption label="Dark" active={mode === 'dark'} onPress={() => setMode('dark')} colors={colors} />
        </Card>

        <SectionLabel>ACCENT COLOR</SectionLabel>
        <Card style={styles.accentRow}>
          {Object.entries(accents).map(([key, value]) => (
            <TouchableOpacity key={key} onPress={() => setAccentKey(key)} style={styles.accentSwatchWrap}>
              <View style={[styles.accentSwatch, { backgroundColor: value }]}>
                {accentKey === key && <Ionicons name="checkmark" size={18} color="#FFFFFF" />}
              </View>
            </TouchableOpacity>
          ))}
        </Card>

        <SectionLabel>TEXT SIZE</SectionLabel>
        <Card style={styles.row}>
          {['small', 'medium', 'large'].map((size) => (
            <TouchableOpacity
              key={size}
              style={[styles.sizeOption, textSizeKey === size && { borderColor: colors.text }]}
              onPress={() => setTextSizeKey(size)}
            >
              <Text style={[styles.sizeLabel, { color: colors.text, textTransform: 'capitalize' }]}>{size}</Text>
            </TouchableOpacity>
          ))}
        </Card>
      </ScrollView>
    </ScreenContainer>
  );
}

function ThemeOption({ label, active, onPress, colors }) {
  return (
    <TouchableOpacity style={styles.themeOption} onPress={onPress}>
      <View style={[styles.themeSwatch, { backgroundColor: label === 'Light' ? '#F8FAFC' : '#000000', borderColor: active ? colors.text : colors.divider }]} />
      <Text style={{ color: colors.text, marginTop: 6, fontSize: 13 }}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  previewWrap: { marginHorizontal: 16, borderRadius: 24, overflow: 'hidden', marginBottom: 8 },
  row: { flexDirection: 'row', justifyContent: 'space-around', paddingVertical: 16 },
  themeOption: { alignItems: 'center' },
  themeSwatch: { width: 56, height: 40, borderRadius: 8, borderWidth: 2 },
  accentRow: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-around', paddingVertical: 16 },
  accentSwatchWrap: { padding: 6 },
  accentSwatch: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  sizeOption: { paddingVertical: 10, paddingHorizontal: 14, borderRadius: 16, borderWidth: 1.5, borderColor: 'transparent' },
  sizeLabel: { fontSize: 14, fontWeight: '600' },
});
