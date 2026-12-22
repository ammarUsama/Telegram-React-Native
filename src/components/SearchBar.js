import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';

export default function SearchBar({ value, onChangeText, onPress, autoFocus = false }) {
  const { colors } = useAppTheme();
  const { t } = useLanguage();
  const style = [styles.bar, { backgroundColor: colors.searchBackground }];
  if (onPress) return (
    <TouchableOpacity style={[style, styles.center]} onPress={onPress}>
      <Ionicons name="search" size={19} color={colors.secondaryText} />
      <Text style={{ color: colors.secondaryText, fontSize: 16 }}>{t('search')}</Text>
    </TouchableOpacity>
  );
  return (
    <View style={style}>
      <Ionicons name="search" size={20} color={colors.secondaryText} />
      <TextInput style={[styles.input, { color: colors.text }]} placeholder={t('search')} placeholderTextColor={colors.secondaryText} value={value} onChangeText={onChangeText} autoFocus={autoFocus} />
      {!!value && <TouchableOpacity onPress={() => onChangeText('')}><Ionicons name="close-circle" size={19} color={colors.secondaryText} /></TouchableOpacity>}
    </View>
  );
}
const styles = StyleSheet.create({
  bar: { flexDirection: 'row', alignItems: 'center', gap: 8, marginHorizontal: 15, marginVertical: 7, borderRadius: 25, height: 44, paddingHorizontal: 15 },
  center: { justifyContent: 'center' },
  input: { flex: 1, fontSize: 16 },
});
