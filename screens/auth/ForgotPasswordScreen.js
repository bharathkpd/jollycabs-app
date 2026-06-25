import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { TextInput, Button, HelperText } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ForgotPasswordScreen({ navigation }) {
  const [step, setStep] = useState(1); // 1: Send OTP, 2: Reset PIN
  const [mobileNumber, setMobileNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [newPin, setNewPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');

  const [errors, setErrors] = useState({});

  const validateStep1 = () => {
    let tempErrors = {};
    if (!mobileNumber) {
      tempErrors.mobileNumber = 'Mobile number is required';
    } else {
      const regex = /^[6-9]\d{9}$/;
      if (!regex.test(mobileNumber)) {
        tempErrors.mobileNumber = 'Enter a valid 10-digit mobile number';
      }
    }
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const validateStep2 = () => {
    let tempErrors = {};
    if (!otp || otp.length < 6) {
      tempErrors.otp = 'Enter 6-digit verification code';
    } else if (otp !== '123456') {
      tempErrors.otp = 'Invalid OTP. Use "123456"';
    }

    if (!newPin || newPin.length < 4) {
      tempErrors.newPin = 'New PIN must be 4 digits';
    }

    if (newPin !== confirmPin) {
      tempErrors.confirmPin = 'PINs do not match';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSendOTP = () => {
    if (validateStep1()) {
      setStep(2);
      Alert.alert('Verification Code Sent', 'Use OTP code "123456" to reset your PIN.');
    }
  };

  const handleResetPIN = () => {
    if (validateStep2()) {
      Alert.alert('PIN Reset Success', 'Your security PIN has been updated successfully. Please login with your new PIN.', [
        {
          text: 'Go to Login',
          onPress: () => navigation.navigate('Login'),
        },
      ]);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer} keyboardShouldPersistTaps="handled">
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.innerContainer}>
          
          {/* Header */}
          <View style={styles.headerSection}>
            <Text style={styles.titleText}>Reset PIN</Text>
            <Text style={styles.subtext}>
              {step === 1 
                ? 'Enter your registered mobile number to receive a verification OTP'
                : `Enter the OTP sent to +91 ${mobileNumber} and choose a new 4-digit PIN`
              }
            </Text>
          </View>

          {/* Form Content */}
          <View style={styles.formContainer}>
            {step === 1 ? (
              // Step 1: Mobile Input
              <View>
                <TextInput
                  label="Mobile Number"
                  value={mobileNumber}
                  onChangeText={(text) => {
                    const cleaned = text.replace(/[^0-9]/g, '');
                    setMobileNumber(cleaned);
                    if (errors.mobileNumber) setErrors({ ...errors, mobileNumber: '' });
                  }}
                  keyboardType="phone-pad"
                  maxLength={10}
                  mode="outlined"
                  outlineColor="#CCCCCC"
                  activeOutlineColor="#F5C518"
                  style={styles.input}
                  placeholder="9876543210"
                  left={<TextInput.Affix text="+91 " textStyle={styles.prefix} />}
                  error={!!errors.mobileNumber}
                />
                <HelperText type="error" visible={!!errors.mobileNumber} style={styles.helper}>
                  {errors.mobileNumber}
                </HelperText>
              </View>
            ) : (
              // Step 2: OTP & PIN Input
              <View>
                {/* OTP Code */}
                <TextInput
                  label="6-Digit OTP"
                  value={otp}
                  onChangeText={(text) => {
                    const cleaned = text.replace(/[^0-9]/g, '');
                    setOtp(cleaned);
                    if (errors.otp) setErrors({ ...errors, otp: '' });
                  }}
                  keyboardType="number-pad"
                  maxLength={6}
                  mode="outlined"
                  outlineColor="#CCCCCC"
                  activeOutlineColor="#F5C518"
                  style={styles.input}
                  placeholder="123456"
                  error={!!errors.otp}
                />
                <HelperText type="error" visible={!!errors.otp} style={styles.helper}>
                  {errors.otp}
                </HelperText>

                {/* New PIN */}
                <TextInput
                  label="New 4-Digit PIN"
                  value={newPin}
                  onChangeText={(text) => {
                    const cleaned = text.replace(/[^0-9]/g, '');
                    setNewPin(cleaned);
                    if (errors.newPin) setErrors({ ...errors, newPin: '' });
                  }}
                  keyboardType="number-pad"
                  secureTextEntry
                  maxLength={4}
                  mode="outlined"
                  outlineColor="#CCCCCC"
                  activeOutlineColor="#F5C518"
                  style={styles.input}
                  placeholder="••••"
                  error={!!errors.newPin}
                />
                <HelperText type="error" visible={!!errors.newPin} style={styles.helper}>
                  {errors.newPin}
                </HelperText>

                {/* Confirm PIN */}
                <TextInput
                  label="Confirm PIN"
                  value={confirmPin}
                  onChangeText={(text) => {
                    const cleaned = text.replace(/[^0-9]/g, '');
                    setConfirmPin(cleaned);
                    if (errors.confirmPin) setErrors({ ...errors, confirmPin: '' });
                  }}
                  keyboardType="number-pad"
                  secureTextEntry
                  maxLength={4}
                  mode="outlined"
                  outlineColor="#CCCCCC"
                  activeOutlineColor="#F5C518"
                  style={styles.input}
                  placeholder="••••"
                  error={!!errors.confirmPin}
                />
                <HelperText type="error" visible={!!errors.confirmPin} style={styles.helper}>
                  {errors.confirmPin}
                </HelperText>
              </View>
            )}
          </View>

          {/* Action Buttons */}
          <View style={styles.footerSection}>
            <Button
              mode="contained"
              onPress={step === 1 ? handleSendOTP : handleResetPIN}
              style={styles.actionButton}
              labelStyle={styles.buttonText}
              contentStyle={styles.buttonContent}
            >
              {step === 1 ? 'Send Verification OTP' : 'Reset Security PIN'}
            </Button>

            <TouchableOpacity style={styles.loginLink} onPress={() => navigation.navigate('Login')}>
              <Text style={styles.loginLinkText}>Back to Login</Text>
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
    marginTop: 20,
    marginBottom: 20,
  },
  titleText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  subtext: {
    fontSize: 15,
    color: '#666666',
    marginTop: 8,
    lineHeight: 22,
  },
  formContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  input: {
    backgroundColor: '#FFFFFF',
    marginBottom: 2,
  },
  prefix: {
    color: '#1A1A1A',
    fontWeight: 'bold',
    fontSize: 16,
  },
  helper: {
    marginBottom: 10,
  },
  footerSection: {
    alignItems: 'center',
    marginTop: 20,
    paddingBottom: 10,
  },
  actionButton: {
    backgroundColor: '#F5C518',
    borderRadius: 8,
    width: '100%',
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
  loginLink: {
    paddingVertical: 8,
  },
  loginLinkText: {
    color: '#1A1A1A',
    fontSize: 14,
    fontWeight: 'bold',
    textDecorationLine: 'underline',
  },
});
