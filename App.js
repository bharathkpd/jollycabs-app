import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MD3LightTheme, PaperProvider } from 'react-native-paper';
import { StatusBar } from 'expo-status-bar';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

// Auth Screens
import SplashScreen from './screens/SplashScreen';
import LoginScreen from './screens/auth/LoginScreen';
import OTPScreen from './screens/auth/OTPScreen';
import RegisterScreen from './screens/auth/RegisterScreen';
import ForgotPasswordScreen from './screens/auth/ForgotPasswordScreen';

// Main Tab Screens
import HomeScreen from './screens/HomeScreen';
import BookingsScreen from './screens/BookingsScreen';
import ProfileScreen from './screens/ProfileScreen';
import SupportScreen from './screens/SupportScreen';

// Feature Screens
import FleetScreen from './screens/FleetScreen';
import SrisailamScreen from './screens/SrisailamScreen';
import OutstationScreen from './screens/OutstationScreen';
import ContactScreen from './screens/ContactScreen';

// Booking Flow
import TripDetailsScreen from './screens/booking/TripDetailsScreen';
import CarSelectionScreen from './screens/booking/CarSelectionScreen';
import FareEstimateScreen from './screens/booking/FareEstimateScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const theme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#F5C518',
    secondary: '#1A1A1A',
    background: '#F8F9FA',
    surface: '#FFFFFF',
    error: '#EF4444',
  },
};

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          const icons = {
            'Home': focused ? 'home' : 'home-outline',
            'Bookings': focused ? 'calendar-clock' : 'calendar-clock-outline',
            'Profile': focused ? 'account' : 'account-outline',
            'Support': focused ? 'headset' : 'headset-off',
          };
          return <MaterialCommunityIcons name={icons[route.name]} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#F5C518',
        tabBarInactiveTintColor: '#888',
        tabBarStyle: {
          backgroundColor: '#1A1A1A',
          borderTopWidth: 0,
          height: 60,
          paddingBottom: 8,
          paddingTop: 6,
          elevation: 10,
        },
        tabBarLabelStyle: { fontSize: 11, fontWeight: 'bold' },
        headerShown: false,
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Bookings" component={BookingsScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
      <Tab.Screen name="Support" component={SupportScreen} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <PaperProvider theme={theme}>
      <StatusBar style="light" backgroundColor="#1A1A1A" />
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Splash"
          screenOptions={{ headerShown: false, animation: 'slide_from_right' }}
        >
          {/* Auth */}
          <Stack.Screen name="Splash" component={SplashScreen} />
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="OTP" component={OTPScreen} />
          <Stack.Screen name="Register" component={RegisterScreen} />
          <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />

          {/* Main Tabs */}
          <Stack.Screen name="Main" component={MainTabs} />

          {/* Feature Screens */}
          <Stack.Screen name="Fleet" component={FleetScreen} />
          <Stack.Screen name="Srisailam" component={SrisailamScreen} />
          <Stack.Screen name="Outstation" component={OutstationScreen} />
          <Stack.Screen name="Contact" component={ContactScreen} />

          {/* Booking Flow */}
          <Stack.Screen name="TripDetails" component={TripDetailsScreen} />
          <Stack.Screen name="CarSelection" component={CarSelectionScreen} />
          <Stack.Screen name="FareEstimate" component={FareEstimateScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </PaperProvider>
  );
}
