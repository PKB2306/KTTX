import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '../theme/colors';
import { events } from '../data/events';

const categories = [
  { id: '1', label: 'Sports', icon: 'basketball-outline' },
  { id: '2', label: 'Music', icon: 'musical-notes-outline' },
  { id: '3', label: 'Food', icon: 'fast-food-outline' },
  { id: '4', label: 'Art', icon: 'color-palette-outline' },
];

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.headerBg}>
        <View style={styles.headerTop}>
          <TouchableOpacity onPress={() => navigation.openDrawer()}>
            <Ionicons name="menu" size={24} color="#fff" />
          </TouchableOpacity>
          <View style={styles.locationBox}>
            <Ionicons name="location-outline" size={14} color="#fff" />
            <Text style={styles.locationText}>New York, USA</Text>
          </View>
          <TouchableOpacity onPress={() => navigation.navigate('Notification')}>
            <Ionicons name="notifications-outline" size={22} color="#fff" />
          </TouchableOpacity>
        </View>

        <View style={styles.searchRow}>
          <TouchableOpacity style={styles.searchBox} onPress={() => navigation.navigate('Search')}>
            <Ionicons name="search-outline" size={18} color={colors.textGray} />
            <Text style={styles.searchPlaceholder}>Search</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.filterBtn} onPress={() => navigation.navigate('Filter')}>
            <Ionicons name="options-outline" size={18} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.body}>
        <View style={styles.categoryRow}>
          {categories.map((c) => (
            <View key={c.id} style={styles.categoryChip}>
              <Ionicons name={c.icon} size={16} color={colors.primary} />
              <Text style={styles.categoryLabel}>{c.label}</Text>
            </View>
          ))}
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Upcoming Events</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Events')}>
            <Text style={styles.seeAll}>See All</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={events.slice(0, 3)}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.eventCard} onPress={() => navigation.navigate('EventDetails', { event: item })}>
              <View style={[styles.eventImage, { backgroundColor: item.color }]} />
              <Text style={styles.eventTitle} numberOfLines={2}>{item.title}</Text>
              <Text style={styles.eventDate}>{item.date}</Text>
            </TouchableOpacity>
          )}
        />

        <View style={styles.inviteBanner}>
          <View style={{ flex: 1 }}>
            <Text style={styles.inviteTitle}>Invite your friends</Text>
            <Text style={styles.inviteSub}>Get $20 for ticket</Text>
            <TouchableOpacity style={styles.inviteBtn} onPress={() => navigation.navigate('InviteFriend')}>
              <Text style={styles.inviteBtnText}>INVITE</Text>
            </TouchableOpacity>
          </View>
          <Ionicons name="gift-outline" size={56} color={colors.primary} />
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Nearby You</Text>
        </View>

        {events.slice(3).map((item) => (
          <TouchableOpacity key={item.id} style={styles.nearbyRow} onPress={() => navigation.navigate('EventDetails', { event: item })}>
            <View style={[styles.nearbyImage, { backgroundColor: item.color }]} />
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={styles.nearbyTitle} numberOfLines={1}>{item.title}</Text>
              <Text style={styles.nearbyDate}>{item.date}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  headerBg: { backgroundColor: colors.primary, paddingTop: 55, paddingHorizontal: 20, paddingBottom: 24, borderBottomLeftRadius: 24, borderBottomRightRadius: 24 },
  headerTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  locationBox: { flexDirection: 'row', alignItems: 'center' },
  locationText: { color: '#fff', marginLeft: 4, fontSize: 13 },
  searchRow: { flexDirection: 'row', alignItems: 'center' },
  searchBox: { flex: 1, flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 12, height: 46, paddingHorizontal: 14 },
  searchPlaceholder: { marginLeft: 8, fontSize: 14, color: colors.textGray },
  filterBtn: { width: 46, height: 46, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.2)', justifyContent: 'center', alignItems: 'center', marginLeft: 10 },
  body: { padding: 20 },
  categoryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 24 },
  categoryChip: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.inputBg, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 20 },
  categoryLabel: { marginLeft: 6, fontSize: 12, color: colors.textDark },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: colors.textDark },
  seeAll: { fontSize: 12, color: colors.primary, fontWeight: '600' },
  eventCard: { width: 160, marginRight: 14 },
  eventImage: { width: 160, height: 100, borderRadius: 14, marginBottom: 8 },
  eventTitle: { fontSize: 13, fontWeight: '600', color: colors.textDark },
  eventDate: { fontSize: 11, color: colors.textGray, marginTop: 2 },
  inviteBanner: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#DDF3F7', borderRadius: 16, padding: 16, marginVertical: 20 },
  inviteTitle: { fontSize: 15, fontWeight: '700', color: colors.textDark },
  inviteSub: { fontSize: 12, color: colors.textGray, marginTop: 2, marginBottom: 10 },
  inviteBtn: { alignSelf: 'flex-start', backgroundColor: '#22D3EE', borderRadius: 8, paddingHorizontal: 16, paddingVertical: 7 },
  inviteBtnText: { color: '#fff', fontWeight: '700', fontSize: 11 },
  nearbyRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  nearbyImage: { width: 64, height: 64, borderRadius: 12 },
  nearbyTitle: { fontSize: 13, fontWeight: '600', color: colors.textDark },
  nearbyDate: { fontSize: 11, color: colors.textGray, marginTop: 4 },
});