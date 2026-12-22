import React, { useMemo, useState } from 'react';
import { View, Text, TextInput, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ScreenContainer from '../../components/ScreenContainer';
import ScreenHeader from '../../components/ScreenHeader';
import Avatar from '../../components/Avatar';
import { useAppTheme } from '../../context/ThemeContext';
import { contacts } from '../../data/contacts';

// Screen 14 - New Group: Select Members.
// Tapping a contact toggles its checkmark. "Next" only enables once at
// least one contact is selected, matching the project requirement.
export default function NewGroupSelectMembersScreen({ navigation }) {
  const { colors, accentColor } = useAppTheme();
  const [query, setQuery] = useState('');
  const [selectedIds, setSelectedIds] = useState([]);

  const filtered = useMemo(
    () => contacts.filter((c) => c.name.toLowerCase().includes(query.toLowerCase())),
    [query]
  );

  function toggle(id) {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]));
  }

  const canContinue = selectedIds.length > 0;

  return (
    <ScreenContainer>
      <ScreenHeader
        title="Add Members"
        subtitle={selectedIds.length ? `${selectedIds.length} selected` : 'Select at least 1 contact'}
        onBack={() => navigation.goBack()}
        actions={[
          {
            icon: 'arrow-forward-circle',
            onPress: () => canContinue && navigation.navigate('NewGroupDetails', { memberIds: selectedIds }),
          },
        ]}
      />

      <View style={[styles.searchBar, { backgroundColor: colors.searchBackground }]}>
        <Ionicons name="search" size={16} color={colors.secondaryText} />
        <TextInput
          style={[styles.input, { color: colors.text }]}
          placeholder="Search contacts"
          placeholderTextColor={colors.placeholder}
          value={query}
          onChangeText={setQuery}
        />
      </View>

      <FlatList
        style={{ flex: 1 }}
        keyboardShouldPersistTaps="handled"
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => {
          const selected = selectedIds.includes(item.id);
          return (
            <TouchableOpacity style={[styles.row, { borderBottomColor: colors.divider }]} onPress={() => toggle(item.id)}>
              <Avatar id={item.id} name={item.name} size={46} />
              <Text style={[styles.name, { color: colors.text }]}>{item.name}</Text>
              <View
                style={[
                  styles.checkCircle,
                  { borderColor: selected ? accentColor : colors.secondaryText, backgroundColor: selected ? accentColor : 'transparent' },
                ]}
              >
                {selected && <Ionicons name="checkmark" size={14} color="#FFFFFF" />}
              </View>
            </TouchableOpacity>
          );
        }}
      />

      <TouchableOpacity
        disabled={!canContinue}
        style={[styles.nextButton, { backgroundColor: canContinue ? accentColor : colors.divider }]}
        onPress={() => navigation.navigate('NewGroupDetails', { memberIds: selectedIds })}
      >
        <Text style={styles.nextButtonText}>Next</Text>
        <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
      </TouchableOpacity>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  searchBar: { flexDirection: 'row', alignItems: 'center', margin: 12, borderRadius: 24, paddingHorizontal: 14, height: 44 },
  input: { textAlign: 'left', flex: 1, marginLeft: 8, fontSize: 14 },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, paddingHorizontal: 16, borderBottomWidth: 0.5 },
  name: { fontSize: 16, marginLeft: 14, flex: 1 },
  checkCircle: { width: 24, height: 24, borderRadius: 12, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  nextButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', margin: 16, height: 48, borderRadius: 24 },
  nextButtonText: { color: '#FFFFFF', fontWeight: '700', fontSize: 15, marginRight: 8 },
});
