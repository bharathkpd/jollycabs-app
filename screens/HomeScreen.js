import React, { useState, useEffect, useRef } from 'react';
import {
  StyleSheet, View, Text, ScrollView, TouchableOpacity,
  Linking, Dimensions, Animated, Image
} from 'react-native';
import { TextInput, Button, Card, Avatar, Badge, IconButton } from 'react-native-paper';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import * as Location from 'expo-location';
import AsyncStorage from '@react-native-async-storage/async-storage';

const { width } = Dimensions.get('window');

const SERVICES = [
  { icon: 'car-arrow-right', label: 'Outstation', color: '#3A86FF', screen: 'OutstationScreen' },
  { icon: 'refresh', label: 'Round Trip', color: '#8338EC', screen: 'OutstationScreen' },
  { icon: 'airplane', label: 'Airport', color: '#EF4444', screen: 'TripDetails' },
  { icon: 'city', label: 'City Ride', color: '#22C55E', screen: 'TripDetails' },
  { icon: 'temple-hindu', label: 'Srisailam', color: '#F5C518', screen: 'Srisailam' },
  { icon: 'briefcase', label: 'Corporate', color: '#06D6A0', screen: 'TripDetails' },
  { icon: 'heart', label: 'Wedding', color: '#FF006E', screen: 'TripDetails' },
  { icon: 'dots-horizontal', label: 'More', color: '#1A1A1A', screen: 'Fleet' },
];

const QUICK_ROUTES = [
  { id: '1', from: 'Hyderabad', to: 'Srisailam', distance: 230, time: '4.5 hrs', icon: 'temple-hindu' },
  { id: '2', from: 'Hyderabad', to: 'Tirupati', distance: 560, time: '8 hrs', icon: 'hands-pray' },
  { id: '3', from: 'Hyderabad', to: 'Vijayawada', distance: 275, time: '4 hrs', icon: 'bridge' },
  { id: '4', from: 'Hyderabad', to: 'Bangalore', distance: 570, time: '9 hrs', icon: 'office-building' },
  { id: '5', from: 'Hyderabad', to: 'Warangal', distance: 145, time: '2.5 hrs', icon: 'castle' },
  { id: '6', from: 'Hyderabad', to: 'Nagpur', distance: 500, time: '8 hrs', icon: 'leaf' },
];

const FLEET = [
  { id: '1', name: 'Swift Dzire', category: 'Sedan', seater: '4+1', rate: '₹12/km', color: '#3A86FF', image: require('../assets/images/swift_dzire.jpg') },
  { id: '2', name: 'Mahindra XUV300', category: 'Compact SUV', seater: '4+1', rate: '₹14/km', color: '#8338EC', image: require('../assets/images/mahindra_xuv300.jpg') },
  { id: '3', name: 'Maruti Fronx', category: 'Compact SUV', seater: '4+1', rate: '₹14/km', color: '#FF006E', image: require('../assets/images/maruti_fronx.jpg') },
  { id: '4', name: 'Maruti Ertiga', category: 'Family MPV', seater: '6+1', rate: '₹16/km', color: '#FFBE0B', image: require('../assets/images/maruti_ertiga.jpg') },
  { id: '5', name: 'KIA Carens', category: 'Premium MPV', seater: '6+1', rate: '₹17/km', color: '#FB5607', image: require('../assets/images/kia_carens.jpg') },
  { id: '6', name: 'Innova Crysta', category: 'Luxury MPV', seater: '6+1', rate: '₹20/km', color: '#06D6A0', image: require('../assets/images/innova_crysta.jpg') },
  { id: '7', name: 'Tata Safari', category: 'Premium SUV', seater: '5+1', rate: '₹18/km', color: '#118AB2', image: require('../assets/images/tata_safari.jpg') },
];

const TRUST_ITEMS = [
  { icon: 'shield-check', label: 'Verified Drivers', value: '500+' },
  { icon: 'star', label: 'Happy Customers', value: '10K+' },
  { icon: 'map-marker', label: 'Cities Covered', value: '50+' },
  { icon: 'clock', label: 'Availability', value: '24/7' },
];

