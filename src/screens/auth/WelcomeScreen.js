import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppTheme } from '../../context/ThemeContext';
import ScreenContainer from '../../components/ScreenContainer';

// Screen 1 - Welcome.
export default function WelcomeScreen({ navigation }) {
  const { colors, accentColor } = useAppTheme();

  return (
    <ScreenContainer style={styles.container}>
      <View style={styles.center}>
        <View style={[styles.logoCircle, { backgroundColor: accentColor }]}>
          <Ionicons name="paper-plane" size={56} color="#FFFFFF" />
        </View>

        <Text style={[styles.title, { color: colors.text }]}>Welcome to Telegram</Text>
        <Text style={[styles.subtitle, { color: colors.secondaryText }]}>
          A fast, simple and fictional messaging demo built for a React Native course project.
        </Text>
      </View>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: accentColor }]}
        onPress={() => navigation.navigate('PhoneNumber')}
      >
        <Text style={styles.buttonText}>Start Messaging</Text>
      </TouchableOpacity>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: 32, paddingBottom: 48, justifyContent: 'space-between' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  logoCircle: { width: 120, height: 120, borderRadius: 60, alignItems: 'center', justifyContent: 'center', marginBottom: 28 },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 12, textAlign: 'center' },
  subtitle: { fontSize: 15, textAlign: 'center', lineHeight: 21 },
  button: { height: 52, borderRadius: 26, alignItems: 'center', justifyContent: 'center' },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
});
