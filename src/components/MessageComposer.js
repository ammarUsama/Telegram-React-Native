import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppTheme } from '../context/ThemeContext';

// Shared by the private chat and group chat. Sending creates a local message.
export default function MessageComposer({ onSend }) {
  const { colors, accentColor } = useAppTheme();
  const [draft, setDraft] = useState('');
  const canSend = Boolean(draft.trim());

  function send() {
    if (!canSend) return;
    onSend(draft.trim());
    setDraft('');
  }

  return (
    <View style={{ paddingBottom: 5, backgroundColor: colors.background }}>
      <View style={[styles.composerRow, { backgroundColor: colors.headerBackground, borderTopColor: colors.divider }]}>
        <View style={[styles.inputWrap, { backgroundColor: colors.inputBackground }]}>
          <TextInput
            style={[styles.input, { color: colors.text }]}
            placeholder="Message"
            placeholderTextColor={colors.placeholder}
            value={draft}
            onChangeText={setDraft}
            multiline
          />
        </View>
        <TouchableOpacity accessibilityLabel="Send message" disabled={!canSend} onPress={send}
          style={[styles.sendButton, { backgroundColor: canSend ? accentColor : colors.inputBackground }]}>
          <Ionicons name="send" color={canSend ? '#FFFFFF' : colors.secondaryText} size={20} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  composerRow: { flexDirection: 'row', alignItems: 'flex-end', paddingHorizontal: 12, paddingVertical: 6, gap: 7 },
  inputWrap: { flex: 1, borderRadius: 24, paddingHorizontal: 15, paddingVertical: 10, minHeight: 42, maxHeight: 110 },
  input: { fontSize: 16, padding: 0, textAlign: 'left', maxHeight: 90 },
  sendButton: { width: 42, height: 42, borderRadius: 21, alignItems: 'center', justifyContent: 'center' },
});
