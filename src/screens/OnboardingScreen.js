import { useRef, useState } from 'react';
import { View, Text, FlatList, StyleSheet, Dimensions, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import colors from '../theme/colors';

const { width } = Dimensions.get('window');

const slides = [
  { id: '1', title: 'Explore Upcoming and\nNearby Events', description: 'In publishing and graphic design, Lorem is a placeholder text commonly' },
  { id: '2', title: 'We Have Modern Events\nCalendar Feature', description: 'In publishing and graphic design, Lorem is a placeholder text commonly' },
  { id: '3', title: 'To Look Up More Events or\nActivities Nearby By Map', description: 'In publishing and graphic design, Lorem is a placeholder text commonly' },
];

export default function OnboardingScreen({ navigation }) {
  const [index, setIndex] = useState(0);
  const listRef = useRef(null);

  const handleNext = () => {
    if (index < slides.length - 1) {
      listRef.current.scrollToIndex({ index: index + 1 });
    } else {
      navigation.replace('SignIn');
    }
  };

  return (
    <View style={styles.container}>
      <FlatList
        ref={listRef}
        data={slides}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        onMomentumScrollEnd={(e) => setIndex(Math.round(e.nativeEvent.contentOffset.x / width))}
        renderItem={() => (
          <View style={[styles.slide, { width }]}>
            {/* Thay View này bằng <Image source={require('../../assets/onboarding1.png')} /> khi bạn có ảnh minh hoạ thật */}
            <View style={styles.illustration} />
          </View>
        )}
      />
      <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.bottomCard}>
        <Text style={styles.title}>{slides[index].title}</Text>
        <Text style={styles.description}>{slides[index].description}</Text>
        <View style={styles.footer}>
          <TouchableOpacity onPress={() => navigation.replace('SignIn')}>
            <Text style={styles.skip}>Skip</Text>
          </TouchableOpacity>
          <View style={styles.dots}>
            {slides.map((_, i) => (
              <View key={i} style={[styles.dot, i === index && styles.dotActive]} />
            ))}
          </View>
          <TouchableOpacity onPress={handleNext}>
            <Text style={styles.next}>Next</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  slide: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  illustration: { width: '80%', height: 260, borderRadius: 24, backgroundColor: '#EFEFFB' },
  bottomCard: { padding: 24, borderTopLeftRadius: 30, borderTopRightRadius: 30 },
  title: { color: '#fff', fontSize: 20, fontWeight: '700', marginBottom: 8 },
  description: { color: '#E4E3FF', fontSize: 13, marginBottom: 24 },
  footer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  skip: { color: '#E4E3FF', fontSize: 14 },
  next: { color: '#fff', fontSize: 14, fontWeight: '700' },
  dots: { flexDirection: 'row' },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#B3B0FF', marginHorizontal: 3 },
  dotActive: { backgroundColor: '#fff', width: 16 },
});