import React, { useMemo, useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import SearchBar from '../../components/SearchBar';
import ScreenContainer from '../../components/ScreenContainer';
import ScreenHeader from '../../components/ScreenHeader';
import Avatar from '../../components/Avatar';
import { useAppTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import { contacts } from '../../data/contacts';

// Screen 6 - Contacts. Also the app's "Contacts" tab root.
// Sorted alphabetically. Tapping a contact opens a private chat with them.
export default function ContactsScreen({ navigation }) {
  const { colors } = useAppTheme();
  const { t } = useLanguage();

  const [query, setQuery] = useState('');
  const sorted = useMemo(() => [...contacts].filter(c => c.name.toLowerCase().includes(query.toLowerCase())).sort((a, b) => a.name.localeCompare(b.name)), [query]);

  return (
    <ScreenContainer safeBottom={false}>
      <ScreenHeader title={t('contacts')} />
      <SearchBar value={query} onChangeText={setQuery} />
      <FlatList
        contentContainerStyle={{ paddingBottom: 12 }}
        data={sorted}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.row, { borderBottomColor: colors.divider }]}
            onPress={() => navigation.navigate('PrivateChat', { contactId: item.id })}
          >
            <Avatar id={item.id} name={item.name} size={48} online={item.status === 'online'} />
            <View style={styles.textBlock}>
              <Text style={[styles.name, { color: colors.text }]}>{item.name}</Text>
              <Text style={[styles.status, { color: colors.secondaryText }]}>{item.status}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8, paddingHorizontal: 16, borderBottomWidth: 0.5 },
  textBlock: { marginLeft: 14 },
  name: { fontSize: 17, fontWeight: '500' },
  status: { fontSize: 13, marginTop: 2 },
});
