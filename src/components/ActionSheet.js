import React from 'react';
import { Modal, View, Text, TouchableOpacity, TouchableWithoutFeedback, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppTheme } from '../context/ThemeContext';

// A small floating menu of actions, shown on long-press - the same pattern
// real Telegram uses for messages, chat rows and channel posts (icon + label
// rows in a rounded card over a dimmed backdrop).
//
// `actions` is an array of { label, icon, danger?, onPress }. Pass `visible`
// and `onClose`; the sheet closes itself before running an action's onPress.
// `reactions` (an array of emoji strings) shows a quick emoji row above the
// actions, Telegram-style - pass `activeReaction` (the emoji currently set,
// or null) and `onReact(emoji)` alongside it.
export default function ActionSheet({ visible, onClose, actions, title, reactions, activeReaction, onReact }) {
  const { colors } = useAppTheme();

  function handlePress(action) {
    onClose();
    // Let the close animation/modal teardown start before running the action.
    setTimeout(() => action.onPress?.(), 0);
  }

  function handleReact(emoji) {
    onClose();
    setTimeout(() => onReact?.(emoji), 0);
  }

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.backdrop}>
          <TouchableWithoutFeedback>
            <View style={[styles.card, { backgroundColor: colors.modalBackground }]}>
              {reactions && reactions.length > 0 && (
                <View style={[styles.reactionsRow, (title || actions.length > 0) && { borderBottomColor: colors.divider, borderBottomWidth: 0.5 }]}>
                  {reactions.map((emoji) => (
                    <TouchableOpacity
                      key={emoji}
                      onPress={() => handleReact(emoji)}
                      style={[styles.reactionButton, activeReaction === emoji && { backgroundColor: colors.inputBackground }]}
                    >
                      <Text style={styles.reactionEmoji}>{emoji}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              )}
              {title ? (
                <Text style={[styles.title, { color: colors.secondaryText, textAlign: 'left' }]} numberOfLines={1}>
                  {title}
                </Text>
              ) : null}
              {actions.map((action, index) => (
                <TouchableOpacity
                  key={action.label + index}
                  style={[
                    styles.row,
                    { flexDirection: 'row' },
                    index < actions.length - 1 && { borderBottomColor: colors.divider, borderBottomWidth: 0.5 },
                  ]}
                  onPress={() => handlePress(action)}
                >
                  <Text style={[styles.label, { color: action.danger ? colors.danger : colors.text, textAlign: 'left' }]}>
                    {action.label}
                  </Text>
                  {action.icon ? (
                    <Ionicons name={action.icon} size={19} color={action.danger ? colors.danger : colors.secondaryText} />
                  ) : null}
                </TouchableOpacity>
              ))}
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { direction: 'ltr', flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', alignItems: 'center', justifyContent: 'center', padding: 32 },
  card: { width: 250, borderRadius: 14, overflow: 'hidden', paddingTop: 4 },
  title: { fontSize: 12, paddingHorizontal: 16, paddingVertical: 8 },
  row: { justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 13 },
  label: { fontSize: 16, flex: 1 },
  reactionsRow: { flexDirection: 'row', justifyContent: 'space-around', paddingVertical: 10 },
  reactionButton: { width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center' },
  reactionEmoji: { fontSize: 22 },
});
