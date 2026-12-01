import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '../theme/colors';

export default function EventDetailsScreen({ navigation, route }) {
  const { event } = route.params;

  return (
    <View style={styles.container}>
      <View style={[styles.banner, { backgroundColor: event.color }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.iconBtn}>
          <Ionicons name="arrow-back" size={20} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.bannerTitle}>Event Details</Text>
        <TouchableOpacity style={styles.iconBtn} onPress={() => navigation.navigate('Share')}>
          <Ionicons name="share-social-outline" size={20} color="#fff" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.body}>
        <View style={styles.categoryPill}>
          <Text style={styles.categoryPillText}>{event.category}</Text>
        </View>

        <Text style={styles.title}>{event.title}</Text>

        <View style={styles.infoRow}>
          <Ionicons name="calendar-outline" size={16} color={colors.primary} />
          <Text style={styles.infoText}>{event.date}</Text>
        </View>
        <View style={styles.infoRow}>
          <Ionicons name="location-outline" size={16} color={colors.primary} />
          <Text style={styles.infoText}>{event.location}</Text>
        </View>

        <TouchableOpacity style={styles.organizerRow} onPress={() => navigation.navigate('OrganizerProfile')}>
          <View style={styles.organizerAvatar} />
          <View style={{ flex: 1, marginLeft: 10 }}>
            <Text style={styles.organizerName}>Ashfak Sayem</Text>
            <Text style={styles.organizerLabel}>Organizer</Text>
          </View>
          <TouchableOpacity style={styles.followBtn}>
            <Text style={styles.followText}>Follow</Text>
          </TouchableOpacity>
        </TouchableOpacity>

        <Text style={styles.aboutTitle}>About Event</Text>
        <Text style={styles.aboutText}>
          Enjoy your favorite dishes and lovely your family and have a great time. Food from local food trucks will be available.
        </Text>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.buyButton}>
          <Text style={styles.buyText}>BUY TICKET {event.price}</Text>
          <Ionicons name="arrow-forward" size={16} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  banner: { height: 180, paddingTop: 55, paddingHorizontal: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  iconBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(0,0,0,0.2)', justifyContent: 'center', alignItems: 'center' },
  bannerTitle: { color: '#fff', fontWeight: '700', fontSize: 15 },
  body: { padding: 20, paddingBottom: 100 },
  categoryPill: { alignSelf: 'flex-start', backgroundColor: colors.inputBg, borderRadius: 20, paddingHorizontal: 12, paddingVertical: 6, marginBottom: 12 },
  categoryPillText: { fontSize: 12, color: colors.primary, fontWeight: '600' },
  title: { fontSize: 20, fontWeight: '700', color: colors.textDark, marginBottom: 16 },
  infoRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  infoText: { marginLeft: 10, fontSize: 13, color: colors.textGray },
  organizerRow: { flexDirection: 'row', alignItems: 'center', marginTop: 16, marginBottom: 20 },
  organizerAvatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: colors.inputBg },
  organizerName: { fontSize: 14, fontWeight: '700', color: colors.textDark },
  organizerLabel: { fontSize: 12, color: colors.textGray },
  followBtn: { borderWidth: 1, borderColor: colors.primary, borderRadius: 20, paddingHorizontal: 16, paddingVertical: 6 },
  followText: { color: colors.primary, fontSize: 12, fontWeight: '600' },
  aboutTitle: { fontSize: 15, fontWeight: '700', color: colors.textDark, marginBottom: 8 },
  aboutText: { fontSize: 13, color: colors.textGray, lineHeight: 20 },
  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 20, backgroundColor: '#fff' },
  buyButton: { flexDirection: 'row', backgroundColor: colors.primary, borderRadius: 12, height: 52, justifyContent: 'center', alignItems: 'center' },
  buyText: { color: '#fff', fontWeight: '700', marginRight: 8, letterSpacing: 1 },
});