import { useEffect, useRef, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '../theme/colors';

export default function VerificationScreen({ navigation }) {
  const [code, setCode] = useState(['', '', '', '']);
  const [seconds, setSeconds] = useState(20);
  const inputs = useRef([]);

  useEffect(() => {
    if (seconds === 0) return;
    const timer = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [seconds]);

  const handleChange = (text, i) => {
    const newCode = [...code];
    newCode[i] = text;
    setCode(newCode);
    if (text && i < 3) inputs.current[i + 1].focus();
  };

  const handleResend = () => {
    if (seconds > 0) return;
    setSeconds(20);
    // TODO: gọi API gửi lại mã xác thực ở đây
  };

  const timeLabel = `0:${seconds.toString().padStart(2, '0')}`;

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
        <Ionicons name="arrow-back" size={22} color={colors.textDark} />
      </TouchableOpacity>

      <Text style={styles.title}>Verification</Text>
      <Text style={styles.subtitle}>We've send you the verification code on +1 2620 0323 7631</Text>

      <View style={styles.codeRow}>
        {code.map((digit, i) => (
          <TextInput
            key={i}
            ref={(ref) => (inputs.current[i] = ref)}
            style={styles.codeInput}
            keyboardType="number-pad"
            maxLength={1}
            value={digit}
            onChangeText={(text) => handleChange(text, i)}
          />
        ))}
      </View>

      <TouchableOpacity style={styles.button} onPress={() => navigation.replace('Main')}>
        <Text style={styles.buttonText}>CONTINUE</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={handleResend} disabled={seconds > 0}>
        <Text style={styles.resend}>
          Re-send code in <Text style={{ color: colors.primary, fontWeight: '700' }}>{timeLabel}</Text>
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 24, paddingTop: 60 },
  backBtn: { marginBottom: 16 },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 8, color: colors.textDark },
  subtitle: { color: colors.textGray, fontSize: 13, marginBottom: 24 },
  codeRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 30 },
  codeInput: { width: 56, height: 56, borderRadius: 12, backgroundColor: colors.inputBg, textAlign: 'center', fontSize: 20, fontWeight: '700', color: colors.textDark },
  button: { backgroundColor: colors.primary, borderRadius: 12, height: 52, justifyContent: 'center', alignItems: 'center', marginBottom: 16 },
  buttonText: { color: '#fff', fontWeight: '700', letterSpacing: 1 },
  resend: { textAlign: 'center', color: colors.textGray, fontSize: 13 },
});