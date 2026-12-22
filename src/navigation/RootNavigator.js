import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuth } from '../context/AuthContext';

import WelcomeScreen from '../screens/auth/WelcomeScreen';
import PhoneNumberScreen from '../screens/auth/PhoneNumberScreen';
import VerificationCodeScreen from '../screens/auth/VerificationCodeScreen';

import MainTabNavigator from './MainTabNavigator';

import GlobalSearchScreen from '../screens/chats/GlobalSearchScreen';
import NewMessageScreen from '../screens/chats/NewMessageScreen';
import PrivateChatScreen from '../screens/chats/PrivateChatScreen';

import ContactProfileScreen from '../screens/contacts/ContactProfileScreen';

import SharedMediaScreen from '../screens/media/SharedMediaScreen';
import MediaViewerScreen from '../screens/media/MediaViewerScreen';

import GroupChatScreen from '../screens/groups/GroupChatScreen';
import GroupInfoScreen from '../screens/groups/GroupInfoScreen';
import NewGroupSelectMembersScreen from '../screens/groups/NewGroupSelectMembersScreen';
import NewGroupDetailsScreen from '../screens/groups/NewGroupDetailsScreen';

import ChannelFeedScreen from '../screens/channels/ChannelFeedScreen';
import ChannelInfoScreen from '../screens/channels/ChannelInfoScreen';
import NewChannelScreen from '../screens/channels/NewChannelScreen';

import ChatAppearanceScreen from '../screens/settings/ChatAppearanceScreen';

const Stack = createNativeStackNavigator();

// The whole app is one stack. We never show the default header (ScreenHeader
// draws our own Telegram-style header instead) and we switch which group of
// screens is available based on sign-in state - the standard React
// Navigation pattern for an auth flow. Signed-in users land on "MainTabs"
// (the Chats/Contacts/Settings bottom tab bar); every other screen below is
// pushed on top of it, which covers the tab bar, just like real Telegram.
export default function RootNavigator() {
  const { isSignedIn } = useAuth();

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {!isSignedIn ? (
        <Stack.Group>
          <Stack.Screen name="Welcome" component={WelcomeScreen} />
          <Stack.Screen name="PhoneNumber" component={PhoneNumberScreen} />
          <Stack.Screen name="VerificationCode" component={VerificationCodeScreen} />
        </Stack.Group>
      ) : (
        <Stack.Group>
          <Stack.Screen name="MainTabs" component={MainTabNavigator} />

          <Stack.Screen name="GlobalSearch" component={GlobalSearchScreen} />
          <Stack.Screen name="NewMessage" component={NewMessageScreen} options={{ presentation: 'modal' }} />
          <Stack.Screen name="PrivateChat" component={PrivateChatScreen} />


          <Stack.Screen name="ContactProfile" component={ContactProfileScreen} />

          <Stack.Screen name="SharedMedia" component={SharedMediaScreen} />
          <Stack.Screen
            name="MediaViewer"
            component={MediaViewerScreen}
            options={{ presentation: 'fullScreenModal', animation: 'fade' }}
          />

          <Stack.Screen name="GroupChat" component={GroupChatScreen} />
          <Stack.Screen name="GroupInfo" component={GroupInfoScreen} />

          <Stack.Screen name="NewGroupSelectMembers" component={NewGroupSelectMembersScreen} />
          <Stack.Screen name="NewGroupDetails" component={NewGroupDetailsScreen} />

          <Stack.Screen name="ChannelFeed" component={ChannelFeedScreen} />
          <Stack.Screen name="ChannelInfo" component={ChannelInfoScreen} />
          <Stack.Screen name="NewChannel" component={NewChannelScreen} />

          <Stack.Screen name="ChatAppearance" component={ChatAppearanceScreen} />

        </Stack.Group>
      )}
    </Stack.Navigator>
  );
}
