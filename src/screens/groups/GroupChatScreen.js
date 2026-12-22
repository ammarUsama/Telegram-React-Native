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

// Screen 12 – Group Chat. It reuses the same Bubble and Composer as Screen 8.
export default function GroupChatScreen({ route, navigation }) {
  const { groupId, highlightMessageId } = route.params;
  const { getMessages, sendMessage, markChatRead, groupsList } = useChats();
  const group = groupsList.find(g => g.id === groupId);
  const messages = getMessages(groupId);
  const listRef = useRef(null);

  useEffect(() => { markChatRead(groupId); }, [groupId]);

  if (!group) return null;

  function openMedia(message) {
    Keyboard.dismiss();
    navigation.navigate('MediaViewer', { chatId: groupId, messageId: message.id });
  }

  return (
    <ScreenContainer>
      <ScreenHeader title={group.name} subtitle={group.memberIds.length + ' members'}
        onBack={() => navigation.goBack()} onTitlePress={() => navigation.navigate('GroupInfo', { groupId })}
        avatar={<Avatar id={groupId} name={group.name} size={42} type="group" />} />
      <View style={styles.flex}>
        <ChatWallpaper>
          <FlatList ref={listRef} style={styles.flex} data={messages}
            keyboardShouldPersistTaps="handled" keyExtractor={item => item.id}
            renderItem={({ item, index }) => (
              <View>
                <DateSeparator message={item} previous={messages[index - 1]} />
                <MessageBubble message={item} showSenderName showAvatar onOpenMedia={openMedia} isHighlighted={item.id === highlightMessageId} />
              </View>
            )}
            contentContainerStyle={styles.list}
            onLayout={() => listRef.current?.scrollToEnd({ animated: false })}
            onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: false })}
          />
          <MessageComposer onSend={text => sendMessage(groupId, text)} />
        </ChatWallpaper>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  list: { paddingVertical: 10, flexGrow: 1, justifyContent: 'flex-end' },
});
