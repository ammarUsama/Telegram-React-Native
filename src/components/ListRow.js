import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Switch } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppTheme } from '../context/ThemeContext';

// A single settings-style row: icon + label on the left, and either a value,
// a chevron, or a switch on the right. Used by Settings, Contact Profile,
// Group Info and Channel Info - any screen with a simple list of options.
export default function ListRow({ icon, iconColor, label, value, onPress, danger = false, isSwitch = false, switchValue, onSwitchChange, isLast = false }) {
  const { colors, accentColor } = useAppTheme();

  const content = (
    <View style={[styles.row, !isLast && { borderBottomColor: colors.divider, borderBottomWidth: 0.5 }]}>
      {icon && (
        <View style={[styles.iconWrap, { backgroundColor: iconColor || accentColor }]}>
          <Ionicons name={icon} size={18} color="#FFFFFF" />
        </View>
      )}
      <Text style={[styles.label, { color: danger ? colors.danger : colors.text }]} numberOfLines={1}>
        {label}
      </Text>
      {isSwitch ? (
        <Switch value={switchValue} onValueChange={onSwitchChange} trackColor={{ true: accentColor }} />
      ) : (
        <>
          {value ? (
            <Text style={[styles.value, { color: colors.secondaryText }]} numberOfLines={1}>
              {value}
            </Text>
          ) : null}
          {onPress ? <Ionicons name="chevron-forward" size={18} color={colors.secondaryText} /> : null}
        </>
      )}
    </View>
  );

  if (isSwitch || !onPress) return content;

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.6}>
      {content}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 13, paddingHorizontal: 16 },
  iconWrap: { width: 30, height: 30, borderRadius: 8, alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  label: { flex: 1, fontSize: 16, marginRight: 8 },
  value: { fontSize: 15, marginRight: 6 },
});
