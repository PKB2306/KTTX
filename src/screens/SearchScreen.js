import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '../theme/colors';
import { events } from '../data/events';

export default function SearchScreen({ navigation }) {
  const [query, setQuery] = useState('');
  const filtered = events.filter((e) => e.title.toLowerCase().includes(query.toLowerCase()));

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={22} color={colors.textDark} />
        </TouchableOpacity>
        <Text style={styles.title}>Search</Text>
        <View style={{ width: 22 }} />
      </View>

      <View style={styles.searchRow}>
        <View style={styles.searchBox}>
          <Ionicons name="search-outline" size={18} color={colors.textGray} />
          <TextInput style={styles.searchInput} placeholder="Search..." value={query} onChangeText={setQuery} autoFocus />
        </View>
        <TouchableOpacity style={styles.filterBtn} onPress={() => navigation.navigate('Filter')}>
          <Ionicons name="options-outline" size={18} color="#fff" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingHorizontal: 20 }}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.row} onPress={() => navigation.navigate('EventDetails', { event: item })}>
            <View style={[styles.rowImage, { backgroundColor: item.color }]} />
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={styles.rowDate}>{item.date}</Text>
              <Text style={styles.rowTitle} numberOfLines={2}>{item.title}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingTop: 55 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, marginBottom: 16 },
  title: { fontSize: 16, fontWeight: '700', color: colors.textDark },
  searchRow: { flexDirection: 'row', paddingHorizontal: 20, marginBottom: 16 },
  searchBox: { flex: 1, flexDirection: 'row', alignItems: 'center', backgroundColor: colors.inputBg, borderRadius: 12, height: 46, paddingHorizontal: 14 },
  searchInput: { flex: 1, marginLeft: 8, fontSize: 14 },
  filterBtn: { width: 46, height: 46, borderRadius: 12, backgroundColor: colors.primary, justifyContent: 'center', alignItems: 'center', marginLeft: 10 },
  row: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  rowImage: { width: 64, height: 64, borderRadius: 12 },
  rowDate: { fontSize: 11, color: colors.primary, fontWeight: '600' },
  rowTitle: { fontSize: 13, fontWeight: '600', color: colors.textDark, marginTop: 4 },
});