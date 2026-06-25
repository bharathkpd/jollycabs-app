import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, ScrollView, TouchableOpacity, Alert, Modal, ActivityIndicator, Dimensions } from 'react-native';
import { TextInput, Button, Card, Divider, IconButton, RadioButton, Avatar } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';

const { width } = Dimensions.get('window');

export default function FareEstimateScreen({ route, navigation }) {
  const {
    pickup = 'Kukatpally, Hyderabad',
    drop = 'Srisailam, AP',
    tripType = 'Outstation',
    travelDate = '2026-06-25',
    returnDate = null,
    days = 1,
    passengers = 1,
    distance = 250,
    chargeableKm = 250,
    car = { name: 'Swift Dzire', rate: 12, category: 'Sedan' },
    baseFare = 3000,
    driverBata = 400,
  } = route.params || {};

  const [couponCode, setCouponCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [couponApplied, setCouponApplied] = useState(false);
  const [couponError, setCouponError] = useState('');

  const [paymentMethod, setPaymentMethod] = useState('upi'); // upi, card, cash
  const [paymentModalVisible, setPaymentModalVisible] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState('processing'); // processing, success

  const [isGuest, setIsGuest] = useState(false);
  const [authModalVisible, setAuthModalVisible] = useState(false);

  // Toll & State Tax Estimate (Flat ₹350 per day)
  const tollEstimate = days * 350;

  // Calculate Subtotal (Base + Bata + Toll)
  const subtotal = baseFare + driverBata + tollEstimate;

  // GST 5%
  const gst = Math.round(subtotal * 0.05);

  // Final Total
  const [totalPayable, setTotalPayable] = useState(subtotal + gst);

  useEffect(() => {
    // Check if user is guest on mount
    const checkUser = async () => {
      try {
        const userDataStr = await AsyncStorage.getItem('userData');
        if (userDataStr) {
          const parsed = JSON.parse(userDataStr);
          setIsGuest(!!parsed.isGuest);
        }
      } catch (e) {
        console.log(e);
      }
    };
    checkUser();
  }, []);

  // Update total whenever discount changes
  useEffect(() => {
    setTotalPayable(subtotal + gst - discount);
  }, [discount]);

  const handleApplyCoupon = () => {
    if (couponCode.toUpperCase() === 'WELCOMEJC') {
      setDiscount(150);
      setCouponApplied(true);
      setCouponError('');
      Alert.alert('Coupon Applied', '₹150 discount applied successfully!');
    } else {
      setCouponError('Invalid coupon. Try "WELCOMEJC"');
      setDiscount(0);
      setCouponApplied(false);
    }
  };

  const handleRemoveCoupon = () => {
    setDiscount(0);
    setCouponApplied(false);
    setCouponCode('');
    setCouponError('');
  };

  const handleConfirmBooking = () => {
    if (isGuest) {
      // If user is guest, prompt to complete registration / login first
      setAuthModalVisible(true);
    } else {
      // Open Razorpay Simulator Modal
      setPaymentModalVisible(true);
      simulatePayment();
    }
  };

  // Simulate Razorpay Gateway payment flow
  const simulatePayment = () => {
    setPaymentStatus('processing');
    setTimeout(() => {
      setPaymentStatus('success');
      setTimeout(() => {
        saveBookingToStorage();
      }, 1500);
    }, 2000);
  };

  const saveBookingToStorage = async () => {
    try {
      const storedBookings = await AsyncStorage.getItem('bookings_history');
      const bookingsList = storedBookings ? JSON.parse(storedBookings) : [];
      
      const newBooking = {
        id: Math.random().toString(36).substring(7),
        pickup,
        drop,
        tripType,
        date: travelDate,
        returnDate,
        days,
        carName: `${car.name} (${car.category})`,
        fare: `₹${totalPayable.toLocaleString()}`,
        status: 'Confirmed',
        bookingId: `JC-${Math.floor(100000 + Math.random() * 900000)}`,
      };

      bookingsList.push(newBooking);
      await AsyncStorage.setItem('bookings_history', JSON.stringify(bookingsList));
      
      // Close modal and navigate to Bookings tab
      setPaymentModalVisible(false);
      
      Alert.alert(
        'Booking Confirmed!',
        `Your cab booking (${newBooking.bookingId}) is confirmed. Driver details will be sent via SMS shortly.`,
        [
          {
            text: 'Go to Bookings',
            onPress: () => {
              navigation.navigate('Main', { screen: 'My Bookings' });
            },
          },
        ]
      );
    } catch (e) {
      console.log('Error saving booking', e);
      Alert.alert('Booking Error', 'Could not save booking. Please try again.');
    }
  };

  const handleAuthRedirect = () => {
    setAuthModalVisible(false);
    // Redirect to login to register fully
    navigation.reset({
      index: 0,
      routes: [{ name: 'Login' }],
    });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <IconButton icon="arrow-left" size={24} iconColor="#1A1A1A" onPress={() => navigation.goBack()} />
        <Text style={styles.headerTitle}>Fare Breakdown</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* Car Details Summary */}
        <Card style={styles.summaryCard}>
          <Card.Content style={styles.summaryContent}>
            <View style={styles.summaryHeader}>
              <View>
                <Text style={styles.summaryCarName}>{car.name}</Text>
                <Text style={styles.summaryCarCat}>{car.category} • {passengers} Passengers</Text>
              </View>
              <Avatar.Icon size={44} icon="car" style={styles.summaryIcon} color="#1A1A1A" />
            </View>
            <Divider style={styles.divider} />
            <View style={styles.summaryBody}>
              <View style={styles.routeRow}>
                <IconButton icon="map-marker" iconColor="#22C55E" size={18} style={styles.marker} />
                <Text style={styles.routeText} numberOfLines={1}>{pickup}</Text>
              </View>
              <View style={styles.routeRow}>
                <IconButton icon="flag-checkered" iconColor="#EF4444" size={18} style={styles.marker} />
                <Text style={styles.routeText} numberOfLines={1}>{drop}</Text>
              </View>
            </View>
          </Card.Content>
        </Card>

        {/* Detailed Receipt Breakup */}
        <Card style={styles.receiptCard}>
          <Card.Content>
            <Text style={styles.cardTitle}>Detailed Pricing (Est.)</Text>

            {/* Base Fare */}
            <View style={styles.receiptItem}>
              <View>
                <Text style={styles.receiptLabel}>Base Fare</Text>
                <Text style={styles.receiptSub}>₹{car.rate}/km × {chargeableKm} km (chargeable)</Text>
              </View>
              <Text style={styles.receiptValue}>₹{baseFare.toLocaleString()}</Text>
            </View>

            {/* Driver Bata */}
            <View style={styles.receiptItem}>
              <View>
                <Text style={styles.receiptLabel}>Driver Allowance (Bata)</Text>
                <Text style={styles.receiptSub}>₹400/day × {days} days</Text>
              </View>
              <Text style={styles.receiptValue}>₹{driverBata.toLocaleString()}</Text>
            </View>

            {/* Toll & State Tax */}
            <View style={styles.receiptItem}>
              <View>
                <Text style={styles.receiptLabel}>Toll & State Tax (Est.)</Text>
                <Text style={styles.receiptSub}>Estimated flat charge for state crossing/toll</Text>
              </View>
              <Text style={styles.receiptValue}>₹{tollEstimate.toLocaleString()}</Text>
            </View>

            {/* GST */}
            <View style={styles.receiptItem}>
              <View>
                <Text style={styles.receiptLabel}>GST (5%)</Text>
                <Text style={styles.receiptSub}>Standard government tax</Text>
              </View>
              <Text style={styles.receiptValue}>₹{gst.toLocaleString()}</Text>
            </View>

            {/* Discount if coupon applied */}
            {discount > 0 && (
              <View style={[styles.receiptItem, styles.discountItem]}>
                <Text style={styles.discountLabel}>Coupon Discount</Text>
                <Text style={styles.discountValue}>- ₹{discount.toLocaleString()}</Text>
              </View>
            )}

            <Divider style={styles.receiptDivider} />

            {/* Final Total */}
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total Estimated Payable</Text>
              <Text style={styles.totalValue}>₹{totalPayable.toLocaleString()}</Text>
            </View>
          </Card.Content>
        </Card>

        {/* Promo Coupon Section */}
        <Card style={styles.couponCard}>
          <Card.Content>
            <Text style={styles.cardTitle}>Apply Promo Code</Text>
            <View style={styles.couponInputRow}>
              <TextInput
                value={couponCode}
                onChangeText={setCouponCode}
                placeholder="Enter Code (e.g. WELCOMEJC)"
                mode="outlined"
                dense
                style={styles.couponInput}
                outlineColor="#CCCCCC"
                activeOutlineColor="#F5C518"
                disabled={couponApplied}
              />
              <Button
                mode="contained"
                onPress={couponApplied ? handleRemoveCoupon : handleApplyCoupon}
                buttonColor={couponApplied ? '#EF4444' : '#1A1A1A'}
                textColor="#FFFFFF"
                style={styles.couponBtn}
              >
                {couponApplied ? 'Remove' : 'Apply'}
              </Button>
            </View>
            {couponError ? (
              <Text style={styles.couponErrorText}>{couponError}</Text>
            ) : null}
            {couponApplied ? (
              <Text style={styles.couponSuccessText}>WELCOMEJC applied! Saved ₹150.</Text>
            ) : (
              <Text style={styles.couponTipText}>Tip: Use coupon code "WELCOMEJC" for ₹150 off</Text>
            )}
          </Card.Content>
        </Card>

        {/* Payment Methods */}
        <Card style={styles.paymentCard}>
          <Card.Content>
            <Text style={styles.cardTitle}>Select Payment Mode</Text>
            <RadioButton.Group onValueChange={newValue => setPaymentMethod(newValue)} value={paymentMethod}>
              <View style={styles.radioItem}>
                <RadioButton value="upi" color="#F5C518" />
                <IconButton icon="credit-card-outline" size={20} iconColor="#666666" style={styles.radioIcon} />
                <Text style={styles.radioText}>Razorpay UPI (GPay/PhonePe)</Text>
              </View>
              <Divider />
              <View style={styles.radioItem}>
                <RadioButton value="card" color="#F5C518" />
                <IconButton icon="credit-card-chip-outline" size={20} iconColor="#666666" style={styles.radioIcon} />
                <Text style={styles.radioText}>Razorpay Debit/Credit Card</Text>
              </View>
              <Divider />
              <View style={styles.radioItem}>
                <RadioButton value="cash" color="#F5C518" />
                <IconButton icon="cash-multiple" size={20} iconColor="#666666" style={styles.radioIcon} />
                <Text style={styles.radioText}>Pay After Ride (Cash to Driver)</Text>
              </View>
            </RadioButton.Group>
          </Card.Content>
        </Card>

        {/* Confirm Action Button */}
        <Button
          mode="contained"
          onPress={handleConfirmBooking}
          style={styles.confirmBtn}
          labelStyle={styles.confirmBtnLabel}
        >
          Confirm & Pay ₹{totalPayable.toLocaleString()}
        </Button>

      </ScrollView>

      {/* Razorpay Gateway Simulator Modal */}
      <Modal visible={paymentModalVisible} transparent animationType="fade">
        <View style={styles.modalBg}>
          <View style={styles.paymentModalBox}>
            <View style={styles.razorpayHeader}>
              <Text style={styles.razorpayLogo}>razorpay</Text>
              <Text style={styles.razorpayAmount}>₹{totalPayable.toLocaleString()}</Text>
            </View>

            <Divider />

            {paymentStatus === 'processing' ? (
              <View style={styles.paymentModalBody}>
                <ActivityIndicator size="large" color="#3A86FF" />
                <Text style={styles.paymentModalTitle}>Processing Payment...</Text>
                <Text style={styles.paymentModalSub}>Communicating securely with bank gateway.</Text>
              </View>
            ) : (
              <View style={styles.paymentModalBody}>
                <IconButton icon="check-circle" iconColor="#22C55E" size={60} />
                <Text style={styles.paymentModalTitle}>Payment Successful!</Text>
                <Text style={styles.paymentModalSub}>Transaction ID: pay_mock_{Math.random().toString(36).substring(5)}</Text>
              </View>
            )}
          </View>
        </View>
      </Modal>

      {/* Auth Gate Modal for Guests */}
      <Modal visible={authModalVisible} transparent animationType="fade">
        <View style={styles.modalBg}>
          <View style={styles.authModalBox}>
            <IconButton icon="account-key-outline" iconColor="#F5C518" size={50} style={styles.authModalIcon} />
            <Text style={styles.authModalTitle}>Login Required</Text>
            <Text style={styles.authModalSub}>
              You are currently logged in as a Guest. You need to verify your mobile number before booking.
            </Text>
            <View style={styles.authModalButtons}>
              <Button
                mode="outlined"
                onPress={() => setAuthModalVisible(false)}
                style={styles.authModalCancelBtn}
                textColor="#666666"
                borderColor="#CCCCCC"
              >
                Cancel
              </Button>
              <Button
                mode="contained"
                onPress={handleAuthRedirect}
                style={styles.authModalOkBtn}
                buttonColor="#F5C518"
                textColor="#1A1A1A"
              >
                Login/Register
              </Button>
            </View>
          </View>
        </View>
      </Modal>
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
    padding: 16,
    paddingBottom: 40,
  },
  summaryCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginBottom: 16,
    elevation: 2,
  },
  summaryContent: {
    padding: 12,
  },
  summaryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  summaryCarName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  summaryCarCat: {
    fontSize: 12,
    color: '#666666',
    marginTop: 2,
  },
  summaryIcon: {
    backgroundColor: '#F5C518',
    margin: 0,
  },
  divider: {
    marginVertical: 10,
    backgroundColor: '#EEEEEE',
  },
  summaryBody: {
    marginTop: 5,
  },
  routeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 2,
  },
  marker: {
    margin: 0,
    padding: 0,
    width: 24,
    height: 24,
  },
  routeText: {
    fontSize: 13,
    color: '#333333',
    marginLeft: 6,
    flex: 1,
  },
  receiptCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginBottom: 16,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 15,
  },
  receiptItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginVertical: 8,
  },
  receiptLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  receiptSub: {
    fontSize: 11,
    color: '#666666',
    marginTop: 2,
    maxWidth: width * 0.55,
  },
  receiptValue: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  discountItem: {
    marginTop: 10,
    backgroundColor: 'rgba(34, 197, 94, 0.1)',
    padding: 8,
    borderRadius: 6,
  },
  discountLabel: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#22C55E',
  },
  discountValue: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#22C55E',
  },
  receiptDivider: {
    marginVertical: 12,
    backgroundColor: '#CCCCCC',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  totalValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#22C55E',
  },
  couponCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginBottom: 16,
    elevation: 2,
  },
  couponInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  couponInput: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    marginRight: 10,
    height: 40,
  },
  couponBtn: {
    height: 40,
    justifyContent: 'center',
    borderRadius: 6,
  },
  couponErrorText: {
    color: '#EF4444',
    fontSize: 11,
    marginTop: 6,
    fontWeight: '600',
  },
  couponSuccessText: {
    color: '#22C55E',
    fontSize: 12,
    marginTop: 6,
    fontWeight: 'bold',
  },
  couponTipText: {
    color: '#666666',
    fontSize: 11,
    marginTop: 6,
    fontStyle: 'italic',
  },
  paymentCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginBottom: 16,
    elevation: 2,
  },
  radioItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  radioIcon: {
    margin: 0,
    marginLeft: 6,
  },
  radioText: {
    fontSize: 13,
    color: '#333333',
    fontWeight: '500',
    marginLeft: 8,
  },
  confirmBtn: {
    backgroundColor: '#F5C518',
    borderRadius: 8,
    marginVertical: 15,
  },
  confirmBtnLabel: {
    color: '#1A1A1A',
    fontWeight: 'bold',
    fontSize: 16,
    paddingVertical: 4,
  },
  modalBg: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  paymentModalBox: {
    width: width * 0.85,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    elevation: 10,
    overflow: 'hidden',
  },
  razorpayHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#1E293B',
  },
  razorpayLogo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#3A86FF',
    fontStyle: 'italic',
  },
  razorpayAmount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  paymentModalBody: {
    padding: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  paymentModalTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginTop: 15,
  },
  paymentModalSub: {
    fontSize: 12,
    color: '#666666',
    textAlign: 'center',
    marginTop: 6,
  },
  authModalBox: {
    width: width * 0.85,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
  },
  authModalIcon: {
    backgroundColor: '#1A1A1A',
    margin: 0,
    marginBottom: 15,
  },
  authModalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  authModalSub: {
    fontSize: 13,
    color: '#666666',
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 20,
    marginBottom: 20,
  },
  authModalButtons: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
  },
  authModalCancelBtn: {
    flex: 1,
    marginRight: 8,
    borderRadius: 6,
  },
  authModalOkBtn: {
    flex: 1,
    marginLeft: 8,
    borderRadius: 6,
  },
});
