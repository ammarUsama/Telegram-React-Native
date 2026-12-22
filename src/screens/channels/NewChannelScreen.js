import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, ScrollView, Keyboard } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ScreenContainer from '../../components/ScreenContainer';
import ScreenHeader from '../../components/ScreenHeader';
import { useAppTheme } from '../../context/ThemeContext';
import { useChats } from '../../context/ChatsContext';

// Screen 18 - New Channel.
// The entered name appears in the Channel Feed header, and the description
// appears on the Channel Information screen.
export default function NewChannelScreen({ navigation }) {
  const { colors, accentColor } = useAppTheme();
  const { createChannelAndChat } = useChats();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  function handleCreate() {
    if (!name.trim()) return;
    Keyboard.dismiss();
    const channel = createChannelAndChat({ name: name.trim(), description: description.trim() || 'No description yet.' });
    // Reset (not replace/navigate) so Back from the new channel's feed goes
    // to the Chat List, not back through the New Channel creation screen.
    navigation.reset({ index: 1, routes: [{ name: 'MainTabs' }, { name: 'ChannelFeed', params: { channelId: channel.id } }] });
  }

  return (
    <ScreenContainer>
      <ScreenHeader title="New Channel" onBack={() => navigation.goBack()} />

      <ScrollView style={{ flex: 1 }} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <View style={styles.photoRow}>
          <View style={[styles.photoPlaceholder, { backgroundColor: accentColor }]}>
            <Ionicons name="camera" size={26} color="#FFFFFF" />
          </View>
          <TextInput
            style={[styles.nameInput, { color: colors.text, borderBottomColor: colors.divider }]}
            placeholder="Channel name"
            placeholderTextColor={colors.placeholder}
            value={name}
            onChangeText={setName}
          />
        </View>

        <TextInput
          style={[styles.descriptionInput, { color: colors.text, borderColor: colors.divider }]}
          placeholder="Description (optional)"
          placeholderTextColor={colors.placeholder}
          value={description}
          onChangeText={setDescription}
          multiline
        />
      </ScrollView>

      <TouchableOpacity
        disabled={!name.trim()}
        style={[styles.createButton, { backgroundColor: name.trim() ? accentColor : colors.divider }]}
        onPress={handleCreate}
      >
        <Text style={styles.createButtonText}>Create Channel</Text>
      </TouchableOpacity>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, paddingTop: 30 },
  photoRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 24 },
  photoPlaceholder: { width: 76, height: 76, borderRadius: 38, alignItems: 'center', justifyContent: 'center' },
  nameInput: { textAlign: 'left', flex: 1, minWidth: 0, marginLeft: 16, fontSize: 18, borderBottomWidth: 0.5, paddingVertical: 12 },
  descriptionInput: { fontSize: 15, borderWidth: 1, borderRadius: 10, padding: 12, minHeight: 80, textAlignVertical: 'top' },
  createButton: { margin: 16, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
  createButtonText: { color: '#FFFFFF', fontWeight: '700', fontSize: 15 },
});