export default function HomeScreen({ navigation }) {
  const [userName, setUserName] = useState('Rider');
  const [fromText, setFromText] = useState('Fetching location...');
  const [toText, setToText] = useState('');
  const [selectedTripType, setSelectedTripType] = useState('Outstation');
  const swapAnim = useRef(new Animated.Value(0)).current;

  useFocusEffect(
    React.useCallback(() => {
      const loadUser = async () => {
        try {
          const userData = await AsyncStorage.getItem('userData');
          if (userData) {
            const parsed = JSON.parse(userData);
            if (parsed.name) setUserName(parsed.name.split(' ')[0]);
          }
        } catch (e) {}
      };
      loadUser();
    }, [])
  );

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') { if (mounted) setFromText('Kukatpally, Hyderabad'); return; }
        const loc = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
        const geo = await Location.reverseGeocodeAsync({ latitude: loc.coords.latitude, longitude: loc.coords.longitude });
        if (mounted && geo?.length > 0) {
          const { name, district, city } = geo[0];
          setFromText(`${name || ''} ${district || city || 'Hyderabad'}`.trim());
        } else if (mounted) setFromText('Kukatpally, Hyderabad');
      } catch { if (mounted) setFromText('Kukatpally, Hyderabad'); }
    })();
    return () => { mounted = false; };
  }, []);

  const handleSwap = () => {
    Animated.sequence([
      Animated.timing(swapAnim, { toValue: 1, duration: 250, useNativeDriver: true }),
      Animated.timing(swapAnim, { toValue: 0, duration: 0, useNativeDriver: true }),
    ]).start(() => {
      const tmp = fromText;
      setFromText(toText || 'Hyderabad, Telangana');
      setToText(tmp);
    });
  };

  const handleSearchCabs = () => {
    navigation.navigate('TripDetails', {
      from: fromText, to: toText || 'Enter destination',
      tripType: selectedTripType,
    });
  };

  const handleService = (service) => {
    if (service.screen === 'Fleet') navigation.navigate('Fleet');
    else if (service.screen === 'Srisailam') navigation.navigate('Srisailam');
    else if (service.screen === 'OutstationScreen') navigation.navigate('Outstation');
    else navigation.navigate('TripDetails', { from: fromText, to: '', tripType: service.label });
  };

  const handleWhatsApp = () => {
    const msg = `Hi JollyCabs! I want to book a cab.\nPickup: ${fromText}\nDrop: ${toText || 'Not specified'}\nTrip Type: ${selectedTripType}`;
    Linking.openURL(`https://wa.me/917981232371?text=${encodeURIComponent(msg)}`);
  };

  const spin = swapAnim.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '180deg'] });

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>{getGreeting()}</Text>
            <Text style={styles.name}>{userName}</Text>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <TouchableOpacity onPress={() => navigation.navigate('Contact')} style={styles.notifBtn}>
              <IconButton icon="phone" iconColor="#F5C518" size={22} style={{ margin: 0 }} />
            </TouchableOpacity>
            <Avatar.Text size={38} label={userName.slice(0, 2).toUpperCase()}
              style={styles.avatar} labelStyle={styles.avatarLabel} />
          </View>
        </View>

        {/* Hero Search Card */}
        <View style={styles.searchCard}>
          <Text style={styles.searchCardTitle}>Where are you going today?</Text>

          <View style={styles.inputsBlock}>
            <View style={styles.dotLine}>
              <View style={[styles.dot, { backgroundColor: '#22C55E' }]} />
              <View style={styles.vertLine} />
              <View style={[styles.dot, { backgroundColor: '#EF4444' }]} />
            </View>
            <View style={styles.inputsCol}>
              <TextInput
                value={fromText} onChangeText={setFromText}
                placeholder="Pickup Location"
                mode="flat" dense style={styles.locInput}
                underlineColor="transparent" activeUnderlineColor="transparent"
              />
              <View style={styles.inputDivider} />
              <TextInput
                value={toText} onChangeText={setToText}
                placeholder="Where to? Drop location..."
                mode="flat" dense style={styles.locInput}
                underlineColor="transparent" activeUnderlineColor="transparent"
              />
            </View>
            <Animated.View style={{ transform: [{ rotate: spin }] }}>
              <TouchableOpacity style={styles.swapBtn} onPress={handleSwap}>
                <IconButton icon="swap-vertical" iconColor="#F5C518" size={20} style={{ margin: 0 }} />
              </TouchableOpacity>
            </Animated.View>
          </View>

          {/* Trip Type Pills */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.pillsRow}>
            {['Outstation', 'Round Trip', 'Airport', 'City Ride'].map(type => (
              <TouchableOpacity key={type}
                style={[styles.pill, selectedTripType === type && styles.pillActive]}
                onPress={() => setSelectedTripType(type)}>
                <Text style={[styles.pillText, selectedTripType === type && styles.pillTextActive]}>{type}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <TouchableOpacity style={styles.searchBtn} onPress={handleSearchCabs}>
            <IconButton icon="magnify" iconColor="#1A1A1A" size={20} style={{ margin: 0 }} />
            <Text style={styles.searchBtnText}>Search Available Cabs</Text>
          </TouchableOpacity>
        </View>

        {/* Services Grid */}
        <Text style={styles.sectionTitle}>Our Services</Text>
        <View style={styles.servicesGrid}>
          {SERVICES.map((s, i) => (
            <TouchableOpacity key={i} style={styles.serviceItem} onPress={() => handleService(s)}>
              <View style={[styles.serviceIcon, { backgroundColor: s.color + '20', borderColor: s.color + '40', borderWidth: 1 }]}>
                <IconButton icon={s.icon} iconColor={s.color} size={24} style={{ margin: 0 }} />
              </View>
              <Text style={styles.serviceLabel}>{s.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Trust Strip */}
        <View style={styles.trustStrip}>
          {TRUST_ITEMS.map((item, i) => (
            <View key={i} style={styles.trustItem}>
              <Text style={styles.trustValue}>{item.value}</Text>
              <Text style={styles.trustLabel}>{item.label}</Text>
            </View>
          ))}
        </View>

        {/* Srisailam Promo Banner */}
        <TouchableOpacity style={styles.srisailamBanner} onPress={() => navigation.navigate('Srisailam')} activeOpacity={0.9}>
          <Image source={require('../assets/images/srisailam_temple.jpg')} style={styles.srisailamImage} resizeMode="cover" />
          <View style={styles.srisailamOverlay}>
            <Text style={styles.srisailamTag}>Special Package</Text>
            <Text style={styles.srisailamTitle}>Srisailam Temple Tour</Text>
            <Text style={styles.srisailamSub}>Day Trip & Overnight packages from Hyderabad</Text>
            <View style={styles.srisailamBtn}>
              <Text style={styles.srisailamBtnText}>View Packages →</Text>
            </View>
          </View>
        </TouchableOpacity>

        {/* Quick Routes */}
        <View style={styles.routesHeader}>
          <Text style={styles.sectionTitle}>Popular Routes</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Outstation')}>
            <Text style={styles.seeAll}>See All</Text>
          </TouchableOpacity>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16 }}>
          {QUICK_ROUTES.map(route => (
            <TouchableOpacity key={route.id} style={styles.routeCard}
              onPress={() => navigation.navigate('TripDetails', {
                from: 'Hyderabad, Telangana', to: `${route.to}`, distance: route.distance, tripType: selectedTripType,
              })}>
              <View style={styles.routeIconBox}>
                <MaterialCommunityIcons name={route.icon} size={22} color="#F5C518" />
              </View>
              <Text style={styles.routeDestination}>{route.to}</Text>
              <Text style={styles.routeDistance}>{route.distance} km</Text>
              <View style={styles.routeTimeRow}>
                <MaterialCommunityIcons name="clock-outline" size={12} color="#888" style={{ marginRight: 4 }} />
                <Text style={styles.routeTime}>{route.time}</Text>
              </View>
              <View style={styles.routeBookBtn}>
                <Text style={styles.routeBookText}>Book →</Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Fleet Section */}
        <View style={styles.routesHeader}>
          <Text style={styles.sectionTitle}>Our Premium Fleet</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Fleet')}>
            <Text style={styles.seeAll}>View All</Text>
          </TouchableOpacity>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16 }}>
          {FLEET.map(car => (
            <TouchableOpacity key={car.id} style={styles.carCard}
              onPress={() => navigation.navigate('Fleet')}>
              <View style={[styles.carImageBox, { backgroundColor: car.color + '22' }]}>
                {car.image ? (
                  <Image source={car.image} style={styles.carImage} resizeMode="cover" />
                ) : (
                  <View style={[styles.carPlaceholder, { backgroundColor: car.color }]}>
                    <IconButton icon="car" iconColor="#FFF" size={36} />
                  </View>
                )}
              </View>
              <View style={styles.carInfo}>
                <Text style={styles.carName}>{car.name}</Text>
                <Text style={styles.carCat}>{car.category}</Text>
                <View style={styles.carBottom}>
                  <Text style={styles.carSeater}>{car.seater} Seater</Text>
                  <Text style={styles.carRate}>{car.rate}</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Why JollyCabs */}
        <View style={styles.whySection}>
          <Text style={styles.whyTitle}>Why JollyCabs?</Text>
          {[
            { icon: 'shield-account', text: 'Verified, background-checked professional drivers' },
            { icon: 'currency-inr', text: 'Transparent pricing — no hidden charges, ever' },
            { icon: 'clock-check', text: '24/7 availability including holidays & late nights' },
            { icon: 'headset', text: 'Dedicated customer support always on call' },
            { icon: 'car-wash', text: 'Well-maintained, sanitized AC vehicles only' },
          ].map((item, i) => (
            <View key={i} style={styles.whyItem}>
              <IconButton icon={item.icon} iconColor="#F5C518" size={22} style={styles.whyIcon} />
              <Text style={styles.whyText}>{item.text}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Floating WhatsApp Button */}
      <TouchableOpacity style={styles.fab} onPress={handleWhatsApp}>
        <IconButton icon="whatsapp" iconColor="#FFF" size={26} style={{ margin: 0 }} />
        <Text style={styles.fabText}>Quick Book</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 20, paddingVertical: 14,
    backgroundColor: '#1A1A1A',
  },
  greeting: { color: '#999', fontSize: 13 },
  name: { color: '#FFF', fontSize: 20, fontWeight: 'bold', marginTop: 2 },
  notifBtn: {
    width: 38, height: 38, borderRadius: 19,
    backgroundColor: '#2A2A2A', alignItems: 'center', justifyContent: 'center', marginRight: 8,
  },
  avatar: { backgroundColor: '#F5C518' },
  avatarLabel: { color: '#1A1A1A', fontWeight: 'bold' },
  searchCard: {
    backgroundColor: '#FFF', margin: 16, borderRadius: 16,
    padding: 16, elevation: 6,
    shadowColor: '#000', shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.1, shadowRadius: 8,
  },
  searchCardTitle: { fontSize: 16, fontWeight: 'bold', color: '#1A1A1A', marginBottom: 14 },
  inputsBlock: { flexDirection: 'row', alignItems: 'center', marginBottom: 14 },
  dotLine: { alignItems: 'center', width: 20, paddingVertical: 4 },
  dot: { width: 10, height: 10, borderRadius: 5 },
  vertLine: { width: 2, height: 32, backgroundColor: '#E0E0E0', marginVertical: 3 },
  inputsCol: { flex: 1, marginHorizontal: 10 },
  locInput: { backgroundColor: 'transparent', height: 40, fontSize: 14 },
  inputDivider: { height: 1, backgroundColor: '#F0F0F0', marginVertical: 2 },
  swapBtn: {
    width: 36, height: 36, borderRadius: 18,
    backgroundColor: '#1A1A1A', alignItems: 'center', justifyContent: 'center',
  },
  pillsRow: { paddingBottom: 12 },
  pill: {
    paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20,
    backgroundColor: '#F5F5F5', marginRight: 8,
    borderWidth: 1, borderColor: '#E0E0E0',
  },
  pillActive: { backgroundColor: '#1A1A1A', borderColor: '#1A1A1A' },
  pillText: { fontSize: 13, color: '#666', fontWeight: '600' },
  pillTextActive: { color: '#F5C518' },
  searchBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    backgroundColor: '#F5C518', borderRadius: 10, paddingVertical: 12,
  },
  searchBtnText: { fontSize: 15, fontWeight: 'bold', color: '#1A1A1A', marginLeft: 6 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#1A1A1A', paddingHorizontal: 16, marginTop: 20, marginBottom: 12 },
  servicesGrid: {
    flexDirection: 'row', flexWrap: 'wrap',
    paddingHorizontal: 12, marginBottom: 4,
  },
  serviceItem: { width: width / 4, alignItems: 'center', marginBottom: 16 },
  serviceIcon: {
    width: 52, height: 52, borderRadius: 16,
    alignItems: 'center', justifyContent: 'center', marginBottom: 6,
  },
  serviceLabel: { fontSize: 11, color: '#333', fontWeight: '600', textAlign: 'center' },
  trustStrip: {
    flexDirection: 'row', backgroundColor: '#1A1A1A',
    marginHorizontal: 16, borderRadius: 14, padding: 16,
    justifyContent: 'space-around', marginBottom: 4,
  },
  trustItem: { alignItems: 'center' },
  trustValue: { color: '#F5C518', fontSize: 16, fontWeight: 'bold' },
  trustLabel: { color: '#888', fontSize: 10, marginTop: 3, textAlign: 'center' },
  srisailamBanner: {
    marginHorizontal: 16, marginTop: 20, marginBottom: 4,
    borderRadius: 16, overflow: 'hidden', height: 180, elevation: 4,
  },
  srisailamImage: { width: '100%', height: '100%' },
  srisailamOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.55)',
    justifyContent: 'flex-end', padding: 16,
  },
  srisailamTag: { color: '#F5C518', fontSize: 11, fontWeight: 'bold', marginBottom: 4 },
  srisailamTitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  srisailamSub: { color: '#CCC', fontSize: 11, marginTop: 3 },
  srisailamBtn: {
    alignSelf: 'flex-start', backgroundColor: '#F5C518',
    paddingHorizontal: 12, paddingVertical: 5, borderRadius: 20, marginTop: 8,
  },
  srisailamBtnText: { color: '#1A1A1A', fontSize: 12, fontWeight: 'bold' },
  routesHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingRight: 16 },
  seeAll: { color: '#F5C518', fontSize: 13, fontWeight: 'bold' },
  routeCard: {
    width: 150, backgroundColor: '#1A1A1A', borderRadius: 14,
    padding: 14, marginRight: 10, marginBottom: 4,
  },
  routeIconBox: { marginBottom: 8, height: 32, justifyContent: 'center' },
  routeDestination: { color: '#FFF', fontSize: 14, fontWeight: 'bold' },
  routeDistance: { color: '#999', fontSize: 11, marginTop: 3 },
  routeTimeRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  routeTime: { color: '#888', fontSize: 11 },
  routeBookBtn: {
    marginTop: 10, backgroundColor: '#F5C518',
    borderRadius: 20, paddingHorizontal: 10, paddingVertical: 4, alignSelf: 'flex-start',
  },
  routeBookText: { color: '#1A1A1A', fontSize: 11, fontWeight: 'bold' },
  carCard: {
    width: 160, backgroundColor: '#FFF', borderRadius: 14,
    marginRight: 10, overflow: 'hidden', elevation: 3, marginBottom: 4,
  },
  carImageBox: { width: '100%', height: 110 },
  carImage: { width: '100%', height: '100%' },
  carPlaceholder: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  carInfo: { padding: 10 },
  carName: { fontSize: 13, fontWeight: 'bold', color: '#1A1A1A' },
  carCat: { fontSize: 10, color: '#666', marginTop: 2 },
  carBottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 6 },
  carSeater: { fontSize: 10, color: '#888' },
  carRate: { fontSize: 12, fontWeight: 'bold', color: '#22C55E' },
  whySection: {
    backgroundColor: '#FFF', margin: 16, borderRadius: 14,
    padding: 16, elevation: 2, marginTop: 20,
  },
  whyTitle: { fontSize: 17, fontWeight: 'bold', color: '#1A1A1A', marginBottom: 14 },
  whyItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  whyIcon: { margin: 0, marginRight: 10 },
  whyText: { flex: 1, fontSize: 13, color: '#444', lineHeight: 20 },
  fab: {
    position: 'absolute', bottom: 18, right: 16,
    backgroundColor: '#22C55E', borderRadius: 30,
    flexDirection: 'row', alignItems: 'center',
    paddingLeft: 14, paddingRight: 18, paddingVertical: 12,
    elevation: 8, shadowColor: '#22C55E',
    shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.4, shadowRadius: 6,
  },
  fabText: { color: '#FFF', fontWeight: 'bold', fontSize: 14, marginLeft: 4 },
});
