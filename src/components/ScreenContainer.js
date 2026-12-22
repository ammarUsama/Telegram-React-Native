import React from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppTheme } from '../context/ThemeContext';

// One layout for all screens, including Xiaomi's three-button navigation.
// KeyboardAvoidingView covers the whole screen so its height can follow the IME.
export default function ScreenContainer({ children, style, safeBottom = true }) {
  const { colors } = useAppTheme();
  return (
    <KeyboardAvoidingView style={[styles.flex, { backgroundColor: colors.background }]} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <SafeAreaView edges={safeBottom ? ['bottom', 'left', 'right'] : ['left', 'right']} style={[styles.flex, style]}>
        {children}
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
}
const styles = StyleSheet.create({ flex: { flex: 1, direction: 'ltr' } });
