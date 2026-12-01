import { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import Slider from '@react-native-community/slider';
import { Ionicons } from '@expo/vector-icons';
import colors from '../theme/colors';

const categories = [
  { id: '1', label: 'Sports', icon: 'basketball-outline' },
  { id: '2', label: 'Music', icon: 'musical-notes-outline' },
  { id: '3', label: 'Art', icon: 'color-palette-outline' },
  { id: '4', label: 'Food', icon: 'fast-food-outline' },
];

const timeOptions = ['Today', 'Tomorrow', 'This week'];

export default function FilterScreen({ navigation }) {
  const [activeCategory, setActiveCategory] = useState('2');
  const [activeTime, setActiveTime] = useState('Tomorrow');
  const [price, setPrice] = useState(120);

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>Filter</Text>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="close" size={24} color={colors.textDark} />
        </TouchableOpacity>
      </View>

      <ScrollView>
        <View style={styles.categoryRow}>
          {categories.map((c) => (
            <TouchableOpacity key={c.id} style={styles.categoryItem} onPress={() => setActiveCategory(c.id)}>
              <View style={[styles.categoryIcon, activeCategory === c.id && styles.categoryIconActive]}>
                <Ionicons name={c.icon} size={20} color={activeCategory === c.id ? '#fff' : colors.primary} />
              </View>
              <Text style={styles.categoryLabel}>{c.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Time & Date</Text>
        <View style={styles.timeRow}>
          {timeOptions.map((t) => (
            <TouchableOpacity key={t} style={[styles.timeChip, activeTime === t && styles.timeChipActive]} onPress={() => setActiveTime(t)}>
              <Text style={[styles.timeChipText, activeTime === t && styles.timeChipTextActive]}>{t}</Text>
            </TouchableOpacity>
          ))}
        </View>
        <TouchableOpacity style={styles.dateRow}>
          <Ionicons name="calendar-outline" size={16} color={colors.primary} />
          <Text style={styles.dateText}>Choose from calendar</Text>
        </TouchableOpacity>

        <Text style={styles.sectionTitle}>Location</Text>
        <View style={styles.locationRow}>
          <Ionicons name="location-outline" size={16} color={colors.primary} />
          <Text style={styles.locationText}>New York, USA</Text>
          <Ionicons name="chevron-forward" size={16} color={colors.textGray} style={{ marginLeft: 'auto' }} />
        </View>

        <View style={styles.priceHeader}>
          <Text style={styles.sectionTitle}>Select price range</Text>
          <Text style={styles.priceValue}>${'$'}20-{Math.round(price)}</Text>
        </View>
        <Slider
          style={{ width: '100%', height: 40 }}
          minimumValue={20}
          maximumValue={200}
          value={price}
          onValueChange={setPrice}
          minimumTrackTintColor={colors.primary}
          maximumTrackTintColor={colors.border}
          thumbTintColor={colors.primary}
        />
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.resetBtn}>
          <Text style={styles.resetText}>RESET</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.applyBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.applyText}>APPLY</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 20, paddingTop: 55 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
  title: { fontSize: 18, fontWeight: '700', color: colors.textDark },
  categoryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 24 },
  categoryItem: { alignItems: 'center' },
  categoryIcon: { width: 50, height: 50, borderRadius: 25, backgroundColor: colors.inputBg, justifyContent: 'center', alignItems: 'center', marginBottom: 6 },
  categoryIconActive: { backgroundColor: colors.primary },
  categoryLabel: { fontSize: 11, color: colors.textDark },
  sectionTitle: { fontSize: 14, fontWeight: '700', color: colors.textDark, marginBottom: 12 },
  timeRow: { flexDirection: 'row', marginBottom: 14 },
  timeChip: { backgroundColor: colors.inputBg, borderRadius: 20, paddingHorizontal: 16, paddingVertical: 8, marginRight: 8 },
  timeChipActive: { backgroundColor: colors.primary },
  timeChipText: { fontSize: 12, color: colors.textDark },
  timeChipTextActive: { color: '#fff' },
  dateRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 24 },
  dateText: { marginLeft: 8, fontSize: 13, color: colors.primary, fontWeight: '600' },
  locationRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.inputBg, borderRadius: 12, padding: 14, marginBottom: 24 },
  locationText: { marginLeft: 8, fontSize: 13, color: colors.textDark },
  priceHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  priceValue: { fontSize: 13, color: colors.primary, fontWeight: '700' },
  footer: { flexDirection: 'row', paddingTop: 16 },
  resetBtn: { flex: 1, borderWidth: 1, borderColor: colors.border, borderRadius: 12, height: 50, justifyContent: 'center', alignItems: 'center', marginRight: 10 },
  resetText: { color: colors.textDark, fontWeight: '700', fontSize: 12 },
  applyBtn: { flex: 1, backgroundColor: colors.primary, borderRadius: 12, height: 50, justifyContent: 'center', alignItems: 'center' },
  applyText: { color: '#fff', fontWeight: '700', fontSize: 12 },
});