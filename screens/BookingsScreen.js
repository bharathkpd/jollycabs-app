import React, { useState } from 'react';
import { StyleSheet, View, Text, FlatList, TouchableOpacity, Linking, Alert } from 'react-native';
import { Card, Button, Avatar, IconButton } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function BookingsScreen({ navigation }) {
  const [bookings, setBookings] = useState([]);

  useFocusEffect(
    React.useCallback(() => {
      const fetchBookings = async () => {
        try {
          const stored = await AsyncStorage.getItem('bookings_history');
          let parsed = stored ? JSON.parse(stored) : [];

          // Pre-populate with mock historical bookings if empty
          if (parsed.length === 0) {
            parsed = [
              {
                id: 'mock_1',
                pickup: 'Kukatpally, Hyderabad',
                drop: 'Secunderabad Railway Station, Hyderabad',
                carName: 'Innova Crysta (Luxury MPV)',
                date: '2026-06-20',
                fare: '₹1,250',
                status: 'Completed',
                tripType: 'City Ride',
                bookingId: 'JC-100234',
              },
              {
                id: 'mock_2',
                pickup: 'Hyderabad Airport (RGIA)',
                drop: 'Gachibowli, Hyderabad',
                carName: 'Swift Dzire (Sedan)',
                date: '2026-06-15',
                fare: '₹950',
                status: 'Completed',
                tripType: 'Airport',
                bookingId: 'JC-100192',
              },
            ];
            await AsyncStorage.setItem('bookings_history', JSON.stringify(parsed));
          }

          // Sort bookings: Confirmed/Active first, then Completed/Cancelled, and then by Date descending
          parsed.sort((a, b) => {
            if (a.status === 'Confirmed' && b.status !== 'Confirmed') return -1;
            if (a.status !== 'Confirmed' && b.status === 'Confirmed') return 1;
            return new Date(b.date) - new Date(a.date);
          });

          setBookings(parsed);
        } catch (e) {
          console.log('Error loading bookings', e);
        }
      };
      fetchBookings();
    }, [])
  );

  const handleCancelBooking = (bookingId) => {
    Alert.alert(
      'Cancel Booking',
      'Are you sure you want to cancel this ride booking?',
      [
        { text: 'No', style: 'cancel' },
        {
          text: 'Yes, Cancel',
          style: 'destructive',
          onPress: async () => {
            try {
              const stored = await AsyncStorage.getItem('bookings_history');
              const parsed = stored ? JSON.parse(stored) : [];
              const updated = parsed.map((item) => {
                if (item.id === bookingId) {
                  return { ...item, status: 'Cancelled' };
                }
                return item;
              });
              await AsyncStorage.setItem('bookings_history', JSON.stringify(updated));
              setBookings(updated);
              Alert.alert('Booking Cancelled', 'Your booking has been cancelled successfully.');
            } catch (e) {
              console.log('Error cancelling booking', e);
            }
          },
        },
      ]
    );
  };

  const handleCallSupport = () => {
    Linking.openURL('tel:+917981232371');
  };

  const renderBookingItem = ({ item }) => {
    const isConfirmed = item.status === 'Confirmed';
    const isCompleted = item.status === 'Completed';
    
    let statusColor = '#999999';
    if (isConfirmed) statusColor = '#22C55E';
    if (isCompleted) statusColor = '#3A86FF';
    if (item.status === 'Cancelled') statusColor = '#EF4444';

    return (
      <Card style={styles.card}>
        <Card.Content>
          {/* Header Row */}
          <View style={styles.cardHeader}>
            <View>
              <Text style={styles.bookingId}>ID: {item.bookingId || `JC-${item.id.slice(0, 6)}`}</Text>
              <Text style={styles.tripTypeBadge}>{item.tripType}</Text>
            </View>
            <View style={[styles.statusContainer, { backgroundColor: statusColor + '15' }]}>
              <Text style={[styles.statusText, { color: statusColor }]}>{item.status}</Text>
            </View>
          </View>

          {/* Locations */}
          <View style={styles.locationContainer}>
            <View style={styles.dotLineContainer}>
              <View style={[styles.dot, { backgroundColor: '#22C55E' }]} />
              <View style={styles.line} />
              <View style={[styles.dot, { backgroundColor: '#EF4444' }]} />
            </View>
            <View style={styles.locationTexts}>
              <Text style={styles.locationText} numberOfLines={1}>{item.pickup}</Text>
              <Text style={styles.locationText} numberOfLines={1}>{item.drop}</Text>
            </View>
          </View>

          {/* Car & Price info */}
          <View style={styles.detailsRow}>
            <View style={styles.detailItem}>
              <IconButton icon="car" size={20} iconColor="#666666" style={styles.detailIcon} />
              <Text style={styles.detailValue}>{item.carName.split(' ')[0]}</Text>
            </View>
            <View style={styles.detailItem}>
              <IconButton icon="calendar" size={20} iconColor="#666666" style={styles.detailIcon} />
              <Text style={styles.detailValue}>{item.date}</Text>
            </View>
            <View style={styles.detailItem}>
              <IconButton icon="cash" size={20} iconColor="#666666" style={styles.detailIcon} />
              <Text style={[styles.detailValue, styles.fareText]}>{item.fare}</Text>
            </View>
          </View>

          {/* Action buttons if Active/Confirmed */}
          {isConfirmed && (
            <View style={styles.actionsRow}>
              <Button
                mode="outlined"
                borderColor="#EF4444"
                textColor="#EF4444"
                onPress={() => handleCancelBooking(item.id)}
                style={styles.cancelBtn}
                labelStyle={styles.actionBtnLabel}
              >
                Cancel Ride
              </Button>
              <Button
                mode="contained"
                buttonColor="#F5C518"
                textColor="#1A1A1A"
                onPress={handleCallSupport}
                style={styles.supportBtn}
                labelStyle={styles.actionBtnLabel}
              >
                Call Driver
              </Button>
            </View>
          )}
        </Card.Content>
      </Card>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Bookings</Text>
      </View>

      {bookings.length > 0 ? (
        <FlatList
          data={bookings}
          keyExtractor={(item) => item.id}
          renderItem={renderBookingItem}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <View style={styles.emptyState}>
          <IconButton icon="calendar-remove" size={80} iconColor="#CCCCCC" />
          <Text style={styles.emptyText}>No bookings found</Text>
          <Text style={styles.emptySubtext}>You haven't booked any rides yet.</Text>
          <Button
            mode="contained"
            onPress={() => navigation.navigate('Home')}
            style={styles.bookNowBtn}
            labelStyle={styles.bookNowBtnLabel}
          >
            Book a Cab Now
          </Button>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  listContent: {
    padding: 16,
    paddingBottom: 40,
  },
  card: {
    marginBottom: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  bookingId: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  tripTypeBadge: {
    fontSize: 11,
    color: '#666666',
    backgroundColor: '#F0F0F0',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginTop: 4,
    alignSelf: 'flex-start',
  },
  statusContainer: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  statusText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  locationContainer: {
    flexDirection: 'row',
    marginBottom: 12,
    alignItems: 'center',
  },
  dotLineContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 16,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  line: {
    width: 1,
    height: 18,
    backgroundColor: '#E0E0E0',
    marginVertical: 2,
  },
  locationTexts: {
    flex: 1,
    marginLeft: 10,
    justifyContent: 'space-between',
    height: 38,
  },
  locationText: {
    fontSize: 13,
    color: '#333333',
  },
  detailsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: '#EEEEEE',
    paddingTop: 10,
    marginTop: 5,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailIcon: {
    margin: 0,
    padding: 0,
    width: 24,
    height: 24,
  },
  detailValue: {
    fontSize: 12,
    color: '#666666',
    marginLeft: 4,
  },
  fareText: {
    fontWeight: 'bold',
    color: '#22C55E',
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#EEEEEE',
    paddingTop: 12,
  },
  cancelBtn: {
    flex: 1,
    marginRight: 8,
    borderRadius: 6,
    borderColor: '#EF4444',
  },
  supportBtn: {
    flex: 1,
    marginLeft: 8,
    borderRadius: 6,
  },
  actionBtnLabel: {
    fontSize: 13,
    fontWeight: 'bold',
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginTop: 10,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#666666',
    marginTop: 6,
    marginBottom: 24,
    textAlign: 'center',
  },
  bookNowBtn: {
    backgroundColor: '#F5C518',
    borderRadius: 8,
    paddingHorizontal: 16,
  },
  bookNowBtnLabel: {
    color: '#1A1A1A',
    fontWeight: 'bold',
  },
});
