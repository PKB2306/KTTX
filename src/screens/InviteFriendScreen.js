import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '../theme/colors';
import Avatar from '../components/Avatar';
import { friends } from '../data/social';

export default function InviteFriendScreen({ navigation }) {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(['1', '2', '5']);

  const toggle = (id) =>
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const filtered = friends.filter((f) => f.name.toLowerCase().includes(query.toLowerCase()));

  return (
    <View style={styles.overlay}>
      <TouchableOpacity style={{ flex: 1 }} activeOpacity={1} onPress={() => navigation.goBack()} />

      <View style={styles.sheet}>
        <View style={styles.handle} />
        <Text style={styles.title}>Invite Friend</Text>

        <View style={styles.searchBox}>
          <TextInput style={styles.searchInput} placeholder="Search" value={query} onChangeText={setQuery} />
          <Ionicons name="search-outline" size={18} color={colors.primary} />
        </View>

        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingBottom: 100 }}
          renderItem={({ item }) => {
            const checked = selected.includes(item.id);
            return (
              <TouchableOpacity style={styles.row} onPress={() => toggle(item.id)}>
                <Avatar name={item.name} size={36} />
                <View style={{ flex: 1, marginLeft: 12 }}>
                  <Text style={styles.name}>{item.name}</Text>
                  <Text style={styles.followers}>{item.followers}</Text>
                </View>
                <Ionicons
                  name={checked ? 'checkmark-circle' : 'checkmark-circle-outline'}
                  size={22}
                  color={checked ? colors.primary : colors.border}
                />
              </TouchableOpacity>
            );
          }}
        />

        <TouchableOpacity style={styles.inviteBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.inviteText}>INVITE</Text>
          <Ionicons name="arrow-forward" size={16} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)' },
  sheet: { height: '85%', backgroundColor: '#fff', borderTopLeftRadius: 24, borderTopRightRadius: 24, paddingHorizontal: 20, paddingTop: 10 },
  handle: { alignSelf: 'center', width: 40, height: 4, borderRadius: 2, backgroundColor: colors.border, marginBottom: 14 },
  title: { fontSize: 18, fontWeight: '700', color: colors.textDark, marginBottom: 14 },
  searchBox: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: colors.border, borderRadius: 12, paddingHorizontal: 14, height: 44, marginBottom: 12 },
  searchInput: { flex: 1, fontSize: 14 },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10 },
  name: { fontSize: 13, fontWeight: '700', color: colors.textDark },
  followers: { fontSize: 11, color: colors.textGray, marginTop: 2 },
  inviteBtn: { position: 'absolute', bottom: 24, alignSelf: 'center', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: colors.primary, borderRadius: 12, height: 50, width: '70%', elevation: 5 },
  inviteText: { color: '#fff', fontWeight: '700', marginRight: 8, letterSpacing: 1 },
});