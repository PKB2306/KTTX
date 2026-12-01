import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';
import { Ionicons } from '@expo/vector-icons';
import colors from '../theme/colors';
import { events } from '../data/events';

const categories = ['Sports', 'Music', 'Food'];

// Toạ độ mẫu quanh New York cho từng sự kiện
const points = events.map((e, i) => ({
  id: e.id,
  lat: 40.7128 + (i % 3) * 0.012 - 0.01,
  lng: -74.006 + Math.floor(i / 2) * 0.015 - 0.01,
  color: e.color,
}));

const html = `
<!DOCTYPE html>
<html>
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"/>
  <style>html,body,#map{height:100%;margin:0;padding:0}</style>
</head>
<body>
  <div id="map"></div>
  <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
  <script>
    var points = ${JSON.stringify(points)};
    var map = L.map('map', { zoomControl: false }).setView([40.7128, -74.006], 13);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '© OpenStreetMap'
    }).addTo(map);
    points.forEach(function (p) {
      var icon = L.divIcon({
        className: '',
        html: '<div style="width:22px;height:22px;border-radius:50%;background:' + p.color + ';border:3px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,.4)"></div>',
        iconSize: [22, 22]
      });
      L.marker([p.lat, p.lng], { icon: icon }).addTo(map).on('click', function () {
        window.ReactNativeWebView.postMessage(p.id);
      });
    });
  </script>
</body>
</html>
`;

export default function MapViewScreen({ navigation }) {
  const [active, setActive] = useState('Music');
  const [selectedId, setSelectedId] = useState('2');
  const selected = events.find((e) => e.id === selectedId) || events[0];

  return (
    <View style={styles.container}>
      <WebView
        style={StyleSheet.absoluteFillObject}
        originWhitelist={['*']}
        source={{ html, baseUrl: 'https://localhost' }}
        javaScriptEnabled
        onMessage={(e) => setSelectedId(e.nativeEvent.data)}
      />

      <View style={styles.searchBar}>
        <View style={styles.searchRow}>
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={20} color={colors.textDark} />
          </TouchableOpacity>
          <View style={styles.searchBox}>
            <Ionicons name="search-outline" size={18} color={colors.textGray} />
            <TextInput style={styles.searchInput} placeholder="Find food or restaurant..." />
          </View>
        </View>
        <View style={styles.chipsRow}>
          {categories.map((c) => (
            <TouchableOpacity key={c} style={[styles.chip, active === c && styles.chipActive]} onPress={() => setActive(c)}>
              <Text style={[styles.chipText, active === c && styles.chipTextActive]}>{c}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <TouchableOpacity style={styles.bottomCard} onPress={() => navigation.navigate('EventDetails', { event: selected })}>
        <View style={[styles.cardImage, { backgroundColor: selected.color }]} />
        <View style={{ flex: 1, marginLeft: 12 }}>
          <Text style={styles.cardDate}>{selected.date}</Text>
          <Text style={styles.cardTitle} numberOfLines={1}>{selected.title}</Text>
          <Text style={styles.cardLocation} numberOfLines={1}>{selected.location}</Text>
        </View>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  searchBar: { position: 'absolute', top: 55, left: 20, right: 20 },
  searchRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  backBtn: { width: 46, height: 46, borderRadius: 12, backgroundColor: '#fff', justifyContent: 'center', alignItems: 'center', marginRight: 10, elevation: 3 },
  searchBox: { flex: 1, flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 12, height: 46, paddingHorizontal: 14, elevation: 3 },
  searchInput: { flex: 1, marginLeft: 8, fontSize: 13 },
  chipsRow: { flexDirection: 'row' },
  chip: { backgroundColor: '#fff', borderRadius: 20, paddingHorizontal: 14, paddingVertical: 8, marginRight: 8, elevation: 3 },
  chipActive: { backgroundColor: colors.primary },
  chipText: { fontSize: 12, color: colors.textDark },
  chipTextActive: { color: '#fff' },
  bottomCard: { position: 'absolute', bottom: 24, left: 20, right: 20, backgroundColor: '#fff', borderRadius: 14, padding: 12, flexDirection: 'row', alignItems: 'center', elevation: 4 },
  cardImage: { width: 56, height: 56, borderRadius: 10 },
  cardDate: { fontSize: 11, color: colors.primary, fontWeight: '600' },
  cardTitle: { fontSize: 13, fontWeight: '700', color: colors.textDark, marginTop: 2 },
  cardLocation: { fontSize: 11, color: colors.textGray, marginTop: 2 },
});