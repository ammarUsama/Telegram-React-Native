import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import SearchBar from '../../components/SearchBar';
import ScreenContainer from '../../components/ScreenContainer';
import ScreenHeader from '../../components/ScreenHeader';
import Avatar from '../../components/Avatar';
import { useAppTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import { contacts } from '../../data/contacts';

// Screen 7 - New Message. Opened from the compose (pencil) button.
export default function NewMessageScreen({ navigation }) {
  const { colors, accentColor } = useAppTheme();
  const { t } = useLanguage();
  const [query, setQuery] = useState('');

  const actions = [
    { icon: 'people-outline', label: t('newGroup'), onPress: () => navigation.navigate('NewGroupSelectMembers') },
    { icon: 'megaphone-outline', label: t('newChannel'), onPress: () => navigation.navigate('NewChannel') },
  ];

  return (
    <ScreenContainer>
      <ScreenHeader title={t('newMessage')} onBack={() => navigation.goBack()} />
      <SearchBar value={query} onChangeText={setQuery} />
      <FlatList
        data={[...contacts].filter(c => c.name.toLowerCase().includes(query.toLowerCase())).sort((a,b) => a.name.localeCompare(b.name))}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={
          <View>
            {actions.map((action) => (
              <TouchableOpacity key={action.label} style={[styles.actionRow, { borderBottomColor: colors.divider }]} onPress={action.onPress}>
                <View style={[styles.actionIcon, { backgroundColor: 'transparent' }]}>
                  <Ionicons name={action.icon} size={25} color={accentColor} />
                </View>
                <Text style={[styles.actionLabel, { color: accentColor }]}>{action.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.row, { borderBottomColor: colors.divider }]}
            onPress={() => navigation.navigate('PrivateChat', { contactId: item.id })}
          >
            <Avatar id={item.id} name={item.name} size={46} online={item.status === 'online'} />
            <View style={{ flex: 1, marginLeft: 14 }}><Text style={[styles.name, { color: colors.text }]}>{item.name}</Text><Text style={{ color: colors.secondaryText, fontSize: 13, marginTop: 2 }}>{item.status}</Text></View>
          </TouchableOpacity>
        )}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  actionRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, paddingHorizontal: 16, borderBottomWidth: 0.5 },
  actionIcon: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  actionLabel: { fontSize: 17, fontWeight: '500', marginLeft: 14 },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, paddingHorizontal: 16, borderBottomWidth: 0.5 },
  name: { fontSize: 17 },
});
