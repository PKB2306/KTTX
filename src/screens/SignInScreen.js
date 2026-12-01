import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Switch } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '../theme/colors';

export default function SignInScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.logo}><Text style={{ color: colors.primary }}>e</Text>ventHub</Text>
      <Text style={styles.title}>Sign in</Text>

      <View style={styles.inputWrapper}>
        <Ionicons name="mail-outline" size={18} color={colors.textGray} />
        <TextInput style={styles.input} placeholder="abc@email.com" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
      </View>

      <View style={styles.inputWrapper}>
        <Ionicons name="lock-closed-outline" size={18} color={colors.textGray} />
        <TextInput style={styles.input} placeholder="Your password" value={password} onChangeText={setPassword} secureTextEntry={!showPassword} />
        <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
          <Ionicons name={showPassword ? 'eye-outline' : 'eye-off-outline'} size={18} color={colors.textGray} />
        </TouchableOpacity>
      </View>

      <View style={styles.row}>
        <View style={styles.rememberRow}>
          <Switch value={remember} onValueChange={setRemember} trackColor={{ true: colors.primary }} />
          <Text style={styles.rememberText}>Remember me</Text>
        </View>
        <TouchableOpacity onPress={() => navigation.navigate('ResetPassword')}>
          <Text style={styles.forgot}>Forgot Password?</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.button} onPress={() => navigation.replace('Main')}>
        <Text style={styles.buttonText}>SIGN IN</Text>
        <Ionicons name="arrow-forward" size={18} color="#fff" />
      </TouchableOpacity>

      <Text style={styles.or}>OR</Text>

      <TouchableOpacity style={styles.socialButton} onPress={() => navigation.replace('Main')}>
        <Ionicons name="logo-google" size={18} color="#EA4335" />
        <Text style={styles.socialText}>Login with Google</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.socialButton} onPress={() => navigation.replace('Main')}>
        <Ionicons name="logo-facebook" size={18} color="#1877F2" />
        <Text style={styles.socialText}>Login with Facebook</Text>
      </TouchableOpacity>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Don't have an account? </Text>
        <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
          <Text style={styles.link}>Sign up</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 24, paddingTop: 60 },
  logo: { fontSize: 20, fontWeight: '700', textAlign: 'center', marginBottom: 24, color: colors.textDark },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 20, color: colors.textDark },
  inputWrapper: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.inputBg, borderRadius: 12, paddingHorizontal: 14, marginBottom: 14, height: 50 },
  input: { flex: 1, marginLeft: 8, fontSize: 14, color: colors.textDark },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
  rememberRow: { flexDirection: 'row', alignItems: 'center' },
  rememberText: { marginLeft: 6, color: colors.textGray, fontSize: 13 },
  forgot: { color: colors.primary, fontSize: 13, fontWeight: '600' },
  button: { flexDirection: 'row', backgroundColor: colors.primary, borderRadius: 12, height: 52, justifyContent: 'center', alignItems: 'center', marginBottom: 20 },
  buttonText: { color: '#fff', fontWeight: '700', marginRight: 8, letterSpacing: 1 },
  or: { textAlign: 'center', color: colors.textGray, marginBottom: 20, fontSize: 12 },
  socialButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: colors.border, borderRadius: 12, height: 50, marginBottom: 12 },
  socialText: { marginLeft: 10, color: colors.textDark, fontSize: 14 },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 20 },
  footerText: { color: colors.textGray, fontSize: 13 },
  link: { color: colors.primary, fontWeight: '700', fontSize: 13 },
});