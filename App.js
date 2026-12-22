import React from 'react';
import { View, ActivityIndicator, I18nManager } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { ThemeProvider, useAppTheme } from './src/context/ThemeContext';
import { AuthProvider, useAuth } from './src/context/AuthContext';
import { ChatsProvider, useChats } from './src/context/ChatsContext';
import { LanguageProvider } from './src/context/LanguageContext';
import RootNavigator from './src/navigation/RootNavigator';

// The interface keeps fixed physical left/right positions on Arabic devices.
// Native RTL settings are applied after a full process restart.
I18nManager.allowRTL(false);
I18nManager.forceRTL(false);
I18nManager.swapLeftAndRightInRTL(false);

export default function App() {
  return (
    <SafeAreaProvider style={{ flex: 1, direction: 'ltr' }}>
      <ThemeProvider>
        <LanguageProvider>
          <AuthProvider>
            <ChatsProvider>
              <AppShell />
            </ChatsProvider>
          </AuthProvider>
        </LanguageProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

// Reads the current theme so the OS status bar (clock/battery icons) always
// stays readable, even after the user changes Chat Appearance. Also waits
// for AsyncStorage to finish loading (auth/profile/chats/settings) before
// mounting the navigator, so a signed-in user never flashes the Welcome
// screen before landing back on their restored Chat List.
function AppShell() {
  const { mode, colors } = useAppTheme();
  const { isHydrated: authHydrated } = useAuth();
  const { isHydrated: chatsHydrated } = useChats();

  if (!authHydrated || !chatsHydrated) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background }}>
        <ActivityIndicator color={colors.text} />
      </View>
    );
  }

  return (
    <NavigationContainer direction="ltr" theme={{ ...(mode === 'dark' ? DarkTheme : DefaultTheme), colors: { ...(mode === 'dark' ? DarkTheme : DefaultTheme).colors, background: colors.background, card: colors.background, text: colors.text, border: colors.divider } }}>
      <StatusBar style={mode === 'dark' ? 'light' : 'dark'} />
      <RootNavigator />
    </NavigationContainer>
  );
}
