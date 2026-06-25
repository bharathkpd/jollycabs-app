import React from 'react';
import { StyleSheet, View, Text, ScrollView, TouchableOpacity, Dimensions, Image } from 'react-native';
import { Card, Button, Avatar, IconButton } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

const CARS = [
  { id: '1', name: 'Swift Dzire', category: 'Sedan', seater: '4+1', rate: 12, color: '#3A86FF', features: ['AC', 'GPS', 'Music', 'USB'], image: require('../../assets/images/swift_dzire.jpg') },
  { id: '2', name: 'Mahindra XUV300', category: 'Compact SUV', seater: '4+1', rate: 14, color: '#8338EC', features: ['AC', 'GPS', 'Music', 'USB'], image: require('../../assets/images/mahindra_xuv300.jpg') },
  { id: '3', name: 'Maruti Fronx', category: 'Compact SUV', seater: '4+1', rate: 14, color: '#FF006E', features: ['AC', 'GPS', 'Music', 'USB'], image: require('../../assets/images/maruti_fronx.jpg') },
  { id: '4', name: 'Maruti Ertiga', category: 'Family MPV', seater: '6+1', rate: 16, color: '#FFBE0B', features: ['AC', 'GPS', 'Music', 'USB'], image: require('../../assets/images/maruti_ertiga.jpg') },
  { id: '5', name: 'KIA Carens', category: 'Premium MPV', seater: '6+1', rate: 17, color: '#FB5607', features: ['AC', 'GPS', 'Music', 'USB'], image: require('../../assets/images/kia_carens.jpg') },
  { id: '6', name: 'Innova Crysta', category: 'Luxury MPV', seater: '6+1', rate: 20, color: '#06D6A0', features: ['AC', 'GPS', 'Music', 'USB'], image: require('../../assets/images/innova_crysta.jpg') },
  { id: '7', name: 'Tata Safari', category: 'Premium SUV', seater: '5+1', rate: 18, color: '#118AB2', features: ['AC', 'GPS', 'Music', 'USB'], image: require('../../assets/images/tata_safari.jpg') },
];

