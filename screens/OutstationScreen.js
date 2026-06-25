import React, { useState } from 'react';
import {
  StyleSheet, View, Text, ScrollView, TouchableOpacity,
  Linking, Dimensions, Alert
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { IconButton, Button, TextInput, HelperText } from 'react-native-paper';

const { width } = Dimensions.get('window');

const ROUTES = [
  { id: '1', to: 'Srisailam', distance: 230, time: '4.5 hrs', highway: 'NH-44', dzire: 3800, ertiga: 5400, innova: 6800, popular: true },
  { id: '2', to: 'Tirupati', distance: 560, time: '8 hrs', highway: 'NH-65', dzire: 7500, ertiga: 10500, innova: 13500, popular: true },
  { id: '3', to: 'Vijayawada', distance: 275, time: '4 hrs', highway: 'NH-65', dzire: 4200, ertiga: 5900, innova: 7500, popular: false },
  { id: '4', to: 'Bangalore', distance: 570, time: '9 hrs', highway: 'NH-44', dzire: 7800, ertiga: 11000, innova: 14000, popular: true },
  { id: '5', to: 'Warangal', distance: 145, time: '2.5 hrs', highway: 'NH-163', dzire: 2800, ertiga: 3800, innova: 4800, popular: false },
  { id: '6', to: 'Nagpur', distance: 500, time: '8 hrs', highway: 'NH-44', dzire: 7000, ertiga: 9800, innova: 12500, popular: false },
  { id: '7', to: 'Mumbai', distance: 710, time: '11 hrs', highway: 'NH-48', dzire: 9800, ertiga: 13800, innova: 17500, popular: false },
  { id: '8', to: 'Goa', distance: 670, time: '10.5 hrs', highway: 'NH-48', dzire: 9200, ertiga: 12900, innova: 16500, popular: false },
  { id: '9', to: 'Mysuru', distance: 750, time: '11 hrs', highway: 'NH-275', dzire: 10200, ertiga: 14400, innova: 18200, popular: false },
  { id: '10', to: 'Chennai', distance: 630, time: '7.5 hrs', highway: 'NH-16', dzire: 8600, ertiga: 12100, innova: 15400, popular: false },
];

const POLICIES = [
  { icon: 'map-marker-distance', title: 'Minimum 250 km/day', desc: 'Outstation trips are billed on a minimum of 250 km per calendar day, whichever is higher.' },
  { icon: 'account-tie', title: 'Driver Allowance (Bata)', desc: '₹400 per day is charged as driver allowance to cover food and accommodation expenses.' },
  { icon: 'highway', title: 'Toll & State Tax', desc: 'All toll charges and inter-state taxes are payable by the passenger as per actuals.' },
  { icon: 'moon-waning-crescent', title: 'Night Charges', desc: 'Trips between 11 PM and 5 AM attract an additional night surcharge of ₹150 per night.' },
  { icon: 'cancel', title: 'Cancellation Policy', desc: 'Free cancellation up to 4 hours before trip. 25% charge for cancellation after that.' },
  { icon: 'clock-check', title: 'Waiting Charges', desc: 'First 30 mins free. After that ₹1.5/min waiting charge applies.' },
];

export default function OutstationScreen({ navigation }) {
  const [activeTab, setActiveTab] = useState('oneway'); // oneway | roundtrip

  const handleBookRoute = (route) => {
    navigation.navigate('TripDetails', {
      from: 'Kukatpally, Hyderabad',
      to: `${route.to}, India`,
      distance: route.distance,
      tripType: activeTab === 'roundtrip' ? 'Round Trip' : 'Outstation',
    });
  };

  const handleCall = () => Linking.openURL('tel:+917981232371');

  const calcFare = (base) => activeTab === 'roundtrip' ? Math.round(base * 1.9) : base;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <IconButton icon="arrow-left" size={24} iconColor="#1A1A1A" onPress={() => navigation.goBack()} />
        <View>
          <Text style={styles.headerTitle}>Outstation Cabs</Text>
          <Text style={styles.headerSub}>Hyderabad to Anywhere</Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Hero Banner */}
        <View style={styles.heroBanner}>
          <View style={styles.heroGradient}>
            <Text style={styles.heroLabel}>🚗 Outstation Cab Service</Text>
            <Text style={styles.heroTitle}>Hyderabad to Anywhere</Text>
            <Text style={styles.heroSub}>One-way & Round Trip · Fixed Fares · AC Cabs · 24/7</Text>
            <View style={styles.trustRow}>
              {['Verified Drivers', 'No Hidden Fees', 'Free Cancellation'].map((t, i) => (
                <View key={i} style={styles.trustBadge}>
                  <IconButton icon="check-circle" iconColor="#22C55E" size={12} style={{ margin: 0 }} />
                  <Text style={styles.trustText}>{t}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>

        {/* Tab Selector */}
        <View style={styles.tabRow}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'oneway' && styles.activeTab]}
            onPress={() => setActiveTab('oneway')}>
            <IconButton icon="arrow-right" size={16} iconColor={activeTab === 'oneway' ? '#1A1A1A' : '#666'} style={{ margin: 0 }} />
            <Text style={[styles.tabText, activeTab === 'oneway' && styles.activeTabText]}>One-Way</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'roundtrip' && styles.activeTab]}
            onPress={() => setActiveTab('roundtrip')}>
            <IconButton icon="refresh" size={16} iconColor={activeTab === 'roundtrip' ? '#1A1A1A' : '#666'} style={{ margin: 0 }} />
            <Text style={[styles.tabText, activeTab === 'roundtrip' && styles.activeTabText]}>Round Trip</Text>
          </TouchableOpacity>
        </View>

        {/* Popular Routes Badge */}
        {ROUTES.some(r => r.popular) && (
          <View style={styles.popularSection}>
            <Text style={styles.sectionTitle}>⭐ Popular Routes</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16 }}>
              {ROUTES.filter(r => r.popular).map(route => (
                <TouchableOpacity key={route.id} style={styles.popularCard} onPress={() => handleBookRoute(route)}>
                  <Text style={styles.popularDest}>Hyd → {route.to}</Text>
                  <Text style={styles.popularDist}>{route.distance} km • {route.time}</Text>
                  <Text style={styles.popularPrice}>from ₹{calcFare(route.dzire).toLocaleString()}</Text>
                  <Text style={styles.popularBook}>Book Now →</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        )}

        {/* All Routes Fare Table */}
        <Text style={styles.sectionTitle}>Fare Chart — All Destinations</Text>
        <View style={styles.fareTable}>
          {/* Table Header */}
          <View style={[styles.tableRow, styles.tableHeader]}>
            <Text style={[styles.tableCell, styles.tableHeaderText, { flex: 2 }]}>Destination</Text>
            <Text style={[styles.tableCell, styles.tableHeaderText]}>Dzire</Text>
            <Text style={[styles.tableCell, styles.tableHeaderText]}>Ertiga</Text>
            <Text style={[styles.tableCell, styles.tableHeaderText]}>Innova</Text>
          </View>
          {ROUTES.map((route, i) => (
            <TouchableOpacity key={route.id} style={[styles.tableRow, i % 2 === 0 && styles.tableRowAlt]}
              onPress={() => handleBookRoute(route)}>
              <View style={{ flex: 2 }}>
                <Text style={styles.routeDestText}>{route.to}</Text>
                <Text style={styles.routeDistText}>{route.distance} km • {route.time}</Text>
              </View>
              <Text style={styles.tableCell}>₹{calcFare(route.dzire).toLocaleString()}</Text>
              <Text style={styles.tableCell}>₹{calcFare(route.ertiga).toLocaleString()}</Text>
              <Text style={styles.tableCell}>₹{calcFare(route.innova).toLocaleString()}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.tableNote}>
          <IconButton icon="information-outline" size={14} iconColor="#666" style={{ margin: 0 }} />
          <Text style={styles.tableNoteText}>
            Fares are estimates. Min 250 km/day billed. Tolls, driver bata & GST extra.
            {activeTab === 'roundtrip' ? ' Round trip fares shown.' : ' One-way fares shown.'}
          </Text>
        </View>

        {/* Policies */}
        <Text style={styles.sectionTitle}>Billing Policies</Text>
        <View style={styles.policyList}>
          {POLICIES.map((p, i) => (
            <View key={i} style={styles.policyCard}>
              <View style={styles.policyIcon}>
                <IconButton icon={p.icon} iconColor="#F5C518" size={20} style={{ margin: 0 }} />
              </View>
              <View style={styles.policyText}>
                <Text style={styles.policyTitle}>{p.title}</Text>
                <Text style={styles.policyDesc}>{p.desc}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* CTA Banner */}
        <View style={styles.ctaBanner}>
          <Text style={styles.ctaTitle}>Need a custom quote?</Text>
          <Text style={styles.ctaSub}>Call us for group bookings, multi-city trips or special packages</Text>
          <View style={styles.ctaButtons}>
            <TouchableOpacity style={styles.ctaCallBtn} onPress={handleCall}>
              <IconButton icon="phone" iconColor="#1A1A1A" size={18} style={{ margin: 0 }} />
              <Text style={styles.ctaCallText}>+91 7981232371</Text>
            </TouchableOpacity>
          </View>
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
  heroBanner: { height: 200 },
  heroGradient: {
    flex: 1, backgroundColor: '#1A1A1A',
    justifyContent: 'flex-end', padding: 20,
  },
  heroLabel: { color: '#F5C518', fontSize: 12, fontWeight: 'bold', marginBottom: 4 },
  heroTitle: { color: '#FFF', fontSize: 22, fontWeight: 'bold' },
  heroSub: { color: '#999', fontSize: 12, marginTop: 4, marginBottom: 12 },
  trustRow: { flexDirection: 'row', flexWrap: 'wrap' },
  trustBadge: { flexDirection: 'row', alignItems: 'center', marginRight: 12, marginBottom: 4 },
  trustText: { color: '#CCC', fontSize: 11 },
  tabRow: {
    flexDirection: 'row', backgroundColor: '#FFF',
    paddingHorizontal: 16, paddingVertical: 10,
    borderBottomWidth: 1, borderBottomColor: '#EEE',
  },
  tab: {
    flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    paddingVertical: 10, borderRadius: 8, marginHorizontal: 4,
    backgroundColor: '#F0F0F0',
  },
  activeTab: { backgroundColor: '#F5C518' },
  tabText: { fontSize: 14, fontWeight: 'bold', color: '#666', marginLeft: 4 },
  activeTabText: { color: '#1A1A1A' },
  popularSection: { marginTop: 16 },
  sectionTitle: { fontSize: 17, fontWeight: 'bold', color: '#1A1A1A', paddingHorizontal: 16, marginTop: 20, marginBottom: 12 },
  popularCard: {
    width: 160, backgroundColor: '#1A1A1A', borderRadius: 12,
    padding: 14, marginRight: 10, marginBottom: 4,
  },
  popularDest: { color: '#F5C518', fontSize: 13, fontWeight: 'bold' },
  popularDist: { color: '#999', fontSize: 11, marginTop: 4 },
  popularPrice: { color: '#22C55E', fontSize: 14, fontWeight: 'bold', marginTop: 8 },
  popularBook: { color: '#FFF', fontSize: 11, marginTop: 6, textDecorationLine: 'underline' },
  fareTable: {
    marginHorizontal: 16, backgroundColor: '#FFF',
    borderRadius: 12, overflow: 'hidden', elevation: 2,
  },
  tableRow: { flexDirection: 'row', alignItems: 'center', padding: 12 },
  tableRowAlt: { backgroundColor: '#FAFAFA' },
  tableHeader: { backgroundColor: '#1A1A1A', paddingVertical: 10 },
  tableHeaderText: { color: '#F5C518', fontWeight: 'bold', fontSize: 11 },
  tableCell: { flex: 1, fontSize: 11, color: '#333', textAlign: 'center', fontWeight: '600' },
  routeDestText: { fontSize: 13, fontWeight: 'bold', color: '#1A1A1A' },
  routeDistText: { fontSize: 10, color: '#888', marginTop: 2 },
  tableNote: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 16, marginTop: 8, marginBottom: 8,
  },
  tableNoteText: { fontSize: 11, color: '#888', flex: 1 },
  policyList: { paddingHorizontal: 16 },
  policyCard: {
    flexDirection: 'row', backgroundColor: '#FFF',
    borderRadius: 12, padding: 14, marginBottom: 10, elevation: 1,
    alignItems: 'flex-start',
  },
  policyIcon: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: '#1A1A1A', alignItems: 'center', justifyContent: 'center', marginRight: 12,
  },
  policyText: { flex: 1 },
  policyTitle: { fontSize: 13, fontWeight: 'bold', color: '#1A1A1A', marginBottom: 3 },
  policyDesc: { fontSize: 12, color: '#666', lineHeight: 18 },
  ctaBanner: {
    backgroundColor: '#1A1A1A', margin: 16, borderRadius: 14, padding: 20,
  },
  ctaTitle: { color: '#F5C518', fontSize: 18, fontWeight: 'bold' },
  ctaSub: { color: '#999', fontSize: 12, marginTop: 4, marginBottom: 16, lineHeight: 18 },
  ctaButtons: {},
  ctaCallBtn: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#F5C518', borderRadius: 10, paddingHorizontal: 16, paddingVertical: 12,
    alignSelf: 'flex-start',
  },
  ctaCallText: { color: '#1A1A1A', fontWeight: 'bold', fontSize: 15, marginLeft: 6 },
});
