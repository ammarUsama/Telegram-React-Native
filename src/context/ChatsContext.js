import React, { createContext, useContext, useEffect, useState } from 'react';
import { initialChatMeta, MAX_PINNED_CHATS } from '../data/chats';
import { initialMessages } from '../data/messages';
import { groups as seedGroups, createGroup } from '../data/groups';
import { channels as seedChannels, createChannel } from '../data/channels';
import { loadJSON, saveJSON, STORAGE_KEYS, scopedKey } from '../utils/storage';
import { useAuth } from './AuthContext';

const ChatsContext = createContext(null);
const seedMeta = Object.fromEntries(initialChatMeta.map(chat => [chat.id, chat]));
function newMeta(id, type = 'private') {
  return { id, type, pinned: false, muted: false, unreadCount: 0, createdAt: Date.now() };
}
function newMessage(senderId, text) {
  const ts = Date.now();
  return { id: 'm' + ts + '-' + Math.random().toString(36).slice(2, 8),
    senderId, text, ts, type: 'text', status: 'read' };
}

// Local data shared by all twenty screens; no network or real recipients.
export function ChatsProvider({ children }) {
  const { accountId } = useAuth();
  const [chatMeta, setChatMeta] = useState(seedMeta);
  const [messages, setMessages] = useState(initialMessages);
  const [groupsList, setGroupsList] = useState(seedGroups);
  const [channelsList, setChannelsList] = useState(seedChannels);
  const [loadedAccount, setLoadedAccount] = useState(undefined);
  const isHydrated = loadedAccount === accountId;

  useEffect(() => {
    let active = true;
    async function load() {
      const keys = [STORAGE_KEYS.chatMeta, STORAGE_KEYS.messages, STORAGE_KEYS.groups, STORAGE_KEYS.channels];
      const data = accountId
        ? await Promise.all(keys.map(key => loadJSON(scopedKey(accountId, key), null)))
        : [];
      if (!active) return;
      setChatMeta(data[0] || seedMeta);
      setMessages(data[1] || initialMessages);
      setGroupsList(data[2] || seedGroups);
      setChannelsList(data[3] || seedChannels);
      setLoadedAccount(accountId);
    }
    load();
    return () => { active = false; };
  }, [accountId]);

  useEffect(() => {
    if (!isHydrated || !accountId) return;
    saveJSON(scopedKey(accountId, STORAGE_KEYS.chatMeta), chatMeta);
    saveJSON(scopedKey(accountId, STORAGE_KEYS.messages), messages);
    saveJSON(scopedKey(accountId, STORAGE_KEYS.groups), groupsList);
    saveJSON(scopedKey(accountId, STORAGE_KEYS.channels), channelsList);
  }, [accountId, isHydrated, chatMeta, messages, groupsList, channelsList]);

  function getMessages(chatId) {
    return messages[chatId] || [];
  }
  function getLastMessage(chatId) {
    const list = getMessages(chatId);
    return list[list.length - 1] || null;
  }
  function getLastActivityTs(chatId) {
    const channel = channelsList.find(c => c.id === chatId);
    return getLastMessage(chatId)?.ts || channel?.posts[channel.posts.length - 1]?.ts || chatMeta[chatId]?.createdAt || 0;
  }
  function sendMessage(chatId, text) {
    if (!text.trim()) return;
    const message = newMessage('me', text.trim());
    setChatMeta(prev => prev[chatId] ? prev : { ...prev, [chatId]: newMeta(chatId) });
    setMessages(prev => ({ ...prev, [chatId]: [...(prev[chatId] || []), message] }));
    return message;
  }

  // Channel posts show aggregate counts (seed data), so reacting adjusts the
  // count for "my" emoji instead of a single per-message field.
  function toggleChannelPostReaction(channelId, postId, emoji) {
    setChannelsList((prev) =>
      prev.map((channel) => {
        if (channel.id !== channelId) return channel;
        return {
          ...channel,
          posts: channel.posts.map((post) => {
            if (post.id !== postId) return post;
            const reactions = [...(post.reactions || [])];
            function adjust(em, delta) {
              const idx = reactions.findIndex((r) => r.emoji === em);
              if (idx === -1 && delta > 0) {
                reactions.push({ emoji: em, count: delta });
                return;
              }
              if (idx === -1) return;
              const nextCount = reactions[idx].count + delta;
              if (nextCount <= 0) reactions.splice(idx, 1);
              else reactions[idx] = { ...reactions[idx], count: nextCount };
            }
            const prevReaction = post.myReaction || null;
            if (prevReaction === emoji) {
              adjust(emoji, -1);
              return { ...post, reactions, myReaction: null };
            }
            if (prevReaction) adjust(prevReaction, -1);
            adjust(emoji, 1);
            return { ...post, reactions, myReaction: emoji };
          }),
        };
      })
    );
  }

  function markChatRead(chatId) {
    setChatMeta((prev) => {
      if (!prev[chatId] || prev[chatId].unreadCount === 0) return prev;
      return { ...prev, [chatId]: { ...prev[chatId], unreadCount: 0 } };
    });
  }

  function toggleMuted(chatId) {
    setChatMeta((prev) => ({ ...prev, [chatId]: { ...(prev[chatId] || newMeta(chatId)), muted: !prev[chatId]?.muted } }));
  }

  // Returns { ok: false } instead of pinning when the 3-pin limit is already
  // reached, so the screen can show an alert explaining why nothing happened.
  function togglePinned(chatId) {
    const current = chatMeta[chatId];
    if (!current) return { ok: false };
    if (!current.pinned) {
      const pinnedCount = Object.values(chatMeta).filter((chat) => chat.pinned).length;
      if (pinnedCount >= MAX_PINNED_CHATS) return { ok: false, reason: 'limit' };
    }
    setChatMeta((prev) => ({ ...prev, [chatId]: { ...prev[chatId], pinned: !prev[chatId].pinned } }));
    return { ok: true };
  }


  function createGroupAndChat({ name, memberIds }) {
    const group = createGroup({ name, memberIds });
    setGroupsList(prev => [...prev, group]);
    setChatMeta(prev => ({ ...prev, [group.id]: newMeta(group.id, 'group') }));
    const sampleMessages = [newMessage('me', 'Welcome to ' + group.name + '!'),
      ...memberIds.slice(0, 2).map((id, i) => newMessage(id, i ? 'Glad to be here!' : 'Thanks for adding me!'))];
    setMessages(prev => ({ ...prev, [group.id]: sampleMessages }));
    return group;
  }
  function createChannelAndChat({ name, description }) {
    const channel = createChannel({ name, description });
    setChannelsList(prev => [...prev, channel]);
    setChatMeta(prev => ({ ...prev, [channel.id]: newMeta(channel.id, 'channel') }));
    return channel;
  }

  const value = { chatMeta, messages, groupsList, channelsList, isHydrated,
    getMessages, getLastMessage, getLastActivityTs, sendMessage, markChatRead,
    toggleMuted, togglePinned, createGroupAndChat, createChannelAndChat, toggleChannelPostReaction };

  return <ChatsContext.Provider value={value}>{children}</ChatsContext.Provider>;
}

export function useChats() {
  const context = useContext(ChatsContext);
  if (!context) throw new Error('useChats must be used inside a ChatsProvider');
  return context;
}
