import React, { useEffect, useRef } from 'react';
import { View, FlatList, StyleSheet, Keyboard } from 'react-native';
import ScreenContainer from '../../components/ScreenContainer';
import ScreenHeader from '../../components/ScreenHeader';
import ChatWallpaper from '../../components/ChatWallpaper';
import Avatar from '../../components/Avatar';
import DateSeparator from '../../components/DateSeparator';
import MessageBubble from '../../components/MessageBubble';
import MessageComposer from '../../components/MessageComposer';
import { useChats } from '../../context/ChatsContext';
import { getContactById } from '../../data/contacts';

// Screen 8 – Private Chat.
export default function PrivateChatScreen({ route, navigation }) {
  const { contactId, highlightMessageId } = route.params;
  const { getMessages, sendMessage, markChatRead } = useChats();
  const contact = getContactById(contactId);
  const messages = getMessages(contactId);
  const listRef = useRef(null);

  useEffect(() => { markChatRead(contactId); }, [contactId]);

  function openMedia(message) {
    Keyboard.dismiss();
    navigation.navigate('MediaViewer', { chatId: contactId, messageId: message.id });
  }

  return (
    <ScreenContainer>
      <ScreenHeader title={contact?.name || 'Chat'} subtitle={contact?.status}
        onBack={() => navigation.goBack()} onTitlePress={() => navigation.navigate('ContactProfile', { contactId })}
        avatar={<Avatar id={contactId} name={contact?.name} size={42} online={contact?.status === 'online'} />} />
      <View style={styles.flex}>
        <ChatWallpaper>
          <FlatList ref={listRef} style={styles.flex} data={messages}
            keyboardShouldPersistTaps="handled" keyExtractor={item => item.id}
            renderItem={({ item, index }) => (
              <View>
                <DateSeparator message={item} previous={messages[index - 1]} />
                <MessageBubble message={item} onOpenMedia={openMedia} isHighlighted={item.id === highlightMessageId} />
              </View>
            )}
            contentContainerStyle={styles.list}
            onLayout={() => listRef.current?.scrollToEnd({ animated: false })}
            onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: false })}
          />
          <MessageComposer onSend={text => sendMessage(contactId, text)} />
        </ChatWallpaper>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  list: { paddingVertical: 10, flexGrow: 1, justifyContent: 'flex-end' },
});
