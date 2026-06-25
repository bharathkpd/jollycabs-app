import React, { useState } from 'react';
import { StyleSheet, View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { TextInput, Button, Avatar, Card, List, Divider } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function ProfileScreen({ navigation }) {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Hyderabad');
  const [isGuest, setIsGuest] = useState(false);

  // Profile Stats
  const [totalRides, setTotalRides] = useState(12);
  const [totalDistance, setTotalDistance] = useState(1450);

  useFocusEffect(
    React.useCallback(() => {
      const loadProfile = async () => {
        try {
          const userData = await AsyncStorage.getItem('userData');
          if (userData) {
            const parsed = JSON.parse(userData);
            setName(parsed.name || '');
            setMobile(parsed.mobile || '');
            setEmail(parsed.email || '');
            setCity(parsed.city || 'Hyderabad');
            setIsGuest(!!parsed.isGuest);
          }

          // Count bookings in history
          const bookingsStr = await AsyncStorage.getItem('bookings_history');
          if (bookingsStr) {
            const bookings = JSON.parse(bookingsStr);
            // Count actual confirmed/completed rides
            const count = bookings.filter(b => b.status !== 'Cancelled').length;
            setTotalRides(count + 10); // add a baseline of 10 historical rides for visual aesthetic
            
            // Generate some random km baseline
            setTotalDistance(count * 75 + 1240);
          }
        } catch (e) {
          console.log('Error loading profile data', e);
        }
      };
      loadProfile();
    }, [])
  );

  const handleSaveProfile = async () => {
    if (!name.trim()) {
      Alert.alert('Validation Error', 'Full Name is required');
      return;
    }

    try {
      const userData = {
        name,
        mobile,
        email,
        city,
        isGuest
      };
      await AsyncStorage.setItem('userData', JSON.stringify(userData));
      setIsEditing(false);
      Alert.alert('Profile Updated', 'Your profile details have been saved successfully.');
    } catch (e) {
      console.log('Error saving profile', e);
      Alert.alert('Error', 'Failed to save changes. Please try again.');
    }
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout from JollyCabs?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            try {
              await AsyncStorage.removeItem('userToken');
              await AsyncStorage.removeItem('userData');
              // We do not clear bookings history so the user can see it again later if they login
              navigation.reset({
                index: 0,
                routes: [{ name: 'Login' }],
              });
            } catch (e) {
              console.log('Logout error', e);
            }
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        
        {/* Profile Card Header */}
        <View style={styles.header}>
          <Avatar.Text 
            size={70} 
            label={name ? name.slice(0, 2).toUpperCase() : 'G'} 
            style={styles.avatar} 
            labelStyle={styles.avatarLabel}
          />
          <Text style={styles.profileName}>{name || 'Guest Rider'}</Text>
          <Text style={styles.profilePhone}>{mobile ? `+91 ${mobile}` : 'Guest Account'}</Text>
        </View>

        {/* Stats Row */}
        <View style={styles.statsContainer}>
          <Card style={styles.statCard}>
            <Card.Content style={styles.statContent}>
              <Text style={styles.statValue}>{totalRides}</Text>
              <Text style={styles.statLabel}>Total Trips</Text>
            </Card.Content>
          </Card>
          <Card style={styles.statCard}>
            <Card.Content style={styles.statContent}>
              <Text style={styles.statValue}>{totalDistance} km</Text>
              <Text style={styles.statLabel}>Est. Distance</Text>
            </Card.Content>
          </Card>
        </View>

        {/* Profile details */}
        <Card style={styles.infoCard}>
          <Card.Content>
            <View style={styles.infoTitleRow}>
              <Text style={styles.cardTitle}>Profile Information</Text>
              {!isGuest && (
                <TouchableOpacity onPress={() => (isEditing ? handleSaveProfile() : setIsEditing(true))}>
                  <Text style={styles.editBtnText}>{isEditing ? 'Save' : 'Edit'}</Text>
                </TouchableOpacity>
              )}
            </View>

            {isEditing ? (
              <View style={styles.form}>
                <TextInput
                  label="Full Name"
                  value={name}
                  onChangeText={setName}
                  mode="outlined"
                  outlineColor="#CCCCCC"
                  activeOutlineColor="#F5C518"
                  style={styles.input}
                />
                
                <TextInput
                  label="Email Address"
                  value={email}
                  onChangeText={setEmail}
                  mode="outlined"
                  outlineColor="#CCCCCC"
                  activeOutlineColor="#F5C518"
                  style={styles.input}
                  keyboardType="email-address"
                />

                <TextInput
                  label="City"
                  value={city}
                  onChangeText={setCity}
                  mode="outlined"
                  outlineColor="#CCCCCC"
                  activeOutlineColor="#F5C518"
                  style={styles.input}
                />
              </View>
            ) : (
              <View style={styles.staticDetails}>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Email</Text>
                  <Text style={styles.detailText}>{email || 'Not specified'}</Text>
                </View>
                <Divider style={styles.divider} />
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>City</Text>
                  <Text style={styles.detailText}>{city}</Text>
                </View>
                <Divider style={styles.divider} />
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Home Base</Text>
                  <Text style={styles.detailText}>Kukatpally, Hyderabad</Text>
                </View>
              </View>
            )}
          </Card.Content>
        </Card>

        {/* Account Options */}
        <Card style={styles.optionsCard}>
          <Card.Content style={styles.optionsContent}>
            <List.Item
              title="Help & FAQ"
              left={props => <List.Icon {...props} icon="help-circle-outline" />}
              right={props => <List.Icon {...props} icon="chevron-right" />}
              onPress={() => navigation.navigate('Support')}
            />
            <Divider />
            <List.Item
              title="Terms of Service"
              left={props => <List.Icon {...props} icon="file-document-outline" />}
              right={props => <List.Icon {...props} icon="chevron-right" />}
              onPress={() => {}}
            />
            <Divider />
            <List.Item
              title="Privacy Policy"
              left={props => <List.Icon {...props} icon="shield-check-outline" />}
              right={props => <List.Icon {...props} icon="chevron-right" />}
              onPress={() => {}}
            />
          </Card.Content>
        </Card>

        {/* Logout Button */}
        <Button
          mode="outlined"
          onPress={handleLogout}
          style={styles.logoutButton}
          textColor="#EF4444"
          borderColor="#EF4444"
          labelStyle={styles.logoutLabel}
        >
          Log Out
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
    alignItems: 'center',
    paddingVertical: 30,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },
  avatar: {
    backgroundColor: '#F5C518',
    marginBottom: 12,
  },
  avatarLabel: {
    color: '#1A1A1A',
    fontWeight: 'bold',
  },
  profileName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  profilePhone: {
    fontSize: 14,
    color: '#666666',
    marginTop: 4,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginTop: 16,
  },
  statCard: {
    flex: 1,
    marginHorizontal: 4,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    elevation: 1,
  },
  statContent: {
    alignItems: 'center',
    padding: 12,
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#F5C518',
  },
  statLabel: {
    fontSize: 12,
    color: '#666666',
    marginTop: 4,
  },
  infoCard: {
    margin: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    elevation: 2,
  },
  infoTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  editBtnText: {
    fontSize: 14,
    color: '#F5C518',
    fontWeight: 'bold',
  },
  form: {
    marginTop: 5,
  },
  input: {
    backgroundColor: '#FFFFFF',
    marginBottom: 12,
  },
  staticDetails: {
    marginTop: 5,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
  },
  detailLabel: {
    fontSize: 14,
    color: '#666666',
  },
  detailText: {
    fontSize: 14,
    color: '#1A1A1A',
    fontWeight: '500',
  },
  divider: {
    backgroundColor: '#EEEEEE',
  },
  optionsCard: {
    marginHorizontal: 16,
    marginBottom: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    elevation: 2,
  },
  optionsContent: {
    padding: 0,
  },
  logoutButton: {
    marginHorizontal: 16,
    marginVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 40,
  },
  logoutLabel: {
    fontWeight: 'bold',
    fontSize: 15,
  },
});
