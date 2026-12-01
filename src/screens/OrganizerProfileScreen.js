import { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '../theme/colors';
import Avatar from '../components/Avatar';
import { events } from '../data/events';
import { reviews } from '../data/social';

const tabs = ['ABOUT', 'EVENT', 'REVIEWS'];

export default function OrganizerProfileScreen({ navigation }) {
  const [tab, setTab] = useState('ABOUT');

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={22} color={colors.textDark} />
        </TouchableOpacity>
        <Ionicons name="ellipsis-vertical" size={20} color={colors.textDark} />
      </View>

      <ScrollView contentContainerStyle={styles.body}>
        <View style={styles.center}>
          <Avatar name="David Silbia" size={100} />
          <Text style={styles.name}>David Silbia</Text>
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
        </View>

        <View style={styles.actionRow}>
          <TouchableOpacity style={styles.followBtn}>
            <Ionicons name="person-add-outline" size={16} color="#fff" />
            <Text style={styles.followText}>Follow</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.messageBtn}>
            <Ionicons name="chatbubble-outline" size={16} color={colors.primary} />
            <Text style={styles.messageText}>Messages</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.tabRow}>
          {tabs.map((t) => (
            <TouchableOpacity key={t} style={styles.tab} onPress={() => setTab(t)}>
              <Text style={[styles.tabText, tab === t && styles.tabTextActive]}>{t}</Text>
              {tab === t && <View style={styles.tabLine} />}
            </TouchableOpacity>
          ))}
        </View>

        {tab === 'ABOUT' && (
          <Text style={styles.aboutText}>
            Enjoy your favorite dishe and a lovely your friends and family and have a great time. Food from local food trucks will be available for purchase. <Text style={styles.readMore}>Read More</Text>
          </Text>
        )}

        {tab === 'EVENT' &&
          events.slice(0, 3).map((e) => (
            <TouchableOpacity key={e.id} style={styles.card} onPress={() => navigation.navigate('EventDetails', { event: e })}>
              <View style={[styles.eventImage, { backgroundColor: e.color }]} />
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={styles.eventDate}>{e.date}</Text>
                <Text style={styles.eventTitle} numberOfLines={2}>{e.title}</Text>
              </View>
            </TouchableOpacity>
          ))}

        {tab === 'REVIEWS' &&
          reviews.map((r) => (
            <View key={r.id} style={styles.reviewCard}>
              <View style={styles.reviewTop}>
                <Avatar name={r.name} size={32} />
                <Text style={styles.reviewName}>{r.name}</Text>
                <Text style={styles.reviewDate}>{r.date}</Text>
              </View>
              <View style={styles.stars}>
                {[1, 2, 3, 4, 5].map((n) => (
                  <Ionicons key={n} name={n <= r.stars ? 'star' : 'star-outline'} size={13} color="#F59E0B" />
                ))}
              </View>
              <Text style={styles.reviewText}>{r.text}</Text>
            </View>
          ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingTop: 55 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, marginBottom: 10 },
  body: { paddingHorizontal: 20, paddingBottom: 40 },
  center: { alignItems: 'center', marginBottom: 20 },
  name: { fontSize: 20, fontWeight: '700', color: colors.textDark, marginTop: 14, marginBottom: 12 },
  statsRow: { flexDirection: 'row', alignItems: 'center' },
  stat: { alignItems: 'center', paddingHorizontal: 24 },
  statNumber: { fontSize: 16, fontWeight: '700', color: colors.textDark },
  statLabel: { fontSize: 12, color: colors.textGray, marginTop: 2 },
  divider: { width: 1, height: 30, backgroundColor: colors.border },
  actionRow: { flexDirection: 'row', marginBottom: 20 },
  followBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: colors.primary, borderRadius: 12, height: 46, marginRight: 10 },
  followText: { marginLeft: 8, color: '#fff', fontWeight: '700', fontSize: 14 },
  messageBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', borderWidth: 1.5, borderColor: colors.primary, borderRadius: 12, height: 46 },
  messageText: { marginLeft: 8, color: colors.primary, fontWeight: '700', fontSize: 14 },
  tabRow: { flexDirection: 'row', justifyContent: 'space-around', borderBottomWidth: 1, borderBottomColor: colors.border, marginBottom: 16 },
  tab: { alignItems: 'center', paddingVertical: 10 },
  tabText: { fontSize: 12, fontWeight: '600', color: colors.textGray },
  tabTextActive: { color: colors.primary },
  tabLine: { position: 'absolute', bottom: -1, height: 2, width: '100%', backgroundColor: colors.primary },
  aboutText: { fontSize: 13, color: colors.textGray, lineHeight: 20 },
  readMore: { color: colors.primary, fontWeight: '600' },
  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 14, padding: 10, marginBottom: 12, elevation: 2, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 6, shadowOffset: { width: 0, height: 2 } },
  eventImage: { width: 64, height: 64, borderRadius: 12 },
  eventDate: { fontSize: 11, color: colors.primary, fontWeight: '600' },
  eventTitle: { fontSize: 14, fontWeight: '700', color: colors.textDark, marginTop: 4 },
  reviewCard: { backgroundColor: '#fff', borderRadius: 14, padding: 14, marginBottom: 12, elevation: 2, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 6, shadowOffset: { width: 0, height: 2 } },
  reviewTop: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  reviewName: { flex: 1, marginLeft: 10, fontSize: 13, fontWeight: '700', color: colors.textDark },
  reviewDate: { fontSize: 11, color: colors.textGray },
  stars: { flexDirection: 'row', marginBottom: 6 },
  reviewText: { fontSize: 12, color: colors.textGray, lineHeight: 18 },
});