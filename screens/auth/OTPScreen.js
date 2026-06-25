import React, { useState, useEffect, useRef } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { TextInput, Button, HelperText } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function OTPScreen({ route, navigation }) {
  const { mobileNumber = '9876543210', userName = 'Jolly Rider' } = route.params || {};
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(30);
  const [error, setError] = useState('');
  const inputRefs = useRef([]);

  // Mask mobile number: +91 98****3210
  const maskMobileNumber = (num) => {
    if (!num || num.length < 10) return '+91 98****3210';
    return `+91 ${num.slice(0, 2)}****${num.slice(6)}`;
  };

  // Countdown timer for Resend OTP
  useEffect(() => {
    let interval = null;
    if (timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [timer]);

  const handleChangeText = (text, index) => {
    const cleanText = text.replace(/[^0-9]/g, '');
    const newOtp = [...otp];
    newOtp[index] = cleanText;
    setOtp(newOtp);

    // If text entered, auto focus next box
    if (cleanText && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (e, index) => {
    // On backspace, clear current and focus previous
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
      const newOtp = [...otp];
      newOtp[index - 1] = '';
      setOtp(newOtp);
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = async () => {
    const otpString = otp.join('');
    if (otpString.length < 6) {
      setError('Please enter complete 6-digit OTP');
      return;
    }

    // Static OTP validation
    if (otpString === '123456') {
      setError('');
      try {
        await AsyncStorage.setItem('userToken', 'auth_token_active');
        await AsyncStorage.setItem('userData', JSON.stringify({
          name: userName,
          mobile: mobileNumber,
          isGuest: false,
          city: 'Hyderabad',
          email: ''
        }));
        
        // Reset navigation to main screen dashboard
        navigation.reset({
          index: 0,
          routes: [{ name: 'Main' }],
        });
      } catch (e) {
        setError('Failed to complete login. Please try again.');
      }
    } else {
      setError('Invalid OTP. Use "123456" for testing.');
    }
  };

  const handleResend = () => {
    setOtp(['', '', '', '', '', '']);
    setTimer(30);
    setError('');
    inputRefs.current[0]?.focus();
    // Simulate sending OTP again
    console.log('OTP resent successfully');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer} keyboardShouldPersistTaps="handled">
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.innerContainer}>
          
          {/* Header */}
          <View style={styles.headerSection}>
            <Text style={styles.titleText}>OTP Verification</Text>
            <Text style={styles.subtext}>
              We have sent a verification code to{' '}
              <Text style={styles.boldText}>{maskMobileNumber(mobileNumber)}</Text>
            </Text>
          </View>

          {/* OTP inputs container */}
          <View style={styles.otpOuterContainer}>
            <View style={styles.otpRow}>
              {otp.map((digit, index) => (
                <TextInput
                  key={index}
                  ref={(ref) => (inputRefs.current[index] = ref)}
                  value={digit}
                  onChangeText={(text) => handleChangeText(text, index)}
                  onKeyPress={(e) => handleKeyPress(e, index)}
                  keyboardType="number-pad"
                  maxLength={1}
                  mode="outlined"
                  outlineColor="#CCCCCC"
                  activeOutlineColor="#F5C518"
                  style={styles.otpInput}
                  contentStyle={styles.otpInputText}
                  autoFocus={index === 0}
                />
              ))}
            </View>

            {error ? (
              <HelperText type="error" visible={!!error} style={styles.errorText}>
                {error}
              </HelperText>
            ) : null}

            {/* Timer or Resend Link */}
            <View style={styles.timerContainer}>
              {timer > 0 ? (
                <Text style={styles.timerText}>Resend OTP in {timer}s</Text>
              ) : (
                <TouchableOpacity onPress={handleResend}>
                  <Text style={styles.resendText}>Resend OTP</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>

          {/* Action Buttons */}
          <View style={styles.buttonContainer}>
            <Button
              mode="contained"
              onPress={handleVerify}
              style={styles.verifyButton}
              labelStyle={styles.buttonText}
              contentStyle={styles.buttonContent}
            >
              Verify & Proceed
            </Button>
            
            <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
              <Text style={styles.backButtonText}>Change Mobile Number</Text>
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
  headerSection: {
    marginTop: 40,
    marginBottom: 40,
  },
  titleText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  subtext: {
    fontSize: 15,
    color: '#666666',
    marginTop: 10,
    lineHeight: 22,
  },
  boldText: {
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  otpOuterContainer: {
    flex: 1,
    justifyContent: 'center',
    marginBottom: 40,
  },
  otpRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  otpInput: {
    width: 48,
    height: 52,
    backgroundColor: '#FFFFFF',
    textAlign: 'center',
  },
  otpInputText: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  errorText: {
    textAlign: 'center',
    fontSize: 14,
    marginBottom: 10,
  },
  timerContainer: {
    alignItems: 'center',
    marginTop: 20,
  },
  timerText: {
    color: '#666666',
    fontSize: 15,
    fontWeight: '500',
  },
  resendText: {
    color: '#1A1A1A',
    fontSize: 15,
    fontWeight: 'bold',
    textDecorationLine: 'underline',
  },
  buttonContainer: {
    marginTop: 'auto',
    paddingBottom: 10,
  },
  verifyButton: {
    backgroundColor: '#F5C518',
    borderRadius: 8,
    marginBottom: 16,
  },
  buttonContent: {
    height: 50,
  },
  buttonText: {
    color: '#1A1A1A',
    fontSize: 16,
    fontWeight: 'bold',
  },
  backButton: {
    alignItems: 'center',
    paddingVertical: 8,
  },
  backButtonText: {
    color: '#666666',
    fontSize: 14,
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
});
