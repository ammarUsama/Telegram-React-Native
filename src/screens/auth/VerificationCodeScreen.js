import React, { useRef, useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Keyboard, ScrollView } from 'react-native';
import { useAppTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import ScreenContainer from '../../components/ScreenContainer';
import { DEMO_VERIFICATION_CODE } from '../../data/currentUser';
import { toAsciiDigits } from '../../utils/digits';

const CODE_LENGTH = DEMO_VERIFICATION_CODE.length;

// Screen 3 - Verification Code.
// Entering the fixed demo code (see data/currentUser.js) signs the user in.
export default function VerificationCodeScreen({ navigation }) {
  const { colors, accentColor } = useAppTheme();
  const { pendingPhone, signIn } = useAuth();

  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const inputRef = useRef(null);

  function handleChange(text) {
    const digitsOnly = toAsciiDigits(text).replace(/[^0-9]/g, '').slice(0, CODE_LENGTH);
    setCode(digitsOnly);
    setError('');

    if (digitsOnly.length === CODE_LENGTH) {
      if (digitsOnly === DEMO_VERIFICATION_CODE) {
        Keyboard.dismiss();
        signIn();
      } else {
        setError('Incorrect code. Try the demo code again.');
      }
    }
  }

  const boxes = Array.from({ length: CODE_LENGTH });

  return (
    <ScreenContainer><ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.container}>
      <Text style={[styles.title, { color: colors.text }]}>Enter Code</Text>
      <Text style={[styles.subtitle, { color: colors.secondaryText }]}>
        Demo code for {'\u200E' + (pendingPhone || 'your phone number') + '\u200E'}. No SMS is sent.
      </Text>

      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={[styles.editLink, { color: accentColor }]}>Wrong number? Edit</Text>
      </TouchableOpacity>

      <View style={styles.boxRowWrap}>
        <View style={styles.boxRow} pointerEvents="none">
          {boxes.map((_, index) => (
            <View key={index} style={[styles.box, { borderColor: error ? colors.danger : accentColor }]}>
              <Text style={[styles.boxText, { color: colors.text }]}>{code[index] || ''}</Text>
            </View>
          ))}
        </View>

        {/* A real TextInput sits on top of the boxes (opacity 0) so tapping
            anywhere in that area brings up the number pad - the boxes above
            are just for showing what was typed. */}
        <TextInput
          ref={inputRef}
          style={styles.hiddenInput}
          value={code}
          onChangeText={handleChange}
          keyboardType="number-pad"
          autoFocus
          maxLength={CODE_LENGTH}
        />
      </View>

      {error ? <Text style={[styles.error, { color: colors.danger }]}>{error}</Text> : null}

      <Text style={[styles.hint, { color: colors.secondaryText }]}>Demo code: {DEMO_VERIFICATION_CODE}</Text>
    </ScrollView></ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: 28, paddingTop: 64, paddingBottom: 24, alignItems: 'center' },
  title: { fontSize: 28, fontWeight: '700', marginBottom: 8, alignSelf: 'flex-start' },
  subtitle: { fontSize: 14, lineHeight: 20, marginBottom: 6, alignSelf: 'flex-start' },
  editLink: { fontSize: 14, fontWeight: '600', marginBottom: 32, alignSelf: 'flex-start' },
  boxRowWrap: { alignSelf: 'stretch' },
  boxRow: { flexDirection: 'row', justifyContent: 'center' },
  box: { width: 44, height: 52, borderWidth: 1, borderRadius: 13, alignItems: 'center', justifyContent: 'center', marginHorizontal: 6 },
  boxText: { fontSize: 22, fontWeight: '700' },
  hiddenInput: { ...StyleSheet.absoluteFill, color: 'transparent', opacity: 0, opacity: 0 },
  error: { marginTop: 16, fontSize: 13 },
  hint: { marginTop: 40, fontSize: 12 },
});
