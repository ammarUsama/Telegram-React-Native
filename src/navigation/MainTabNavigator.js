import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import ChatListScreen from '../screens/chats/ChatListScreen';
import ContactsScreen from '../screens/contacts/ContactsScreen';
import SettingsScreen from '../screens/settings/SettingsScreen';
import { useAppTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { useChats } from '../context/ChatsContext';

const Tab = createBottomTabNavigator();
const icons = { ContactsTab: 'person-circle', ChatsTab: 'chatbubbles', SettingsTab: 'settings-outline' };

function FloatingTabBar({ state, descriptors, navigation }) {
  const { colors, accentColor, mode } = useAppTheme();
  const { chatMeta } = useChats();
  const insets = useSafeAreaInsets();
  const unread = Object.values(chatMeta).reduce((sum, chat) => sum + (chat.unreadCount || 0), 0);
  return <View style={[styles.barArea, { paddingBottom: insets.bottom + 6, backgroundColor: colors.background }]}><View style={[styles.bar, { backgroundColor: colors.inputBackground, borderColor: colors.divider }]}>
    {state.routes.map((route, index) => {
      const selected = state.index === index;
      const label = descriptors[route.key].options.tabBarLabel;
      const color = selected ? accentColor : colors.text;
      return <TouchableOpacity key={route.key} accessibilityRole="tab" accessibilityState={{ selected }} style={[styles.tab, selected && { backgroundColor: colors.chatListBackground }]} onPress={() => {
        const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
        if (!selected && !event.defaultPrevented) navigation.navigate(route.name);
      }}>
        <View><Ionicons name={icons[route.name]} size={27} color={color} />{route.name === 'ChatsTab' && unread > 0 && <View style={styles.badge}><Text style={styles.badgeText}>{unread > 99 ? '99+' : unread}</Text></View>}</View>
        <Text numberOfLines={1} style={[styles.label, { color }]}>{label}</Text>
      </TouchableOpacity>;
    })}
  </View></View>;
}

export default function MainTabNavigator() {
  const { t } = useLanguage();
  return <Tab.Navigator initialRouteName="ChatsTab" screenOptions={{ headerShown: false }} tabBar={props => <FloatingTabBar {...props} />}>
    <Tab.Screen name="ContactsTab" component={ContactsScreen} options={{ tabBarLabel: t('contacts') }} />
    <Tab.Screen name="ChatsTab" component={ChatListScreen} options={{ tabBarLabel: t('chats') }} />
    <Tab.Screen name="SettingsTab" component={SettingsScreen} options={{ tabBarLabel: t('settings') }} />
  </Tab.Navigator>;
}
const styles = StyleSheet.create({
  barArea: { paddingTop: 5, paddingHorizontal: 12 },
  bar: { direction: 'ltr', flexDirection: 'row', height: 60, borderRadius: 19, borderWidth: 1, padding: 4 },
  tab: { flex: 1, borderRadius: 30, alignItems: 'center', justifyContent: 'center', gap: 3 }, label: { fontSize: 11, fontWeight: '500' },
  badge: { position: 'absolute', top: -4, left: 21, backgroundColor: '#FF453A', borderRadius: 10, paddingHorizontal: 5, minWidth: 17, height: 17, alignItems: 'center', justifyContent: 'center' }, badgeText: { color: 'white', fontSize: 10, fontWeight: '700' },
});
