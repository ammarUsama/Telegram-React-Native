import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import ProfileActions from '../../components/ProfileActions';
import ScreenContainer from '../../components/ScreenContainer';
import ScreenHeader from '../../components/ScreenHeader';
import Avatar from '../../components/Avatar';
import Card from '../../components/Card';
import ListRow from '../../components/ListRow';
import SectionLabel from '../../components/SectionLabel';
import { useAppTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import { useChats } from '../../context/ChatsContext';

// Screen 17 - Channel Information.
export default function ChannelInfoScreen({ route, navigation }) {
  const { channelId } = route.params;
  const { colors } = useAppTheme();
  const { t } = useLanguage();
  const { channelsList, chatMeta, toggleMuted } = useChats();
  const channel = channelsList.find((c) => c.id === channelId);
  if (!channel) return null;

  return (
    <ScreenContainer>
      <ScreenHeader title="" onBack={() => navigation.goBack()} />
      <ScrollView>
        <View style={styles.header}>
          <Avatar id={channel.id} name={channel.name} size={110} type="channel" />
          <Text style={[styles.name, { color: colors.text }]}>{channel.name}</Text>
          <Text style={[styles.meta, { color: colors.secondaryText }]}>{channel.subscriberCount.toLocaleString()} subscribers</Text>
        </View>

        <ProfileActions actions={[

          { icon: 'chatbubbles-outline', label: 'Channel', onPress: () => navigation.goBack() },
        ]} />
        <Card style={{ marginBottom: 12 }}><ListRow label="Notifications" isSwitch switchValue={!chatMeta[channelId]?.muted} onSwitchChange={() => toggleMuted(channelId)} isLast /></Card>
        <SectionLabel>{t('description').toUpperCase()}</SectionLabel>
        <Card style={styles.descriptionCard}>
          <Text style={{ color: colors.text, fontSize: 14, lineHeight: 20 }}>{channel.description}</Text>
        </Card>

        <SectionLabel>LINK</SectionLabel>
        <Card>
          <ListRow icon="link-outline" label={channel.link}  isLast />
        </Card>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: { alignItems: 'center', paddingVertical: 24 },
  name: { fontSize: 29, fontWeight: '700', marginTop: 14 },
  meta: { fontSize: 16, marginTop: 4 },
  descriptionCard: { padding: 14 },
  descriptionInput: { fontSize: 14, lineHeight: 20, minHeight: 40 },
  saveButton: { marginTop: 10, alignSelf: 'flex-start', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 16 },
  saveButtonText: { color: '#FFFFFF', fontWeight: '600', fontSize: 13 },
});
