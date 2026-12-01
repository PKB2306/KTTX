import { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '../theme/colors';
import { events } from '../data/events';

export default function EventsScreen({ navigation }) {
  const [tab, setTab] = useState('upcoming');
  const data = tab === 'upcoming' ? events : [];

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={22} color={colors.textDark} />
        </TouchableOpacity>
        <Text style={styles.title}>Events</Text>
        <Ionicons name="ellipsis-vertical" size={20} color={colors.textDark} />
      </View>

      <View style={styles.tabRow}>
        <TouchableOpacity style={[styles.tab, tab === 'upcoming' && styles.tabActive]} onPress={() => setTab('upcoming')}>
          <Text style={[styles.tabText, tab === 'upcoming' && styles.tabTextActive]}>Upcoming</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.tab, tab === 'past' && styles.tabActive]} onPress={() => setTab('past')}>
          <Text style={[styles.tabText, tab === 'past' && styles.tabTextActive]}>Past Events</Text>
        </TouchableOpacity>
      </View>

      {data.length === 0 ? (
        <View style={styles.emptyState}>
          <Ionicons name="calendar-outline" size={48} color={colors.primary} />
          <Text style={styles.emptyTitle}>No Upcoming Event</Text>
          <Text style={styles.emptyText}>Lorem ipsum dolor sit amet, consectetur</Text>
          <TouchableOpacity style={styles.exploreBtn} onPress={() => navigation.navigate('Home')}>
            <Text style={styles.exploreText}>EXPLORE EVENTS</Text>
            <Ionicons name="arrow-forward" size={16} color="#fff" />
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={data}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingHorizontal: 20 }}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.row} onPress={() => navigation.navigate('EventDetails', { event: item })}>
              <View style={[styles.rowImage, { backgroundColor: item.color }]} />
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={styles.rowDate}>{item.date}</Text>
                <Text style={styles.rowTitle} numberOfLines={2}>{item.title}</Text>
                <Text style={styles.rowLocation}>{item.location}</Text>
              </View>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingTop: 55 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, marginBottom: 16 },
  title: { fontSize: 16, fontWeight: '700', color: colors.textDark },
  tabRow: { flexDirection: 'row', backgroundColor: colors.inputBg, marginHorizontal: 20, borderRadius: 12, padding: 4, marginBottom: 20 },
  tab: { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: 10 },
  tabActive: { backgroundColor: colors.primary },
  tabText: { fontSize: 13, color: colors.textGray, fontWeight: '600' },
  tabTextActive: { color: '#fff' },
  emptyState: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 40 },
  emptyTitle: { fontSize: 16, fontWeight: '700', color: colors.textDark, marginTop: 16, marginBottom: 6 },
  emptyText: { fontSize: 13, color: colors.textGray, textAlign: 'center', marginBottom: 24 },
  exploreBtn: { flexDirection: 'row', backgroundColor: colors.primary, borderRadius: 12, paddingHorizontal: 24, height: 48, justifyContent: 'center', alignItems: 'center' },
  exploreText: { color: '#fff', fontWeight: '700', marginRight: 8, letterSpacing: 1, fontSize: 12 },
  row: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  rowImage: { width: 64, height: 64, borderRadius: 12 },
  rowDate: { fontSize: 11, color: colors.primary, fontWeight: '600' },
  rowTitle: { fontSize: 13, fontWeight: '600', color: colors.textDark, marginTop: 2 },
  rowLocation: { fontSize: 11, color: colors.textGray, marginTop: 2 },
});