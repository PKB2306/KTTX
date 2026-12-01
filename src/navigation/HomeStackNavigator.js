import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import EventDetailsScreen from '../screens/EventDetailsScreen';
import MapViewScreen from '../screens/MapViewScreen';
import SearchScreen from '../screens/SearchScreen';
import EventsScreen from '../screens/EventsScreen';
import FilterScreen from '../screens/FilterScreen';
import ProfileScreen from '../screens/ProfileScreen';
import OrganizerProfileScreen from '../screens/OrganizerProfileScreen';
import NotificationScreen from '../screens/NotificationScreen';
import InviteFriendScreen from '../screens/InviteFriendScreen';
import ShareScreen from '../screens/ShareScreen';

const Stack = createNativeStackNavigator();

export default function HomeStackNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="EventDetails" component={EventDetailsScreen} />
      <Stack.Screen name="MapView" component={MapViewScreen} />
      <Stack.Screen name="Search" component={SearchScreen} />
      <Stack.Screen name="Events" component={EventsScreen} />
      <Stack.Screen name="Filter" component={FilterScreen} options={{ presentation: 'modal' }} />

      <Stack.Screen name="Profile" component={ProfileScreen} />
      <Stack.Screen name="OrganizerProfile" component={OrganizerProfileScreen} />
      <Stack.Screen name="Notification" component={NotificationScreen} />
      <Stack.Screen
        name="InviteFriend"
        component={InviteFriendScreen}
        options={{ presentation: 'transparentModal', animation: 'slide_from_bottom' }}
      />
      <Stack.Screen
        name="Share"
        component={ShareScreen}
        options={{ presentation: 'transparentModal', animation: 'slide_from_bottom' }}
      />
    </Stack.Navigator>
  );
}