import React, { useState } from 'react';
import {
  StyleSheet, View, Text, ScrollView, TouchableOpacity,
  Image, Linking, Dimensions, Modal, Alert
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { IconButton, Button, Card } from 'react-native-paper';

const { width } = Dimensions.get('window');

const FLEET = [
  {
    id: '1',
    name: 'Swift Dzire',
    category: 'Sedan',
    seater: '4+1',
    rate: 12,
    image: require('../assets/images/swift_dzire.jpg'),
    color: '#3A86FF',
    features: ['AC', 'GPS', 'Music', 'USB Charging'],
    idealFor: 'City rides, Airport transfers, Small group outstation',
    luggage: '2 Bags',
    desc: 'Comfortable and fuel-efficient sedan perfect for everyday city travel and short outstation trips.',
  },
  {
    id: '2',
    name: 'Mahindra XUV300',
    category: 'Compact SUV',
    seater: '4+1',
    rate: 14,
    image: require('../assets/images/mahindra_xuv300.jpg'),
    color: '#8338EC',
    features: ['AC', 'GPS', 'Music', 'USB Charging'],
    idealFor: 'Family trips, Srisailam, Hilly terrain routes',
    luggage: '2–3 Bags',
    desc: 'Feature-packed compact SUV with excellent ground clearance, ideal for hilly outstation destinations.',
  },
  {
    id: '3',
    name: 'Maruti Fronx',
    category: 'Compact SUV',
    seater: '4+1',
    rate: 14,
    image: require('../assets/images/maruti_fronx.jpg'),
    color: '#FF006E',
    features: ['AC', 'GPS', 'Music', 'USB Charging'],
    idealFor: 'Couples, Small families, Airport',
    luggage: '2 Bags',
    desc: 'Modern crossover with premium interiors and great mileage for comfortable travel at affordable rates.',
  },
  {
    id: '4',
    name: 'Maruti Ertiga',
    category: 'Family MPV',
    seater: '6+1',
    rate: 16,
    image: require('../assets/images/maruti_ertiga.jpg'),
    color: '#FFBE0B',
    features: ['AC', 'GPS', 'Music', 'USB Charging'],
    idealFor: 'Large families, Group outstation, Pilgrimages',
    luggage: '4 Bags',
    desc: 'India\'s most loved family MPV with 3 rows of seating. Best value for large family travel.',
  },
  {
    id: '5',
    name: 'KIA Carens',
    category: 'Premium MPV',
    seater: '6+1',
    rate: 17,
    image: require('../assets/images/kia_carens.jpg'),
    color: '#FB5607',
    features: ['AC', 'GPS', 'Music', 'USB Charging', 'Ventilated Seats'],
    idealFor: 'Premium outstation, Corporate groups',
    luggage: '4 Bags',
    desc: 'Feature-rich premium MPV with ventilated seats and panoramic sunroof for a truly premium experience.',
  },
  {
    id: '6',
    name: 'Innova Crysta',
    category: 'Luxury MPV',
    seater: '6+1',
    rate: 20,
    image: require('../assets/images/innova_crysta.jpg'),
    color: '#06D6A0',
    features: ['AC', 'GPS', 'Music', 'USB Charging', 'Captain Seats'],
    idealFor: 'Luxury travel, Corporate, Weddings, Long outstation',
    luggage: '5 Bags',
    desc: 'India\'s #1 premium cab. Powerful diesel engine, captain seats, massive legroom — the ultimate road trip vehicle.',
  },
  {
    id: '7',
    name: 'Tata Safari',
    category: 'Premium SUV',
    seater: '5+1',
    rate: 18,
    image: require('../assets/images/tata_safari.jpg'),
    color: '#118AB2',
    features: ['AC', 'GPS', 'Music', 'USB Charging', 'Sunroof'],
    idealFor: 'Adventure trips, Hilly routes, Premium outstation',
    luggage: '4 Bags',
    desc: 'Bold and imposing premium SUV with panoramic sunroof and advanced safety. Perfect for adventurous routes.',
  },
];

export default function FleetScreen({ navigation }) {
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState('All');

  const filters = ['All', 'Sedan', 'Compact SUV', 'Family MPV', 'Premium MPV', 'Luxury MPV', 'Premium SUV'];

  const filtered = filter === 'All' ? FLEET : FLEET.filter(c => c.category === filter);

  const handleBook = (car) => {
    navigation.navigate('TripDetails', {
      from: 'Kukatpally, Hyderabad',
      to: '',
      tripType: 'Outstation',
      preSelectedCar: car,
    });
  };

  const handleCall = () => Linking.openURL('tel:+917981232371');

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <IconButton icon="arrow-left" size={24} iconColor="#1A1A1A" onPress={() => navigation.goBack()} />
        <View>
          <Text style={styles.headerTitle}>Our Premium Fleet</Text>
          <Text style={styles.headerSub}>{FLEET.length} Vehicles Available</Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Filter Pills */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterRow}>
          {filters.map(f => (
            <TouchableOpacity key={f} style={[styles.filterPill, filter === f && styles.activePill]} onPress={() => setFilter(f)}>
              <Text style={[styles.filterText, filter === f && styles.activeText]}>{f}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Fleet Cards */}
        <View style={styles.cardList}>
          {filtered.map((car) => (
            <TouchableOpacity key={car.id} style={styles.carCard} onPress={() => setSelected(car)} activeOpacity={0.9}>
              {/* Car Image */}
              <View style={[styles.imageContainer, { backgroundColor: car.color + '22' }]}>
                {car.image ? (
                  <Image source={car.image} style={styles.carImage} resizeMode="cover" />
                ) : (
                  <View style={[styles.carPlaceholder, { backgroundColor: car.color }]}>
                    <IconButton icon="car" iconColor="#FFFFFF" size={50} />
                  </View>
                )}
                <View style={styles.categoryBadge}>
                  <Text style={styles.categoryBadgeText}>{car.category}</Text>
                </View>
              </View>

              {/* Info */}
              <View style={styles.cardBody}>
                <View style={styles.nameRow}>
                  <Text style={styles.carName}>{car.name}</Text>
                  <Text style={styles.carRate}>₹{car.rate}/km</Text>
                </View>

                <View style={styles.specsRow}>
                  <View style={styles.specItem}>
                    <IconButton icon="account-group" size={14} iconColor="#666" style={styles.specIcon} />
                    <Text style={styles.specText}>{car.seater} Seater</Text>
                  </View>
                  <View style={styles.specItem}>
                    <IconButton icon="bag-suitcase" size={14} iconColor="#666" style={styles.specIcon} />
                    <Text style={styles.specText}>{car.luggage}</Text>
                  </View>
                </View>

                <View style={styles.featureRow}>
                  {car.features.slice(0, 4).map((f, i) => (
                    <View key={i} style={styles.featureChip}>
                      <Text style={styles.featureText}>{f}</Text>
                    </View>
                  ))}
                </View>

                <Text style={styles.idealFor} numberOfLines={1}>
                  ✓ Ideal for: {car.idealFor}
                </Text>

                <View style={styles.actionRow}>
                  <Button mode="contained" onPress={() => handleBook(car)}
                    style={styles.bookBtn} labelStyle={styles.bookBtnLabel}>
                    Book This Car
                  </Button>
                  <TouchableOpacity style={styles.callBtn} onPress={handleCall}>
                    <IconButton icon="phone" size={18} iconColor="#1A1A1A" style={{ margin: 0 }} />
                  </TouchableOpacity>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Info Banner */}
        <View style={styles.infoBanner}>
          <IconButton icon="shield-check" iconColor="#22C55E" size={28} />
          <View style={styles.infoTexts}>
            <Text style={styles.infoTitle}>All vehicles are sanitized & verified</Text>
            <Text style={styles.infoSub}>Professional drivers · 24/7 available · No hidden charges</Text>
          </View>
        </View>
      </ScrollView>

      {/* Detail Modal */}
      {selected && (
        <Modal visible={!!selected} transparent animationType="slide" onRequestClose={() => setSelected(null)}>
          <View style={styles.modalBg}>
            <View style={styles.modalCard}>
              <ScrollView>
                <View style={[styles.modalImageBox, { backgroundColor: selected.color + '22' }]}>
                  {selected.image ? (
                    <Image source={selected.image} style={styles.modalImage} resizeMode="cover" />
                  ) : (
                    <View style={[styles.modalPlaceholder, { backgroundColor: selected.color }]}>
                      <IconButton icon="car" iconColor="#FFF" size={70} />
                    </View>
                  )}
                  <TouchableOpacity style={styles.closeBtn} onPress={() => setSelected(null)}>
                    <IconButton icon="close" size={20} iconColor="#1A1A1A" />
                  </TouchableOpacity>
                </View>

                <View style={styles.modalBody}>
                  <Text style={styles.modalCarName}>{selected.name}</Text>
                  <Text style={styles.modalCategory}>{selected.category} • {selected.seater} Seater</Text>
                  <Text style={styles.modalDesc}>{selected.desc}</Text>

                  <View style={styles.modalSpecsGrid}>
                    <View style={styles.modalSpecItem}>
                      <Text style={styles.modalSpecVal}>₹{selected.rate}</Text>
                      <Text style={styles.modalSpecKey}>Per KM</Text>
                    </View>
                    <View style={styles.modalSpecItem}>
                      <Text style={styles.modalSpecVal}>{selected.seater}</Text>
                      <Text style={styles.modalSpecKey}>Seater</Text>
                    </View>
                    <View style={styles.modalSpecItem}>
                      <Text style={styles.modalSpecVal}>{selected.luggage}</Text>
                      <Text style={styles.modalSpecKey}>Luggage</Text>
                    </View>
                    <View style={styles.modalSpecItem}>
                      <Text style={styles.modalSpecVal}>AC</Text>
                      <Text style={styles.modalSpecKey}>Climate</Text>
                    </View>
                  </View>

                  <Text style={styles.modalFeatTitle}>Features</Text>
                  <View style={styles.modalFeatures}>
                    {selected.features.map((f, i) => (
                      <View key={i} style={styles.modalFeatureItem}>
                        <IconButton icon="check-circle" iconColor="#22C55E" size={16} style={{ margin: 0 }} />
                        <Text style={styles.modalFeatureText}>{f}</Text>
                      </View>
                    ))}
                  </View>

                  <Text style={styles.idealForModal}>✓ {selected.idealFor}</Text>

                  <Button mode="contained" onPress={() => { setSelected(null); handleBook(selected); }}
                    style={styles.modalBookBtn} labelStyle={styles.modalBookBtnLabel}>
                    Book {selected.name} Now
                  </Button>
                </View>
              </ScrollView>
            </View>
          </View>
        </Modal>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  header: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 10, paddingVertical: 10,
    backgroundColor: '#FFFFFF', borderBottomWidth: 1, borderBottomColor: '#EEE',
  },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#1A1A1A', marginLeft: 6 },
  headerSub: { fontSize: 12, color: '#666', marginLeft: 6 },
  filterRow: { paddingHorizontal: 16, paddingVertical: 12 },
  filterPill: {
    paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20,
    backgroundColor: '#FFF', borderWidth: 1, borderColor: '#E0E0E0', marginRight: 8,
  },
  activePill: { backgroundColor: '#F5C518', borderColor: '#F5C518' },
  filterText: { fontSize: 12, color: '#666', fontWeight: '600' },
  activeText: { color: '#1A1A1A', fontWeight: 'bold' },
  cardList: { paddingHorizontal: 16 },
  carCard: {
    backgroundColor: '#FFF', borderRadius: 16, marginBottom: 20,
    elevation: 4, shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1, shadowRadius: 6, overflow: 'hidden',
  },
  imageContainer: { width: '100%', height: 180, position: 'relative' },
  carImage: { width: '100%', height: '100%' },
  carPlaceholder: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  categoryBadge: {
    position: 'absolute', top: 12, right: 12,
    backgroundColor: '#1A1A1A', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12,
  },
  categoryBadgeText: { color: '#F5C518', fontSize: 11, fontWeight: 'bold' },
  cardBody: { padding: 16 },
  nameRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  carName: { fontSize: 17, fontWeight: 'bold', color: '#1A1A1A' },
  carRate: { fontSize: 15, fontWeight: 'bold', color: '#22C55E' },
  specsRow: { flexDirection: 'row', marginBottom: 10 },
  specItem: { flexDirection: 'row', alignItems: 'center', marginRight: 16 },
  specIcon: { margin: 0, width: 20, height: 20 },
  specText: { fontSize: 12, color: '#666', marginLeft: 4 },
  featureRow: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 8 },
  featureChip: {
    backgroundColor: '#F0F8FF', paddingHorizontal: 8, paddingVertical: 3,
    borderRadius: 6, marginRight: 6, marginBottom: 4,
  },
  featureText: { fontSize: 10, color: '#3A86FF', fontWeight: 'bold' },
  idealFor: { fontSize: 11, color: '#666', marginBottom: 12, fontStyle: 'italic' },
  actionRow: { flexDirection: 'row', alignItems: 'center' },
  bookBtn: { flex: 1, backgroundColor: '#F5C518', borderRadius: 8, marginRight: 8 },
  bookBtnLabel: { color: '#1A1A1A', fontWeight: 'bold', fontSize: 13 },
  callBtn: {
    width: 44, height: 44, borderRadius: 22,
    backgroundColor: '#1A1A1A', alignItems: 'center', justifyContent: 'center',
  },
  infoBanner: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#F0FFF4', margin: 16, padding: 14,
    borderRadius: 12, borderLeftWidth: 4, borderLeftColor: '#22C55E',
  },
  infoTexts: { flex: 1 },
  infoTitle: { fontSize: 13, fontWeight: 'bold', color: '#1A1A1A' },
  infoSub: { fontSize: 11, color: '#666', marginTop: 2 },
  modalBg: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'flex-end' },
  modalCard: {
    backgroundColor: '#FFF', borderTopLeftRadius: 24, borderTopRightRadius: 24,
    maxHeight: '90%',
  },
  modalImageBox: { width: '100%', height: 240, position: 'relative' },
  modalImage: { width: '100%', height: '100%' },
  modalPlaceholder: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  closeBtn: {
    position: 'absolute', top: 12, right: 12,
    backgroundColor: '#FFF', borderRadius: 20,
  },
  modalBody: { padding: 20 },
  modalCarName: { fontSize: 22, fontWeight: 'bold', color: '#1A1A1A' },
  modalCategory: { fontSize: 13, color: '#666', marginTop: 2, marginBottom: 10 },
  modalDesc: { fontSize: 13, color: '#444', lineHeight: 20, marginBottom: 16 },
  modalSpecsGrid: { flexDirection: 'row', justifyContent: 'space-around', backgroundColor: '#F8F9FA', borderRadius: 12, padding: 16, marginBottom: 16 },
  modalSpecItem: { alignItems: 'center' },
  modalSpecVal: { fontSize: 16, fontWeight: 'bold', color: '#F5C518' },
  modalSpecKey: { fontSize: 11, color: '#666', marginTop: 2 },
  modalFeatTitle: { fontSize: 14, fontWeight: 'bold', color: '#1A1A1A', marginBottom: 8 },
  modalFeatures: { marginBottom: 12 },
  modalFeatureItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  modalFeatureText: { fontSize: 13, color: '#444' },
  idealForModal: { fontSize: 12, color: '#666', fontStyle: 'italic', marginBottom: 16 },
  modalBookBtn: { backgroundColor: '#F5C518', borderRadius: 10, marginBottom: 10 },
  modalBookBtnLabel: { color: '#1A1A1A', fontWeight: 'bold', fontSize: 15, paddingVertical: 4 },
});
