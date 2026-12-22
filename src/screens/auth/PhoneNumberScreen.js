import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Modal, FlatList, ScrollView, Keyboard } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import ScreenContainer from '../../components/ScreenContainer';
import { countries } from '../../data/countries';
import { toAsciiDigits } from '../../utils/digits';

// Screen 2 - Phone Number.
// Choosing a country updates the dialing code shown next to the phone field.
export default function PhoneNumberScreen({ navigation }) {
  const { colors, accentColor } = useAppTheme();
  const { setPendingPhone } = useAuth();

  const [country, setCountry] = useState(countries[0]);
  const [phone, setPhone] = useState(''); // empty by default - "123xxxxxxx" below is only a placeholder
  const [pickerOpen, setPickerOpen] = useState(false);

  function handlePhoneChange(text) {
    // Strips everything but digits (and normalizes Arabic-Indic digits typed
    // via a hardware keyboard) so typing always replaces/edits real input
    // instead of appending to a pre-filled example.
    setPhone(toAsciiDigits(text).replace(/[^0-9]/g, ''));
  }

  function handleContinue() {
    if (!phone.trim()) return;
    Keyboard.dismiss();
    setPendingPhone(`${country.dialCode} ${phone}`);
    navigation.navigate('VerificationCode');
  }

  return (
    <ScreenContainer><ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.container}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginBottom: 28 }}><Ionicons name="chevron-back" size={28} color={accentColor} /></TouchableOpacity>
      <Ionicons name="call-outline" size={48} color={accentColor} style={{ marginBottom: 16 }} />
      <Text style={[styles.title, { color: colors.text }]}>Your Phone Number</Text>
      <Text style={[styles.subtitle, { color: colors.secondaryText }]}>
        Choose your country and enter a sample phone number. No SMS will be sent.
      </Text>

      <TouchableOpacity
        style={[styles.field, { borderBottomColor: colors.divider }]}
        onPress={() => setPickerOpen(true)}
      >
        <Text style={[styles.fieldText, { color: colors.text }]}>{country.name}</Text>
        <Ionicons name="chevron-down" size={16} color={colors.secondaryText} />
      </TouchableOpacity>

      <View style={[styles.phoneRow, { borderBottomColor: colors.divider }]}>
        <Text style={[styles.dialCode, { color: colors.text }]}>{'\u200E' + country.dialCode}</Text>
        <TextInput
          style={[styles.phoneInput, { color: colors.text }]}
          value={phone}
          onChangeText={handlePhoneChange}
          keyboardType="phone-pad"
          placeholder="123xxxxxxx"
          placeholderTextColor={colors.placeholder}
        />
      </View>

      <TouchableOpacity
        disabled={!phone.trim()}
        style={[styles.button, { backgroundColor: phone.trim() ? accentColor : colors.divider }]}
        onPress={handleContinue}
      >
        <Text style={styles.buttonText}>Continue</Text>
      </TouchableOpacity>

      </ScrollView>
      <Modal visible={pickerOpen} animationType="slide" onRequestClose={() => setPickerOpen(false)}>
        <ScreenContainer>
          <View style={[styles.modalHeader, { borderBottomColor: colors.divider }]}>
            <Text style={[styles.modalTitle, { color: colors.text }]}>Select Country</Text>
            <TouchableOpacity onPress={() => setPickerOpen(false)}>
              <Ionicons name="close" size={24} color={colors.text} />
            </TouchableOpacity>
          </View>
          <FlatList
            data={countries}
            keyExtractor={(item) => item.code}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={[styles.countryRow, { borderBottomColor: colors.divider }]}
                onPress={() => {
                  setCountry(item);
                  setPickerOpen(false);
                }}
              >
                <Text style={[styles.countryName, { color: colors.text }]}>{item.name}</Text>
                <Text style={{ color: colors.secondaryText }}>{'\u200E' + item.dialCode}</Text>
              </TouchableOpacity>
            )}
          />
        </ScreenContainer>
      </Modal>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: 28, paddingTop: 64, paddingBottom: 24 },
  title: { fontSize: 28, fontWeight: '700', marginBottom: 8 },
  subtitle: { fontSize: 14, lineHeight: 20, marginBottom: 32 },
  field: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 15, borderBottomWidth: 0.5, marginBottom: 20 },
  fieldText: { fontSize: 16 },
  phoneRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 15, borderBottomWidth: 0.5, marginBottom: 40 },
  dialCode: { fontSize: 16, marginRight: 10, fontWeight: '600' },
  phoneInput: { flex: 1, fontSize: 16, textAlign: 'left', writingDirection: 'ltr' },
  button: { height: 50, borderRadius: 25, alignItems: 'center', justifyContent: 'center' },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, paddingTop: 60, borderBottomWidth: 0.5 },
  modalTitle: { fontSize: 18, fontWeight: '700' },
  countryRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 14, paddingHorizontal: 16, borderBottomWidth: 0.5 },
  countryName: { fontSize: 15 },
});
