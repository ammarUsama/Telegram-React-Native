import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, ScrollView, Keyboard } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ScreenContainer from '../../components/ScreenContainer';
import ScreenHeader from '../../components/ScreenHeader';
import { useAppTheme } from '../../context/ThemeContext';
import { useChats } from '../../context/ChatsContext';
import { getPerson } from '../../utils/people';

// Screen 15 - New Group: Group Details.
// Creating the group uses the name typed here and the members selected on
// the previous screen, then opens the new group's chat immediately.
export default function NewGroupDetailsScreen({ route, navigation }) {
  const { memberIds } = route.params;
  const { colors, accentColor } = useAppTheme();
  const { createGroupAndChat } = useChats();
  const [name, setName] = useState('');

  const memberNames = memberIds.map((id) => getPerson(id).name).join(', ');

  function handleCreate() {
    const trimmed = name.trim();
    if (!trimmed) return;
    Keyboard.dismiss();
    const group = createGroupAndChat({ name: trimmed, memberIds });
    // Reset (not replace/navigate) so Back from the new group's chat goes to
    // the Chat List, not back through the New Group creation screens.
    navigation.reset({ index: 1, routes: [{ name: 'MainTabs' }, { name: 'GroupChat', params: { groupId: group.id } }] });
  }

  return (
    <ScreenContainer>
      <ScreenHeader title="New Group" onBack={() => navigation.goBack()} />

      <ScrollView style={{ flex: 1 }} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <View style={styles.photoRow}>
          <View style={[styles.photoPlaceholder, { backgroundColor: accentColor }]}>
            <Ionicons name="camera" size={26} color="#FFFFFF" />
          </View>
          <TextInput
            style={[styles.nameInput, { color: colors.text, borderBottomColor: colors.divider }]}
            placeholder="Group name"
            placeholderTextColor={colors.placeholder}
            value={name}
            onChangeText={setName}
          />
        </View>

        <Text style={[styles.membersLabel, { color: colors.secondaryText }]}>
          {memberIds.length} member{memberIds.length > 1 ? 's' : ''}: {memberNames}
        </Text>
      </ScrollView>

      <TouchableOpacity
        disabled={!name.trim()}
        style={[styles.createButton, { backgroundColor: name.trim() ? accentColor : colors.divider }]}
        onPress={handleCreate}
      >
        <Text style={styles.createButtonText}>Create</Text>
      </TouchableOpacity>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, paddingTop: 30 },
  photoRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 24 },
  photoPlaceholder: { width: 76, height: 76, borderRadius: 38, alignItems: 'center', justifyContent: 'center' },
  nameInput: { textAlign: 'left', flex: 1, minWidth: 0, marginLeft: 16, fontSize: 18, borderBottomWidth: 0.5, paddingVertical: 12 },
  membersLabel: { fontSize: 13, lineHeight: 19 },
  createButton: { margin: 16, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
  createButtonText: { color: '#FFFFFF', fontWeight: '700', fontSize: 15 },
});
