import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { TextInput, Button, HelperText } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function RegisterScreen({ navigation }) {
  const [name, setName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Hyderabad');

  const [errors, setErrors] = useState({});

  const validateForm = () => {
    let tempErrors = {};
    if (!name.trim()) {
      tempErrors.name = 'Full Name is required';
    }
    
    if (!mobileNumber) {
      tempErrors.mobileNumber = 'Mobile number is required';
    } else {
      const mobileRegex = /^[6-9]\d{9}$/;
      if (!mobileRegex.test(mobileNumber)) {
        tempErrors.mobileNumber = 'Enter a valid 10-digit mobile number starting with 6/7/8/9';
      }
    }

    if (email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        tempErrors.email = 'Enter a valid email address';
      }
    }

    if (!city.trim()) {
      tempErrors.city = 'City is required';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleRegister = () => {
    if (validateForm()) {
      // Navigate to OTP screen and pass name & mobile
      navigation.navigate('OTP', { 
        mobileNumber, 
        userName: name 
      });
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer} keyboardShouldPersistTaps="handled">
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.innerContainer}>
          
          {/* Header */}
          <View style={styles.headerSection}>
            <Text style={styles.titleText}>Create Account</Text>
            <Text style={styles.subtext}>Register to start booking premium cabs in Hyderabad</Text>
          </View>

          {/* Form */}
          <View style={styles.formContainer}>
            {/* Full Name */}
            <TextInput
              label="Full Name"
              value={name}
              onChangeText={(text) => {
                setName(text);
                if (errors.name) setErrors({ ...errors, name: '' });
              }}
              mode="outlined"
              outlineColor="#CCCCCC"
              activeOutlineColor="#F5C518"
              style={styles.input}
              placeholder="John Doe"
              error={!!errors.name}
            />
            <HelperText type="error" visible={!!errors.name} style={styles.helper}>
              {errors.name}
            </HelperText>

            {/* Mobile Number */}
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

            {/* Email (Optional) */}
            <TextInput
              label="Email (Optional)"
              value={email}
              onChangeText={(text) => {
                setEmail(text);
                if (errors.email) setErrors({ ...errors, email: '' });
              }}
              keyboardType="email-address"
              mode="outlined"
              outlineColor="#CCCCCC"
              activeOutlineColor="#F5C518"
              style={styles.input}
              placeholder="john@example.com"
              error={!!errors.email}
            />
            <HelperText type="error" visible={!!errors.email} style={styles.helper}>
              {errors.email}
            </HelperText>

            {/* City */}
            <TextInput
              label="City"
              value={city}
              onChangeText={(text) => {
                setCity(text);
                if (errors.city) setErrors({ ...errors, city: '' });
              }}
              mode="outlined"
              outlineColor="#CCCCCC"
              activeOutlineColor="#F5C518"
              style={styles.input}
              error={!!errors.city}
            />
            <HelperText type="error" visible={!!errors.city} style={styles.helper}>
              {errors.city}
            </HelperText>
          </View>

          {/* Action Buttons */}
          <View style={styles.footerSection}>
            <Button
              mode="contained"
              onPress={handleRegister}
              style={styles.registerButton}
              labelStyle={styles.buttonText}
              contentStyle={styles.buttonContent}
            >
              Create Account
            </Button>

            <View style={styles.loginRow}>
              <Text style={styles.normalText}>Already have account? </Text>
              <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                <Text style={styles.linkText}>Login</Text>
              </TouchableOpacity>
            </View>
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
  },
  prefix: {
    color: '#1A1A1A',
    fontWeight: 'bold',
    fontSize: 16,
  },
  helper: {
    marginBottom: 2,
  },
  footerSection: {
    alignItems: 'center',
    marginTop: 20,
    paddingBottom: 10,
  },
  registerButton: {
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
  loginRow: {
    flexDirection: 'row',
    marginBottom: 10,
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
});
