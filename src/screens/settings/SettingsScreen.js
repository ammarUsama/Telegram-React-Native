import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import ScreenContainer from '../../components/ScreenContainer';
import ScreenHeader from '../../components/ScreenHeader';
import Avatar from '../../components/Avatar';
import Card from '../../components/Card';
import ListRow from '../../components/ListRow';
import SectionLabel from '../../components/SectionLabel';
import { useAppTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';

// Screen 19 - Settings. Also the app's "Settings" tab root.
export default function SettingsScreen({ navigation }) {
  const { colors } = useAppTheme();
  const { t } = useLanguage();
  const { signOut, profile } = useAuth();

  return (
    <ScreenContainer safeBottom={false}>
      <ScreenHeader title={t('settings')} />
      <ScrollView contentContainerStyle={{ paddingBottom: 12 }}>
        <View style={styles.profile}>
          <Avatar id={profile.id} name={profile.name} size={105} photoUri={profile.photoUri} />
          <Text style={[styles.name, { color: colors.text }]}>{profile.name}</Text>
          <Text style={[styles.phone, { color: colors.secondaryText }]}>{'\u200E' + profile.phone}{profile.username ? ` · ${profile.username}` : ''}</Text>
        </View>

        <SectionLabel>{t('account').toUpperCase()}</SectionLabel>
        <Card>
          <ListRow icon="person" iconColor="#ED6657" label="Name" value={profile.name} />
          <ListRow
            icon="call" iconColor="#65C96B"
            label={t('phoneNumber')}
            value={profile.phone}
          />
          <ListRow
            icon="at" iconColor="#4789F4"
            label={t('username')}
            value={profile.username || t('addUsername')}
            isLast
          />
        </Card>

        <SectionLabel>{t('appearance').toUpperCase()}</SectionLabel>
        <Card>
          <ListRow
            icon="color-palette" iconColor="#8C65EB"
            label={t('chatAppearance')}
            
            onPress={() => navigation.navigate('ChatAppearance')}
            isLast
          />

        </Card>

        <SectionLabel>{t('general').toUpperCase()}</SectionLabel>
        <Card>

          <ListRow icon="log-out-outline" label={t('logOut')} danger onPress={signOut} isLast />
        </Card>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  profile: { alignItems: 'center', paddingVertical: 24 },
  name: { fontSize: 28, fontWeight: '700', marginTop: 12 },
  phone: { fontSize: 16, marginTop: 4 },
});
