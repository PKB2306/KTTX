import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '../theme/colors';

const options = [
  { label: 'Copy Link', icon: 'copy-outline', color: '#6B7280' },
  { label: 'WhatsApp', icon: 'logo-whatsapp', color: '#25D366' },
  { label: 'Facebook', icon: 'logo-facebook', color: '#1877F2' },
  { label: 'Messenger', icon: 'chatbubble-ellipses', color: '#A033FF' },
  { label: 'Twitter', icon: 'logo-twitter', color: '#1DA1F2' },
  { label: 'Instagram', icon: 'logo-instagram', color: '#E4405F' },
  { label: 'Skype', icon: 'logo-skype', color: '#00AFF0' },
  { label: 'Massage', icon: 'chatbubble', color: '#34C759' },
];

export default function ShareScreen({ navigation }) {
  return (
    <View style={styles.overlay}>
      <TouchableOpacity style={{ flex: 1 }} activeOpacity={1} onPress={() => navigation.goBack()} />

      <View style={styles.sheet}>
        <View style={styles.handle} />
        <Text style={styles.title}>Share with friends</Text>

        <View style={styles.grid}>
          {options.map((o) => (
            <TouchableOpacity key={o.label} style={styles.item}>
              <View style={[styles.iconBox, { backgroundColor: o.color + '22' }]}>
                <Ionicons name={o.icon} size={22} color={o.color} />
              </View>
              <Text style={styles.label}>{o.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={styles.cancelBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.cancelText}>CANCEL</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)' },
  sheet: { backgroundColor: '#fff', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 20, paddingBottom: 30 },
  handle: { alignSelf: 'center', width: 40, height: 4, borderRadius: 2, backgroundColor: colors.border, marginBottom: 14 },
  title: { fontSize: 16, fontWeight: '700', color: colors.textDark, marginBottom: 20 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 10 },
  item: { width: '25%', alignItems: 'center', marginBottom: 18 },
  iconBox: { width: 50, height: 50, borderRadius: 14, justifyContent: 'center', alignItems: 'center', marginBottom: 6 },
  label: { fontSize: 10, color: colors.textGray },
  cancelBtn: { backgroundColor: colors.inputBg, borderRadius: 12, height: 50, justifyContent: 'center', alignItems: 'center' },
  cancelText: { fontWeight: '700', fontSize: 13, color: colors.textDark, letterSpacing: 1 },
});