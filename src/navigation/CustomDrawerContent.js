import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { DrawerContentScrollView } from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';
import colors from '../theme/colors';

const menuItems = [
  { icon: 'person-outline', label: 'My Profile', screen: 'Profile' },
  { icon: 'chatbubble-outline', label: 'Message' },
  { icon: 'calendar-outline', label: 'Calendar', screen: 'Events' },
  { icon: 'bookmark-outline', label: 'Bookmark' },
  { icon: 'call-outline', label: 'Contact Us' },
  { icon: 'settings-outline', label: 'Settings' },
  { icon: 'help-circle-outline', label: 'Helps & FAQs' },
  { icon: 'map-outline', label: 'Map', screen: 'MapView' },
];

export default function CustomDrawerContent(props) {
  const handlePress = (item) => {
    props.navigation.closeDrawer();
    if (item.screen) {
      props.navigation.navigate('HomeStack', { screen: item.screen });
    }
  };

  const handleSignOut = () => {
    props.navigation.closeDrawer();
    props.navigation.getParent()?.reset({
      index: 0,
      routes: [{ name: 'SignIn' }],
    });
  };

  return (
    <DrawerContentScrollView {...props} contentContainerStyle={styles.container}>
      <View style={styles.profile}>
        <View style={styles.avatar} />
        <Text style={styles.name}>Ashfak Sayem</Text>
      </View>

      {menuItems.map((item) => (
        <TouchableOpacity key={item.label} style={styles.menuItem} onPress={() => handlePress(item)}>
          <Ionicons name={item.icon} size={20} color={colors.textDark} />
          <Text style={styles.menuLabel}>{item.label}</Text>
        </TouchableOpacity>
      ))}

      <TouchableOpacity style={styles.menuItem} onPress={handleSignOut}>
        <Ionicons name="log-out-outline" size={20} color={colors.textDark} />
        <Text style={styles.menuLabel}>Sign Out</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.upgradeButton}>
        <Text style={styles.upgradeText}>Upgrade to Pro</Text>
      </TouchableOpacity>
    </DrawerContentScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 20 },
  profile: { alignItems: 'center', marginBottom: 24 },
  avatar: { width: 64, height: 64, borderRadius: 32, backgroundColor: colors.inputBg, marginBottom: 10 },
  name: { fontSize: 16, fontWeight: '700', color: colors.textDark },
  menuItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12 },
  menuLabel: { marginLeft: 14, fontSize: 14, color: colors.textDark },
  upgradeButton: { backgroundColor: colors.primary, borderRadius: 12, height: 46, justifyContent: 'center', alignItems: 'center', marginTop: 20 },
  upgradeText: { color: '#fff', fontWeight: '700', fontSize: 13 },
});