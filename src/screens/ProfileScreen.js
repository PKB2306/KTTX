import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '../theme/colors';
import Avatar from '../components/Avatar';
import { interests } from '../data/social';

export default function ProfileScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={22} color={colors.textDark} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Profile</Text>
      </View>

      <ScrollView contentContainerStyle={styles.body}>
        <View style={styles.center}>
          <Avatar name="Ashfak Sayem" size={100} />
          <Text style={styles.name}>Ashfak Sayem</Text>

          <View style={styles.statsRow}>
            <View style={styles.stat}>
              <Text style={styles.statNumber}>350</Text>
              <Text style={styles.statLabel}>Following</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.stat}>
              <Text style={styles.statNumber}>346</Text>
              <Text style={styles.statLabel}>Followers</Text>
            </View>
          </View>

          <TouchableOpacity style={styles.editBtn}>
            <Ionicons name="create-outline" size={16} color={colors.primary} />
            <Text style={styles.editText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>About Me</Text>
        <Text style={styles.aboutText}>
          Enjoy your favorite dishe and a lovely your friends and family and have a great time. Food from local food trucks will be available for purchase. <Text style={styles.readMore}>Read More ...</Text>
        </Text>

        <View style={styles.interestHeader}>
          <Text style={styles.sectionTitle}>Interest</Text>
          <TouchableOpacity style={styles.changeBtn}>
            <Ionicons name="pencil" size={11} color={colors.primary} />
            <Text style={styles.changeText}>CHANGE</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.chips}>
          {interests.map((i) => (
            <View key={i.label} style={[styles.chip, { backgroundColor: i.color }]}>
              <Text style={styles.chipText}>{i.label}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingTop: 55 },
  headerRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, marginBottom: 20 },
  headerTitle: { marginLeft: 12, fontSize: 18, fontWeight: '700', color: colors.textDark },
  body: { paddingHorizontal: 20, paddingBottom: 40 },
  center: { alignItems: 'center', marginBottom: 24 },
  name: { fontSize: 20, fontWeight: '700', color: colors.textDark, marginTop: 16, marginBottom: 14 },
  statsRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  stat: { alignItems: 'center', paddingHorizontal: 24 },
  statNumber: { fontSize: 16, fontWeight: '700', color: colors.textDark },
  statLabel: { fontSize: 12, color: colors.textGray, marginTop: 2 },
  divider: { width: 1, height: 30, backgroundColor: colors.border },
  editBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', borderWidth: 1.5, borderColor: colors.primary, borderRadius: 12, height: 46, width: '100%' },
  editText: { marginLeft: 8, color: colors.primary, fontWeight: '700', fontSize: 14 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: colors.textDark, marginBottom: 8 },
  aboutText: { fontSize: 13, color: colors.textGray, lineHeight: 20, marginBottom: 24 },
  readMore: { color: colors.primary, fontWeight: '600' },
  interestHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  changeBtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.inputBg, borderRadius: 8, paddingHorizontal: 10, paddingVertical: 5 },
  changeText: { marginLeft: 4, fontSize: 10, fontWeight: '700', color: colors.primary },
  chips: { flexDirection: 'row', flexWrap: 'wrap' },
  chip: { borderRadius: 16, paddingHorizontal: 14, paddingVertical: 7, marginRight: 8, marginBottom: 8 },
  chipText: { color: '#fff', fontSize: 12, fontWeight: '600' },
});