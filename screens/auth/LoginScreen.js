import React, { useState } from 'react';
import { StyleSheet, View, Text, Image, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { TextInput, Button, HelperText } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function LoginScreen({ navigation }) {
  const [mobileNumber, setMobileNumber] = useState('');
  const [error, setError] = useState('');

  const validateMobile = (number) => {
    if (!number) {
      setError('Mobile number is required');
      return false;
    }
    const regex = /^[6-9]\d{9}$/;
    if (!regex.test(number)) {
      setError('Enter a valid 10-digit mobile number starting with 6, 7, 8, or 9');
      return false;
    }
    setError('');
    return true;
  };

  const handleSendOTP = async () => {
    if (validateMobile(mobileNumber)) {
      // Simulate sending OTP
      navigation.navigate('OTP', { mobileNumber });
    }
  };

  const handleGuestLogin = async () => {
    try {
      await AsyncStorage.setItem('userToken', 'guest_token');
      await AsyncStorage.setItem('userData', JSON.stringify({ name: 'Guest Rider', mobile: '', isGuest: true }));
      navigation.reset({
        index: 0,
        routes: [{ name: 'Main' }],
      });
    } catch (e) {
      console.log('Error saving guest session', e);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer} keyboardShouldPersistTaps="handled">
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.innerContainer}>
          
          {/* Small Top Logo */}
          <View style={styles.logoRow}>
            <View style={styles.smallLogoCircle}>
              <Text style={styles.smallLogoText}>JC</Text>
            </View>
            <Text style={styles.logoLabel}>Jolly Cabs</Text>
          </View>

          {/* Heading */}
          <View style={styles.headerSection}>
            <Text style={styles.welcomeText}>Welcome Back</Text>
            <Text style={styles.subtext}>Enter your mobile number to continue</Text>
          </View>

          {/* Mobile Input */}
          <View style={styles.formContainer}>
            <TextInput
              label="Mobile Number"
              value={mobileNumber}
              onChangeText={(text) => {
                const cleaned = text.replace(/[^0-9]/g, '');
                setMobileNumber(cleaned);
                if (error) validateMobile(cleaned);
              }}
              keyboardType="phone-pad"
              maxLength={10}
              mode="outlined"
              outlineColor="#CCCCCC"
              activeOutlineColor="#F5C518"
              style={styles.input}
              placeholder="9876543210"
              left={<TextInput.Affix text="+91 " textStyle={styles.prefix} />}
              error={!!error}
            />
            <HelperText type="error" visible={!!error} style={styles.helper}>
              {error}
            </HelperText>

            {/* Forgot Password / PIN Link */}
            <TouchableOpacity 
              style={styles.forgotContainer} 
              onPress={() => navigation.navigate('ForgotPassword')}
            >
              <Text style={styles.forgotText}>Forgot PIN / Password?</Text>
            </TouchableOpacity>

            {/* Send OTP Button */}
            <Button
              mode="contained"
              onPress={handleSendOTP}
              style={styles.button}
              labelStyle={styles.buttonText}
              contentStyle={styles.buttonContent}
            >
              Send OTP
            </Button>
          </View>

          {/* Navigation Links */}
          <View style={styles.footerSection}>
            <View style={styles.registerRow}>
              <Text style={styles.normalText}>New user? </Text>
              <TouchableOpacity onPress={() => navigation.navigate('Register')}>
                <Text style={styles.linkText}>Register here</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity style={styles.guestButton} onPress={handleGuestLogin}>
              <Text style={styles.guestButtonText}>Continue as Guest</Text>
            </TouchableOpacity>
          </View>

        </KeyboardAvoidingView>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollContainer: {
    flexGrow: 1,
  },
  innerContainer: {
    flex: 1,
    padding: 24,
    justifyContent: 'space-between',
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  smallLogoCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#1A1A1A',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  smallLogoText: {
    color: '#F5C518',
    fontSize: 16,
    fontWeight: 'bold',
  },
  logoLabel: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1A1A1A',
    letterSpacing: 0.5,
  },
  headerSection: {
    marginTop: 40,
    marginBottom: 30,
  },
  welcomeText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  subtext: {
    fontSize: 15,
    color: '#666666',
    marginTop: 8,
  },
  formContainer: {
    flex: 1,
    justifyContent: 'center',
    marginBottom: 40,
  },
  input: {
    backgroundColor: '#FFFFFF',
  },
  prefix: {
    color: '#1A1A1A',
    fontWeight: 'bold',
    fontSize: 16,
  },
  helper: {
    marginBottom: 10,
  },
  forgotContainer: {
    alignSelf: 'flex-end',
    marginBottom: 24,
  },
  forgotText: {
    color: '#666666',
    fontSize: 14,
    fontWeight: '500',
  },
  button: {
    backgroundColor: '#F5C518',
    borderRadius: 8,
  },
  buttonContent: {
    height: 50,
  },
  buttonText: {
    color: '#1A1A1A',
    fontSize: 16,
    fontWeight: 'bold',
  },
  footerSection: {
    alignItems: 'center',
    marginTop: 'auto',
    paddingBottom: 10,
  },
  registerRow: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  normalText: {
    color: '#666666',
    fontSize: 14,
  },
  linkText: {
    color: '#1A1A1A',
    fontSize: 14,
    fontWeight: 'bold',
    textDecorationLine: 'underline',
  },
  guestButton: {
    paddingVertical: 8,
  },
  guestButtonText: {
    color: '#666666',
    fontSize: 14,
    fontWeight: 'bold',
    textDecorationLine: 'underline',
  },
});
