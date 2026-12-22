import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ProfileActions from '../../components/ProfileActions';
import ScreenContainer from '../../components/ScreenContainer';
import ScreenHeader from '../../components/ScreenHeader';
import Avatar from '../../components/Avatar';
import Card from '../../components/Card';
import ListRow from '../../components/ListRow';
import SectionLabel from '../../components/SectionLabel';
import { useAppTheme } from '../../context/ThemeContext';
import { useChats } from '../../context/ChatsContext';
import { getContactById } from '../../data/contacts';

// Screen 9 - Contact Profile.
export default function ContactProfileScreen({ route, navigation }) {
  const { contactId } = route.params;
  const { colors, accentColor } = useAppTheme();
  const { chatMeta, toggleMuted } = useChats();
  const contact = getContactById(contactId);
  const muted = chatMeta[contactId]?.muted || false;

  const quickActions = [
    { icon: 'chatbubble-ellipses', label: 'Message', onPress: () => navigation.goBack() },


    { icon: 'images', label: 'Media', onPress: () => navigation.navigate('SharedMedia', { chatId: contactId, title: contact?.name }) },

  ];

  return (
    <ScreenContainer>
      <ScreenHeader title="" onBack={() => navigation.goBack()} />
      <ScrollView>
        <View style={styles.profileHeader}>
          <Avatar id={contactId} name={contact?.name} size={104} online={contact?.status === 'online'} />
          <Text style={[styles.name, { color: colors.text }]}>{contact?.name}</Text>
          <Text style={[styles.status, { color: colors.secondaryText }]}>{contact?.status}</Text>
        </View>

        <ProfileActions actions={quickActions} />

        <SectionLabel>INFO</SectionLabel>
        <Card>
          <ListRow icon="call-outline" label="Phone" value={contact?.phone} />
          <ListRow icon="at-outline" label="Username" value={contact?.username} />
          <ListRow icon="notifications-outline" label="Notifications" isSwitch switchValue={!muted} onSwitchChange={() => toggleMuted(contactId)} isLast />
        </Card>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  profileHeader: { alignItems: 'center', paddingVertical: 24 },
  name: { fontSize: 29, fontWeight: '700', marginTop: 14 },
  status: { fontSize: 16, marginTop: 4 },
  quickActions: { flexDirection: 'row', justifyContent: 'center', marginBottom: 16 },
  quickAction: { alignItems: 'center', marginHorizontal: 14 },
  quickActionTile: { width: 52, height: 52, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  quickActionLabel: { fontSize: 12, marginTop: 6, fontWeight: '600' },
});
