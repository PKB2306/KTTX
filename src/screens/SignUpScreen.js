import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '../theme/colors';

export default function SignUpScreen({ navigation }) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
        <Ionicons name="arrow-back" size={22} color={colors.textDark} />
      </TouchableOpacity>

      <Text style={styles.title}>Sign up</Text>

      <View style={styles.inputWrapper}>
        <Ionicons name="person-outline" size={18} color={colors.textGray} />
        <TextInput style={styles.input} placeholder="Full name" value={fullName} onChangeText={setFullName} />
      </View>

      <View style={styles.inputWrapper}>
        <Ionicons name="mail-outline" size={18} color={colors.textGray} />
        <TextInput style={styles.input} placeholder="abc@email.com" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
      </View>

      <View style={styles.inputWrapper}>
        <Ionicons name="lock-closed-outline" size={18} color={colors.textGray} />
        <TextInput style={styles.input} placeholder="Your password" value={password} onChangeText={setPassword} secureTextEntry />
      </View>

      <View style={styles.inputWrapper}>
        <Ionicons name="lock-closed-outline" size={18} color={colors.textGray} />
        <TextInput style={styles.input} placeholder="Confirm password" value={confirmPassword} onChangeText={setConfirmPassword} secureTextEntry />
      </View>

      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Verification')}>
        <Text style={styles.buttonText}>SIGN UP</Text>
      </TouchableOpacity>

      <Text style={styles.or}>OR</Text>

      <TouchableOpacity style={styles.socialButton}>
        <Ionicons name="logo-google" size={18} color="#EA4335" />
        <Text style={styles.socialText}>Login with Google</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.socialButton}>
        <Ionicons name="logo-facebook" size={18} color="#1877F2" />
        <Text style={styles.socialText}>Login with Facebook</Text>
      </TouchableOpacity>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Already have an account? </Text>
        <TouchableOpacity onPress={() => navigation.navigate('SignIn')}>
          <Text style={styles.link}>Sign in</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 24, paddingTop: 60 },
  backBtn: { marginBottom: 16 },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 20, color: colors.textDark },
  inputWrapper: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.inputBg, borderRadius: 12, paddingHorizontal: 14, marginBottom: 14, height: 50 },
  input: { flex: 1, marginLeft: 8, fontSize: 14, color: colors.textDark },
  button: { backgroundColor: colors.primary, borderRadius: 12, height: 52, justifyContent: 'center', alignItems: 'center', marginBottom: 20, marginTop: 6 },
  buttonText: { color: '#fff', fontWeight: '700', letterSpacing: 1 },
  or: { textAlign: 'center', color: colors.textGray, marginBottom: 20, fontSize: 12 },
  socialButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: colors.border, borderRadius: 12, height: 50, marginBottom: 12 },
  socialText: { marginLeft: 10, color: colors.textDark, fontSize: 14 },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 20 },
  footerText: { color: colors.textGray, fontSize: 13 },
  link: { color: colors.primary, fontWeight: '700', fontSize: 13 },
});