export default function CarSelectionScreen({ route, navigation }) {
  const {
    pickup = 'Kukatpally, Hyderabad',
    drop = 'Srisailam, AP',
    tripType = 'Outstation',
    travelDate = '2026-06-25',
    returnDate = null,
    days = 1,
    passengers = 1,
  } = route.params || {};

  // Calculate estimated distance
  const getEstimatedDistance = () => {
    if (route.params?.distance) return route.params.distance;
    // Fallback: estimate based on string inputs
    const sum = (pickup.length + drop.length) * 4;
    return sum < 20 ? 25 : sum > 650 ? 580 : sum;
  };

  const distance = getEstimatedDistance();

  // Fare Calculation formula
  // Chargeable KM: max of (days * 250km) and actual distance
  // Base Fare: Chargeable KM * rate
  // Driver Bata: days * 400
  // Total Fare: Base Fare + Driver Bata
  const calculateFare = (rate) => {
    const minKm = days * 250;
    const chargeableKm = Math.max(minKm, distance);
    const baseFare = chargeableKm * rate;
    const driverBata = days * 400;
    return baseFare + driverBata;
  };

  const handleSelectCar = (car) => {
    const minKm = days * 250;
    const chargeableKm = Math.max(minKm, distance);
    const baseFare = chargeableKm * car.rate;
    const driverBata = days * 400;
    const totalEstFare = baseFare + driverBata;

    navigation.navigate('FareEstimate', {
      pickup,
      drop,
      tripType,
      travelDate,
      returnDate,
      days,
      passengers,
      distance,
      chargeableKm,
      car,
      baseFare,
      driverBata,
      totalEstFare,
    });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <IconButton icon="arrow-left" size={24} iconColor="#1A1A1A" onPress={() => navigation.goBack()} />
        <View style={styles.headerTitles}>
          <Text style={styles.headerTitle}>Select Cab</Text>
          <Text style={styles.headerSubtitle} numberOfLines={1}>
            {pickup.split(',')[0]} ➔ {drop.split(',')[0]} ({distance} km)
          </Text>
        </View>
      </View>

      {/* Trip Info Panel */}
      <View style={styles.tripInfoBar}>
        <View style={styles.infoBadge}>
          <Text style={styles.badgeText}>{tripType}</Text>
        </View>
        <View style={styles.infoBadge}>
          <Text style={styles.badgeText}>{days} {days > 1 ? 'Days' : 'Day'}</Text>
        </View>
        <View style={styles.infoBadge}>
          <Text style={styles.badgeText}>{passengers} {passengers > 1 ? 'Pass' : 'Pass'}</Text>
        </View>
        <View style={styles.infoBadge}>
          <Text style={styles.badgeText}>{travelDate}</Text>
        </View>
      </View>

      {/* Available Cars List */}
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.listContent}>
        {CARS.map((car) => {
          const estimatedFare = calculateFare(car.rate);
          const isCapacityOk = passengers <= parseInt(car.seater);

          return (
            <Card key={car.id} style={[styles.carCard, !isCapacityOk && styles.disabledCard]}>
              <Card.Content style={styles.carCardContent}>
                
                {/* Visual Section */}
                <View style={styles.leftCol}>
                  {car.image ? (
                    <View style={styles.carImageBox}>
                      <Image source={car.image} style={styles.carImage} resizeMode="contain" />
                    </View>
                  ) : (
                    <View style={[styles.carPlaceholder, { backgroundColor: car.color }]}>
                      <IconButton icon="car" iconColor="#FFFFFF" size={32} />
                    </View>
                  )}
                  <Text style={styles.seaterInfo}>{car.seater} Seater</Text>
                </View>

                {/* Info Section */}
                <View style={styles.midCol}>
                  <View style={styles.nameRow}>
                    <Text style={styles.carName}>{car.name}</Text>
                    <View style={styles.catBadge}>
                      <Text style={styles.catBadgeText}>{car.category}</Text>
                    </View>
                  </View>

                  {/* Features List */}
                  <View style={styles.featuresRow}>
                    {car.features.map((feat, i) => (
                      <Text key={i} style={styles.featText}>
                        {feat} {i < car.features.length - 1 ? '• ' : ''}
                      </Text>
                    ))}
                  </View>

                  <Text style={styles.rateText}>Rate: ₹{car.rate}/km (Min {days * 250} km)</Text>
                  
                  {/* Detailed pricing sub-label */}
                  <Text style={styles.bataLabel}>Incl. ₹{days * 400} Driver Bata</Text>
                </View>

                {/* Price Section */}
                <View style={styles.rightCol}>
                  <Text style={styles.priceValue}>₹{estimatedFare.toLocaleString()}</Text>
                  <Text style={styles.estLabel}>Est. Fare</Text>
                  
                  {isCapacityOk ? (
                    <Button
                      mode="contained"
                      buttonColor="#F5C518"
                      textColor="#1A1A1A"
                      onPress={() => handleSelectCar(car)}
                      style={styles.selectBtn}
                      labelStyle={styles.selectBtnText}
                    >
                      Select
                    </Button>
                  ) : (
                    <Text style={styles.capacityWarning}>Capacity Exceeded</Text>
                  )}
                </View>

              </Card.Content>
            </Card>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 10,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },
  headerTitles: {
    marginLeft: 10,
    flex: 1,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#666666',
    marginTop: 2,
  },
  tripInfoBar: {
    flexDirection: 'row',
    backgroundColor: '#1A1A1A',
    paddingVertical: 8,
    paddingHorizontal: 16,
    justifyContent: 'space-between',
  },
  infoBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 4,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: 'bold',
  },
  listContent: {
    padding: 16,
    paddingBottom: 40,
  },
  carCard: {
    marginBottom: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    elevation: 2,
  },
  disabledCard: {
    opacity: 0.6,
  },
  carCardContent: {
    flexDirection: 'row',
    padding: 12,
    alignItems: 'center',
  },
  leftCol: {
    alignItems: 'center',
    width: 80,
  },
  carImageBox: {
    width: 75,
    height: 55,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
  },
  carImage: {
    width: '100%',
    height: '100%',
  },
  carPlaceholder: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  seaterInfo: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#666666',
  },
  midCol: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'center',
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  carName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginRight: 6,
  },
  catBadge: {
    backgroundColor: '#F0F0F0',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  catBadgeText: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#666666',
  },
  featuresRow: {
    flexDirection: 'row',
    marginVertical: 4,
  },
  featText: {
    fontSize: 10,
    color: '#999999',
    fontWeight: '500',
  },
  rateText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginTop: 2,
  },
  bataLabel: {
    fontSize: 11,
    color: '#666666',
    marginTop: 1,
  },
  rightCol: {
    alignItems: 'flex-end',
    width: 90,
  },
  priceValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#22C55E',
  },
  estLabel: {
    fontSize: 10,
    color: '#999999',
    marginBottom: 8,
  },
  selectBtn: {
    borderRadius: 6,
    height: 34,
    justifyContent: 'center',
  },
  selectBtnText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginHorizontal: 0,
    marginVertical: 0,
  },
  capacityWarning: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#EF4444',
    textAlign: 'right',
  },
});
