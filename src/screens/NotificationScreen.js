import { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '../theme/colors';
import Avatar from '../components/Avatar';
import { notifications } from '../data/social';

export default function NotificationScreen({ navigation }) {
  const [items, setItems] = useState(notifications); // đổi thành useState([]) để xem trạng thái rỗng

  const remove = (id) => setItems((prev) => prev.filter((n) => n.id !== id));

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <View style={styles.headerLeft}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={22} color={colors.textDark} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Notification</Text>
        </View>
        <Ionicons name="ellipsis-vertical" size={20} color={colors.textDark} />
      </View>

      {items.length === 0 ? (
        <View style={styles.empty}>
          <View style={styles.emptyIcon}>
            <Ionicons name="notifications-outline" size={44} color={colors.primary} />
          </View>
          <Text style={styles.emptyTitle}>No Notifications!</Text>
          <Text style={styles.emptyText}>Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor</Text>
        </View>
      ) : (
        <FlatList
          data={items}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 30 }}
          renderItem={({ item }) => (
            <View style={styles.item}>
              <Avatar name={item.name} size={40} />
              <View style={{ flex: 1, marginLeft: 12 }}>
                <View style={styles.itemTop}>
                  <Text style={styles.itemText} numberOfLines={2}>
                    <Text style={styles.itemName}>{item.name} </Text>
                    {item.text}
                  </Text>
                  <Text style={styles.itemTime}>{item.time}</Text>
                </View>

                {item.type === 'invite' && (
                  <View style={styles.btnRow}>
                    <TouchableOpacity style={styles.rejectBtn} onPress={() => remove(item.id)}>
                      <Text style={styles.rejectText}>Reject</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.acceptBtn} onPress={() => remove(item.id)}>
                      <Text style={styles.acceptText}>Accept</Text>
                    </TouchableOpacity>
                  </View>
                )}
              </View>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingTop: 55 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, marginBottom: 16 },
  headerLeft: { flexDirection: 'row', alignItems: 'center' },
  headerTitle: { marginLeft: 12, fontSize: 18, fontWeight: '700', color: colors.textDark },
  empty: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 40 },
  emptyIcon: { width: 90, height: 90, borderRadius: 45, backgroundColor: colors.inputBg, justifyContent: 'center', alignItems: 'center', marginBottom: 20 },
  emptyTitle: { fontSize: 16, fontWeight: '700', color: colors.textDark, marginBottom: 8 },
  emptyText: { fontSize: 12, color: colors.textGray, textAlign: 'center', lineHeight: 18 },
  item: { flexDirection: 'row', paddingVertical: 12 },
  itemTop: { flexDirection: 'row', justifyContent: 'space-between' },
  itemText: { flex: 1, fontSize: 12, color: colors.textGray, lineHeight: 17, paddingRight: 8 },
  itemName: { fontWeight: '700', color: colors.textDark },
  itemTime: { fontSize: 10, color: colors.textGray },
  btnRow: { flexDirection: 'row', marginTop: 10 },
  rejectBtn: { flex: 1, borderWidth: 1, borderColor: colors.border, borderRadius: 8, height: 32, justifyContent: 'center', alignItems: 'center', marginRight: 10 },
  rejectText: { fontSize: 12, color: colors.textGray, fontWeight: '600' },
  acceptBtn: { flex: 1, backgroundColor: colors.primary, borderRadius: 8, height: 32, justifyContent: 'center', alignItems: 'center' },
  acceptText: { fontSize: 12, color: '#fff', fontWeight: '700' },
});