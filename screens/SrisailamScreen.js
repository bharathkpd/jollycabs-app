import React, { useState } from 'react';
import {
  StyleSheet, View, Text, ScrollView, TouchableOpacity,
  Image, Linking, Dimensions, Alert
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { IconButton, Button, Card } from 'react-native-paper';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

const { width } = Dimensions.get('window');

const PACKAGES = [
  {
    id: '1',
    title: 'Srisailam Day Trip',
    type: 'One Day',
    distance: '230 km one-way',
    departure: '5:00 AM from Hyderabad',
    return: 'Same day by 10:00 PM',
    includes: ['Pickup from your doorstep', 'Drop at Srisailam temple', 'Wait & return included', 'Experienced driver'],
    excludes: ['Temple entry fees', 'Toll charges', 'Driver bata (₹400)'],
    cars: ['Swift Dzire — ₹3,800', 'Maruti Ertiga — ₹5,400', 'Innova Crysta — ₹6,800'],
    color: '#F5C518',
    icon: 'calendar-today',
    popular: false,
  },
  {
    id: '2',
    title: 'Srisailam Overnight Package',
    type: '2 Days / 1 Night',
    distance: '230 km one-way',
    departure: 'Flexible departure',
    return: 'Next day return',
    includes: ['Doorstep pickup & drop', 'Temple darshan round trip', '1 Night wait at Srisailam', 'Experienced driver'],
    excludes: ['Hotel accommodation', 'Meals', 'Temple fees', 'Toll charges'],
    cars: ['Swift Dzire — ₹7,200', 'Maruti Ertiga — ₹9,600', 'Innova Crysta — ₹13,000'],
    color: '#1A1A1A',
    icon: 'moon-waning-crescent',
    popular: true,
  },
  {
    id: '3',
    title: 'Srisailam + Nagarjuna Sagar',
    type: '2 Days / 1 Night',
    distance: '310 km round',
    departure: 'Early morning',
    return: 'Day 2 evening',
    includes: ['Srisailam Mallikarjuna temple', 'Nagarjuna Sagar dam & museum', 'Scenic reservoir route', 'Experienced driver'],
    excludes: ['Entry tickets', 'Hotel stay', 'Driver bata', 'Tolls'],
    cars: ['Maruti Ertiga — ₹11,200', 'KIA Carens — ₹12,000', 'Innova Crysta — ₹15,000'],
    color: '#3A86FF',
    icon: 'map-marker-multiple',
    popular: false,
  },
];

const ATTRACTIONS = [
  { name: 'Mallikarjuna Jyotirlinga', icon: 'temple-hindu', desc: 'One of the 12 sacred Jyotirlingas of Lord Shiva' },
  { name: 'Bhramaramba Devi', icon: 'star-four-points', desc: 'Shakti Peetha — one of the 18 Maha Shakti Peethas' },
  { name: 'Srisailam Dam', icon: 'water', desc: 'Massive dam on Krishna river — stunning scenic views' },
  { name: 'Patalaganga', icon: 'waves', desc: 'Sacred river steps — take a holy dip at the ghats' },
  { name: 'Akkamahadevi Caves', icon: 'image-filter-hdr', desc: 'Ancient caves with spiritual significance in the forest' },
  { name: 'Chenchu Lakshmi Tribal Museum', icon: 'bank', desc: 'Learn about the indigenous Chenchu tribe culture' },
];

export default function SrisailamScreen({ navigation }) {
  const [selectedPkg, setSelectedPkg] = useState(null);

  const handleBook = (pkg) => {
    navigation.navigate('TripDetails', {
      from: 'Kukatpally, Hyderabad',
      to: 'Srisailam Temple, Nandyal District',
      distance: 230,
      tripType: pkg.type.includes('2 Days') ? 'Round Trip' : 'Outstation',
    });
  };

  const handleCall = () => Linking.openURL('tel:+917981232371');

  const handleWhatsApp = () => {
    const msg = 'Hi JollyCabs! I want to book a cab to Srisailam. Please share package details.';
    Linking.openURL(`https://wa.me/917981232371?text=${encodeURIComponent(msg)}`);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <IconButton icon="arrow-left" size={24} iconColor="#1A1A1A" onPress={() => navigation.goBack()} />
        <View>
          <Text style={styles.headerTitle}>Srisailam Package</Text>
          <Text style={styles.headerSub}>Hyd → Srisailam • 230 km</Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Hero Banner */}
        <View style={styles.heroBanner}>
          <Image
            source={require('../assets/images/srisailam_temple.jpg')}
            style={styles.heroImage}
            resizeMode="cover"
          />
          <View style={styles.heroOverlay}>
            <View style={styles.heroContent}>
              <Text style={styles.heroLabel}>Sacred Jyotirlinga Pilgrimage</Text>
              <Text style={styles.heroTitle}>Sri Mallikarjuna Jyotirlinga</Text>
              <Text style={styles.heroSub}>Srisailam, Andhra Pradesh</Text>
              <View style={styles.heroBadges}>
                <View style={styles.heroBadge}><Text style={styles.heroBadgeText}>230 km from Hyd</Text></View>
                <View style={styles.heroBadge}><Text style={styles.heroBadgeText}>4.5 hrs drive</Text></View>
                <View style={styles.heroBadge}><Text style={styles.heroBadgeText}>Open 24/7</Text></View>
              </View>
            </View>
          </View>
        </View>

        {/* Quick Book Strip */}
        <View style={styles.quickBookStrip}>
          <TouchableOpacity style={styles.qbBtn} onPress={handleCall}>
            <IconButton icon="phone" iconColor="#FFF" size={18} style={{ margin: 0 }} />
            <Text style={styles.qbText}>Call to Book</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.qbBtn, styles.qbWhatsApp]} onPress={handleWhatsApp}>
            <IconButton icon="whatsapp" iconColor="#FFF" size={18} style={{ margin: 0 }} />
            <Text style={styles.qbText}>WhatsApp</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.qbBtn, styles.qbOnline]} onPress={() => handleBook(PACKAGES[0])}>
            <IconButton icon="calendar-check" iconColor="#1A1A1A" size={18} style={{ margin: 0 }} />
            <Text style={[styles.qbText, { color: '#1A1A1A' }]}>Book Online</Text>
          </TouchableOpacity>
        </View>

        {/* Info Cards */}
        <View style={styles.infoGrid}>
          {[
            { icon: 'clock-outline', label: 'Drive Time', value: '4.5 – 5 hrs' },
            { icon: 'map-marker-distance', label: 'Distance', value: '230 km' },
            { icon: 'road', label: 'Route', value: 'NH-44 via Kurnool' },
            { icon: 'star', label: 'Rating', value: '4.9 ★ (1200+)' },
          ].map((item, i) => (
            <View key={i} style={styles.infoCard}>
              <IconButton icon={item.icon} iconColor="#F5C518" size={22} style={{ margin: 0 }} />
              <Text style={styles.infoVal}>{item.value}</Text>
              <Text style={styles.infoLabel}>{item.label}</Text>
            </View>
          ))}
        </View>

        {/* Packages */}
        <Text style={styles.sectionTitle}>Tour Packages</Text>
        {PACKAGES.map((pkg) => (
          <TouchableOpacity
            key={pkg.id}
            style={[styles.pkgCard, selectedPkg === pkg.id && styles.pkgCardSelected]}
            onPress={() => setSelectedPkg(selectedPkg === pkg.id ? null : pkg.id)}
            activeOpacity={0.9}
          >
            {pkg.popular && (
              <View style={styles.popularBadge}><Text style={styles.popularText}>⭐ Most Popular</Text></View>
            )}
            <View style={styles.pkgHeader}>
              <View style={[styles.pkgIconBox, { backgroundColor: pkg.color }]}>
                <IconButton icon={pkg.icon} iconColor="#FFF" size={24} style={{ margin: 0 }} />
              </View>
              <View style={styles.pkgTitleCol}>
                <Text style={styles.pkgTitle}>{pkg.title}</Text>
                <Text style={styles.pkgType}>{pkg.type} • {pkg.distance}</Text>
                <Text style={styles.pkgDep}>🕐 {pkg.departure}</Text>
              </View>
              <IconButton icon={selectedPkg === pkg.id ? 'chevron-up' : 'chevron-down'} size={20} iconColor="#666" />
            </View>

            {selectedPkg === pkg.id && (
              <View style={styles.pkgBody}>
                <View style={styles.pkgSection}>
                  <View style={styles.pkgSectionTitleRow}>
                    <MaterialCommunityIcons name="check-circle" size={15} color="#22C55E" style={{ marginRight: 6 }} />
                    <Text style={styles.pkgSectionTitle}>Included</Text>
                  </View>
                  {pkg.includes.map((item, i) => (
                    <Text key={i} style={styles.pkgItem}>• {item}</Text>
                  ))}
                </View>
                <View style={styles.pkgSection}>
                  <View style={styles.pkgSectionTitleRow}>
                    <MaterialCommunityIcons name="close-circle" size={15} color="#EF4444" style={{ marginRight: 6 }} />
                    <Text style={[styles.pkgSectionTitle, { color: '#EF4444' }]}>Excluded</Text>
                  </View>
                  {pkg.excludes.map((item, i) => (
                    <Text key={i} style={[styles.pkgItem, { color: '#888' }]}>• {item}</Text>
                  ))}
                </View>
                <View style={styles.pkgSection}>
                  <View style={styles.pkgSectionTitleRow}>
                    <MaterialCommunityIcons name="car" size={15} color="#F5C518" style={{ marginRight: 6 }} />
                    <Text style={styles.pkgSectionTitle}>Cab Options & Fare</Text>
                  </View>
                  {pkg.cars.map((item, i) => (
                    <Text key={i} style={[styles.pkgItem, { color: '#22C55E', fontWeight: 'bold' }]}>• {item}</Text>
                  ))}
                </View>
                <Button mode="contained" onPress={() => handleBook(pkg)}
                  style={styles.pkgBookBtn} labelStyle={styles.pkgBookBtnLabel}>
                  Book This Package
                </Button>
              </View>
            )}
          </TouchableOpacity>
        ))}

        {/* Attractions */}
        <Text style={styles.sectionTitle}>Places to Visit</Text>
        <View style={styles.attractionGrid}>
          {ATTRACTIONS.map((a, i) => (
            <View key={i} style={styles.attractionCard}>
              <View style={styles.attractionIcon}>
                <IconButton icon={a.icon || 'map-marker'} iconColor="#F5C518" size={22} style={{ margin: 0 }} />
              </View>
              <Text style={styles.attractionName}>{a.name}</Text>
              <Text style={styles.attractionDesc}>{a.desc}</Text>
            </View>
          ))}
        </View>

        {/* Tips */}
        <View style={styles.tipsCard}>
          <View style={styles.tipsTitleRow}>
            <MaterialCommunityIcons name="lightbulb-on" size={16} color="#F5C518" style={{ marginRight: 6 }} />
            <Text style={styles.tipTitle}>Travel Tips</Text>
          </View>
          {[
            'Start by 5 AM to avoid peak traffic on NH-44',
            'Carry Aadhaar for VIP darshan pass',
            'Temple opens at 5:30 AM for Suprabhatam',
            'Best months: Oct – March (avoid monsoon season)',
            'Mobile network is weak inside the forest area',
          ].map((tip, i) => (
            <Text key={i} style={styles.tipItem}>→ {tip}</Text>
          ))}
        </View>

        <View style={{ height: 30 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  header: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 10, paddingVertical: 10,
    backgroundColor: '#FFF', borderBottomWidth: 1, borderBottomColor: '#EEE',
  },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#1A1A1A', marginLeft: 6 },
  headerSub: { fontSize: 12, color: '#666', marginLeft: 6 },
  heroBanner: { height: 240, position: 'relative' },
  heroImage: { width: '100%', height: '100%' },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.55)',
    justifyContent: 'flex-end', padding: 20,
  },
  heroContent: {},
  heroLabel: { color: '#F5C518', fontSize: 12, fontWeight: 'bold', marginBottom: 4 },
  heroTitle: { color: '#FFF', fontSize: 22, fontWeight: 'bold', lineHeight: 28 },
  heroSub: { color: '#CCC', fontSize: 13, marginTop: 2, marginBottom: 10 },
  heroBadges: { flexDirection: 'row', flexWrap: 'wrap' },
  heroBadge: {
    backgroundColor: 'rgba(245,197,24,0.2)', borderWidth: 1, borderColor: '#F5C518',
    paddingHorizontal: 8, paddingVertical: 3, borderRadius: 12, marginRight: 6, marginBottom: 4,
  },
  heroBadgeText: { color: '#F5C518', fontSize: 10, fontWeight: 'bold' },
  quickBookStrip: {
    flexDirection: 'row', backgroundColor: '#1A1A1A',
    paddingVertical: 10, paddingHorizontal: 16, justifyContent: 'space-between',
  },
  qbBtn: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#333', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 20,
  },
  qbWhatsApp: { backgroundColor: '#22C55E' },
  qbOnline: { backgroundColor: '#F5C518' },
  qbText: { color: '#FFF', fontSize: 12, fontWeight: 'bold', marginLeft: 4 },
  infoGrid: { flexDirection: 'row', padding: 12, justifyContent: 'space-between' },
  infoCard: {
    flex: 1, backgroundColor: '#FFF', borderRadius: 10, marginHorizontal: 4,
    padding: 10, alignItems: 'center', elevation: 2,
  },
  infoVal: { fontSize: 12, fontWeight: 'bold', color: '#1A1A1A', textAlign: 'center' },
  infoLabel: { fontSize: 10, color: '#666', marginTop: 2, textAlign: 'center' },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#1A1A1A', paddingHorizontal: 16, marginTop: 10, marginBottom: 12 },
  pkgCard: {
    backgroundColor: '#FFF', marginHorizontal: 16, marginBottom: 12,
    borderRadius: 14, elevation: 3, overflow: 'hidden',
    borderWidth: 1, borderColor: '#EEE',
  },
  pkgCardSelected: { borderColor: '#F5C518', borderWidth: 2 },
  popularBadge: {
    backgroundColor: '#F5C518', paddingHorizontal: 12, paddingVertical: 5,
    alignItems: 'center',
  },
  popularText: { fontSize: 12, fontWeight: 'bold', color: '#1A1A1A' },
  pkgHeader: { flexDirection: 'row', alignItems: 'center', padding: 14 },
  pkgIconBox: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  pkgTitleCol: { flex: 1 },
  pkgTitle: { fontSize: 15, fontWeight: 'bold', color: '#1A1A1A' },
  pkgType: { fontSize: 12, color: '#666', marginTop: 1 },
  pkgDep: { fontSize: 11, color: '#888', marginTop: 1 },
  pkgBody: { paddingHorizontal: 16, paddingBottom: 16, borderTopWidth: 1, borderTopColor: '#EEE' },
  pkgSection: { marginTop: 12 },
  pkgSectionTitleRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  pkgSectionTitle: { fontSize: 13, fontWeight: 'bold', color: '#1A1A1A' },
  pkgItem: { fontSize: 12, color: '#444', marginBottom: 3, lineHeight: 18 },
  pkgBookBtn: { backgroundColor: '#F5C518', borderRadius: 8, marginTop: 14 },
  pkgBookBtnLabel: { color: '#1A1A1A', fontWeight: 'bold', fontSize: 14, paddingVertical: 3 },
  attractionGrid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 12, marginBottom: 8 },
  attractionCard: {
    width: (width - 48) / 2, backgroundColor: '#FFF', borderRadius: 12,
    margin: 6, padding: 14, elevation: 2,
  },
  attractionIcon: {
    width: 44, height: 44, borderRadius: 22,
    backgroundColor: '#1A1A1A', alignItems: 'center', justifyContent: 'center', marginBottom: 8,
  },
  attractionName: { fontSize: 12, fontWeight: 'bold', color: '#1A1A1A', marginBottom: 4 },
  attractionDesc: { fontSize: 10, color: '#666', lineHeight: 15 },
  tipsCard: {
    backgroundColor: '#FFFBEB', marginHorizontal: 16, marginBottom: 10,
    borderRadius: 12, padding: 16, borderLeftWidth: 4, borderLeftColor: '#F5C518',
  },
  tipsTitleRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  tipTitle: { fontSize: 14, fontWeight: 'bold', color: '#1A1A1A' },
  tipItem: { fontSize: 12, color: '#555', marginBottom: 6, lineHeight: 18 },
});
