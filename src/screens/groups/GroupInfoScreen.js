import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import ProfileActions from '../../components/ProfileActions';
import ScreenContainer from '../../components/ScreenContainer';
import ScreenHeader from '../../components/ScreenHeader';
import Avatar from '../../components/Avatar';
import Card from '../../components/Card';
import SectionLabel from '../../components/SectionLabel';
import { useAppTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import { useChats } from '../../context/ChatsContext';
import { getPerson } from '../../utils/people';

// Screen 13 - Group Information.
export default function GroupInfoScreen({ route, navigation }) {
  const { groupId } = route.params;
  const { colors } = useAppTheme();
  const { t } = useLanguage();
  const { groupsList } = useChats();
  const group = groupsList.find((g) => g.id === groupId);
  if (!group) return null;

  return (
    <ScreenContainer>
      <ScreenHeader title="" onBack={() => navigation.goBack()} />
      <ScrollView keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <Avatar id={group.id} name={group.name} size={110} type="group" />
          <Text style={[styles.name, { color: colors.text }]}>{group.name}</Text>
          <Text style={[styles.meta, { color: colors.secondaryText }]}>{group.memberIds.length} members</Text>
        </View>

        <ProfileActions actions={[

          { icon: 'images-outline', label: 'Media', onPress: () => navigation.navigate('SharedMedia', { chatId: group.id, title: group.name }) },
          { icon: 'chatbubbles-outline', label: 'Chat', onPress: () => navigation.goBack() },
        ]} />

        <SectionLabel>{t('description').toUpperCase()}</SectionLabel>
        <Card style={styles.descriptionCard}>
          <Text style={{ color: colors.text, fontSize: 14, lineHeight: 20 }}>{group.description}</Text>
        </Card>

        <SectionLabel>{group.memberIds.length} MEMBERS</SectionLabel>
        <Card>
          {group.memberIds.map((memberId, index) => {
            const person = getPerson(memberId);
            const memberIsAdmin = memberId === group.adminId;
            return (
              <View
                key={memberId}
                style={[
                  styles.memberRow,
                  index < group.memberIds.length - 1 && { borderBottomColor: colors.divider, borderBottomWidth: 0.5 },
                ]}
              >
                <Avatar id={person.id} name={person.name} size={42} />
                <Text style={[styles.memberName, { color: colors.text }]}>
                  {memberId === 'me' ? 'You' : person.name}
                </Text>
                {memberIsAdmin && <Text style={[styles.adminTag, { color: colors.secondaryText }]}>admin</Text>}
              </View>
            );
          })}
        </Card>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: { alignItems: 'center', paddingVertical: 24 },
  name: { fontSize: 29, fontWeight: '700', marginTop: 14 },
  meta: { fontSize: 16, marginTop: 4 },
  quickAction: { alignItems: 'center', marginBottom: 16 },
  quickActionLabel: { fontSize: 12, marginTop: 6, fontWeight: '600' },
  descriptionCard: { padding: 14 },
  descriptionInput: { fontSize: 14, lineHeight: 20, minHeight: 40 },
  saveButton: { marginTop: 10, alignSelf: 'flex-start', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 16 },
  saveButtonText: { color: '#FFFFFF', fontWeight: '600', fontSize: 13 },
  memberRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, paddingHorizontal: 14 },
  memberName: { fontSize: 15, marginLeft: 12, flex: 1 },
  adminTag: { fontSize: 12 },
});
