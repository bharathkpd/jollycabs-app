import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, ScrollView, TouchableOpacity, Dimensions, Alert } from 'react-native';
import { TextInput, Button, Card, IconButton, HelperText } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import TripMap from './TripMap';

const { width } = Dimensions.get('window');

// Generate next 14 days for selection
const generateDates = (startDate = new Date()) => {
  const dates = [];
  for (let i = 0; i < 14; i++) {
    const temp = new Date(startDate);
    temp.setDate(startDate.getDate() + i);
    dates.push(temp);
  }
  return dates;
};

// Format Date helper
const formatDateString = (date) => {
  return date.toISOString().split('T')[0];
};

const formatDateLabel = (date) => {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${days[date.getDay()]}, ${date.getDate()} ${months[date.getMonth()]}`;
};

export default function TripDetailsScreen({ route, navigation }) {
  const { from = 'Kukatpally, Hyderabad', to = 'Secunderabad Station, Hyderabad', tripType = 'Outstation' } = route.params || {};

  const [pickup, setPickup] = useState(from);
  const [drop, setDrop] = useState(to);
  const [isRoundTrip, setIsRoundTrip] = useState(tripType === 'Round Trip');
  
  const [travelDates, setTravelDates] = useState(generateDates());
  const [selectedTravelDate, setSelectedTravelDate] = useState(new Date());
  
  // Return Dates must start after or on selected travel date
  const [returnDates, setReturnDates] = useState(generateDates(new Date()));
  const [selectedReturnDate, setSelectedReturnDate] = useState(new Date());

  const [passengers, setPassengers] = useState(1);
  const [numDays, setNumDays] = useState(1);

  // Map coordinates (Hyderabad center: 17.3850, 78.4867)
  const [pickupCoords, setPickupCoords] = useState({ latitude: 17.4834, longitude: 78.3871 }); // Kukatpally
  const [dropCoords, setDropCoords] = useState({ latitude: 17.4325, longitude: 78.5007 }); // Secunderabad

  useEffect(() => {
    // Generate return dates whenever travel date changes
    const newReturnDates = generateDates(selectedTravelDate);
    setReturnDates(newReturnDates);
    
    // Ensure return date is not before travel date
    if (selectedReturnDate < selectedTravelDate) {
      setSelectedReturnDate(selectedTravelDate);
    }
  }, [selectedTravelDate]);

  useEffect(() => {
    if (isRoundTrip) {
      const timeDiff = selectedReturnDate.getTime() - selectedTravelDate.getTime();
      const dayDiff = Math.ceil(timeDiff / (1000 * 3600 * 24)) + 1;
      setNumDays(dayDiff || 1);
    } else {
      setNumDays(1);
    }
  }, [selectedTravelDate, selectedReturnDate, isRoundTrip]);

  const handleSearchCabs = () => {
    if (!pickup.trim()) {
      Alert.alert('Validation Error', 'Pickup location cannot be empty.');
      return;
    }
    if (!drop.trim()) {
      Alert.alert('Validation Error', 'Drop location cannot be empty.');
      return;
    }

    navigation.navigate('CarSelection', {
      pickup,
      drop,
      tripType: isRoundTrip ? 'Round Trip' : 'Outstation',
      travelDate: formatDateString(selectedTravelDate),
      returnDate: isRoundTrip ? formatDateString(selectedReturnDate) : null,
      days: numDays,
      passengers,
    });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Top Header */}
      <View style={styles.header}>
        <IconButton icon="arrow-left" size={24} iconColor="#1A1A1A" onPress={() => navigation.goBack()} />
        <Text style={styles.headerTitle}>Configure Trip</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* Map View */}
        <View style={styles.mapContainer}>
          <TripMap pickupCoords={pickupCoords} dropCoords={dropCoords} />
        </View>

        {/* Locations inputs */}
        <Card style={styles.card}>
          <Card.Content>
            <TextInput
              label="Pickup Location"
              value={pickup}
              onChangeText={setPickup}
              mode="outlined"
              outlineColor="#CCCCCC"
              activeOutlineColor="#F5C518"
              style={styles.input}
              left={<TextInput.Icon icon="map-marker" iconColor="#22C55E" />}
            />

            <TextInput
              label="Drop Location"
              value={drop}
              onChangeText={setDrop}
              mode="outlined"
              outlineColor="#CCCCCC"
              activeOutlineColor="#F5C518"
              style={styles.input}
              left={<TextInput.Icon icon="flag-checkered" iconColor="#EF4444" />}
            />
          </Card.Content>
        </Card>

        {/* Trip Type Toggle */}
        <View style={styles.toggleRow}>
          <Text style={styles.label}>Trip Type</Text>
          <View style={styles.toggleButtons}>
            <TouchableOpacity
              style={[styles.toggleBtn, !isRoundTrip && styles.activeToggleBtn]}
              onPress={() => setIsRoundTrip(false)}
            >
              <Text style={[styles.toggleText, !isRoundTrip && styles.activeToggleText]}>One Way</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.toggleBtn, isRoundTrip && styles.activeToggleBtn]}
              onPress={() => setIsRoundTrip(true)}
            >
              <Text style={[styles.toggleText, isRoundTrip && styles.activeToggleText]}>Round Trip</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Travel Date Selector */}
        <Text style={styles.sectionTitle}>Select Travel Date</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.dateSelector}>
          {travelDates.map((date, idx) => {
            const isSelected = formatDateString(selectedTravelDate) === formatDateString(date);
            return (
              <TouchableOpacity
                key={idx}
                style={[styles.datePill, isSelected && styles.selectedDatePill]}
                onPress={() => setSelectedTravelDate(date)}
              >
                <Text style={[styles.dateMonth, isSelected && styles.selectedDateText]}>
                  {date.toLocaleString('default', { month: 'short' })}
                </Text>
                <Text style={[styles.dateDay, isSelected && styles.selectedDateText]}>
                  {date.getDate()}
                </Text>
                <Text style={[styles.dateWeekDay, isSelected && styles.selectedDateText]}>
                  {date.toLocaleString('default', { weekday: 'short' })}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Return Date Selector (Visible only for Round Trip) */}
        {isRoundTrip && (
          <View>
            <Text style={styles.sectionTitle}>Select Return Date</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.dateSelector}>
              {returnDates.map((date, idx) => {
                const isSelected = formatDateString(selectedReturnDate) === formatDateString(date);
                return (
                  <TouchableOpacity
                    key={idx}
                    style={[styles.datePill, isSelected && styles.selectedDatePill]}
                    onPress={() => setSelectedReturnDate(date)}
                  >
                    <Text style={[styles.dateMonth, isSelected && styles.selectedDateText]}>
                      {date.toLocaleString('default', { month: 'short' })}
                    </Text>
                    <Text style={[styles.dateDay, isSelected && styles.selectedDateText]}>
                      {date.getDate()}
                    </Text>
                    <Text style={[styles.dateWeekDay, isSelected && styles.selectedDateText]}>
                      {date.toLocaleString('default', { weekday: 'short' })}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>
        )}

        {/* Days & Passenger Info */}
        <Card style={[styles.card, styles.stepperCard]}>
          <Card.Content style={styles.stepperContent}>
            <View style={styles.infoCol}>
              <Text style={styles.infoLabel}>Total Duration</Text>
              <Text style={styles.infoVal}>{numDays} {numDays > 1 ? 'Days' : 'Day'}</Text>
            </View>
            
            <View style={styles.verticalDivider} />

            <View style={styles.stepperCol}>
              <Text style={styles.infoLabel}>Passengers</Text>
              <View style={styles.stepper}>
                <TouchableOpacity
                  style={styles.stepBtn}
                  disabled={passengers <= 1}
                  onPress={() => setPassengers(passengers - 1)}
                >
                  <Text style={styles.stepBtnText}>-</Text>
                </TouchableOpacity>
                <Text style={styles.stepValue}>{passengers}</Text>
                <TouchableOpacity
                  style={styles.stepBtn}
                  disabled={passengers >= 6}
                  onPress={() => setPassengers(passengers + 1)}
                >
                  <Text style={styles.stepBtnText}>+</Text>
                </TouchableOpacity>
              </View>
            </View>
          </Card.Content>
        </Card>

        {/* Search button */}
        <Button
          mode="contained"
          onPress={handleSearchCabs}
          style={styles.searchBtn}
          labelStyle={styles.searchBtnText}
        >
          Search Cabs
        </Button>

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
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginLeft: 10,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  mapContainer: {
    height: 180,
    width: '100%',
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
  card: {
    margin: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    elevation: 3,
  },
  input: {
    backgroundColor: '#FFFFFF',
    marginBottom: 12,
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginVertical: 10,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  toggleButtons: {
    flexDirection: 'row',
    backgroundColor: '#E0E0E0',
    borderRadius: 20,
    padding: 3,
  },
  toggleBtn: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 18,
  },
  activeToggleBtn: {
    backgroundColor: '#F5C518',
  },
  toggleText: {
    color: '#666666',
    fontWeight: 'bold',
    fontSize: 13,
  },
  activeToggleText: {
    color: '#1A1A1A',
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1A1A1A',
    paddingHorizontal: 20,
    marginTop: 15,
    marginBottom: 10,
  },
  dateSelector: {
    paddingHorizontal: 15,
    marginBottom: 15,
  },
  datePill: {
    width: 60,
    height: 75,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 5,
  },
  selectedDatePill: {
    backgroundColor: '#1A1A1A',
    borderColor: '#1A1A1A',
  },
  dateMonth: {
    fontSize: 10,
    color: '#666666',
    fontWeight: '600',
  },
  dateDay: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginVertical: 2,
  },
  dateWeekDay: {
    fontSize: 10,
    color: '#666666',
    fontWeight: '500',
  },
  selectedDateText: {
    color: '#F5C518',
  },
  stepperCard: {
    marginTop: 5,
  },
  stepperContent: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  infoCol: {
    alignItems: 'center',
    flex: 1,
  },
  infoLabel: {
    fontSize: 12,
    color: '#666666',
    marginBottom: 6,
  },
  infoVal: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  verticalDivider: {
    width: 1,
    height: 40,
    backgroundColor: '#EEEEEE',
  },
  stepperCol: {
    alignItems: 'center',
    flex: 1,
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F0F0',
    borderRadius: 15,
    padding: 3,
  },
  stepBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 1,
  },
  stepBtnText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  stepValue: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginHorizontal: 16,
  },
  searchBtn: {
    backgroundColor: '#F5C518',
    marginHorizontal: 16,
    marginVertical: 20,
    borderRadius: 8,
  },
  searchBtnText: {
    color: '#1A1A1A',
    fontWeight: 'bold',
    fontSize: 16,
    paddingVertical: 4,
  },
});
