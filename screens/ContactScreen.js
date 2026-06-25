import React, { useState } from 'react';
import {
  StyleSheet, View, Text, ScrollView, TouchableOpacity,
  Linking, Dimensions, Alert, TextInput as RNTextInput
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { IconButton, Button, TextInput } from 'react-native-paper';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

const { width } = Dimensions.get('window');

const QUICK_CONTACTS = [
  { icon: 'phone', label: 'Call Us', value: '+91 7981232371', action: () => Linking.openURL('tel:+917981232371'), color: '#3A86FF' },
  { icon: 'whatsapp', label: 'WhatsApp', value: 'Chat Instantly', action: () => Linking.openURL('https://wa.me/917981232371?text=Hi%20JollyCabs!%20I%20need%20cab%20booking%20help.'), color: '#22C55E' },
  { icon: 'email', label: 'Email Us', value: 'info@jollycabs.in', action: () => Linking.openURL('mailto:info@jollycabs.in'), color: '#EF4444' },
  { icon: 'earth', label: 'Website', value: 'jollycabs.in', action: () => Linking.openURL('https://jollycabs.in'), color: '#F5C518' },
];

const FAQS = [
  { q: 'What is the minimum fare for an outstation trip?', a: 'Outstation trips are billed with a minimum of 250 km per day. Even if you travel less, 250 km is the minimum billing.' },
  { q: 'Are toll and parking charges included?', a: 'No. Toll, parking, and inter-state permits are extra, payable by the passenger as per actuals.' },
  { q: 'Can I cancel my booking?', a: 'Yes, cancellation is free up to 4 hours before trip start. After that, 25% of the fare is charged.' },
  { q: 'What is driver bata / allowance?', a: 'Driver bata is ₹400 per day charged separately to cover the driver\'s food and accommodation.' },
  { q: 'Do you offer airport pickup service?', a: 'Yes! We offer 24/7 airport transfers from RGIA Hyderabad. Book in advance for a seamless experience.' },
  { q: 'Is GST included in the fare?', a: 'GST of 5% is charged additionally on the total fare (base fare + driver bata + tolls).' },
];

export default function ContactScreen({ navigation }) {
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [expandedFaq, setExpandedFaq] = useState(null);

  const handleSubmit = () => {
    if (!name.trim() || !phone.trim() || !subject.trim() || !message.trim()) {
      Alert.alert('Validation Error', 'Please fill all required fields before submitting.');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setName(''); setPhone(''); setSubject(''); setMessage('');
      Alert.alert('Message Sent!', 'Our team will contact you within 2 hours during business hours (8 AM – 10 PM).');
    }, 1500);
  };

  const handleDirections = () => {
    Linking.openURL('https://www.google.com/maps/search/Kukatpally+Hyderabad+500072');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <IconButton icon="arrow-left" size={24} iconColor="#1A1A1A" onPress={() => navigation.goBack()} />
        <View>
          <Text style={styles.headerTitle}>Contact JollyCabs</Text>
          <Text style={styles.headerSub}>Available 24/7</Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Hero CTA */}
        <View style={styles.heroBanner}>
          <View style={styles.heroContent}>
            <MaterialCommunityIcons name="phone-in-talk" size={42} color="#F5C518" style={{ marginBottom: 8 }} />
            <Text style={styles.heroTitle}>We're Here 24/7</Text>
            <Text style={styles.heroNumber}>+91 7981232371</Text>
            <Text style={styles.heroSub}>Kukatpally, Hyderabad — 500072</Text>
          </View>
        </View>

        {/* Quick Action Buttons */}
        <View style={styles.contactGrid}>
          {QUICK_CONTACTS.map((c, i) => (
            <TouchableOpacity key={i} style={styles.contactCard} onPress={c.action}>
              <View style={[styles.contactIconBox, { backgroundColor: c.color }]}>
                <IconButton icon={c.icon} iconColor="#FFF" size={24} style={{ margin: 0 }} />
              </View>
              <Text style={styles.contactLabel}>{c.label}</Text>
              <Text style={styles.contactValue}>{c.value}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Office Info */}
        <View style={styles.officeCard}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 14 }}>
            <MaterialCommunityIcons name="map-marker-radius" size={20} color="#F5C518" style={{ marginRight: 6 }} />
            <Text style={[styles.sectionTitle, { marginBottom: 0 }]}>Our Office</Text>
          </View>
          <View style={styles.officeRow}>
            <IconButton icon="map-marker" iconColor="#F5C518" size={20} style={styles.officeIcon} />
            <View>
              <Text style={styles.officeValue}>Kukatpally, Hyderabad</Text>
              <Text style={styles.officeSub}>Telangana — 500072</Text>
            </View>
            <TouchableOpacity style={styles.directionsBtn} onPress={handleDirections}>
              <Text style={styles.directionsBtnText}>Directions</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.officeRow}>
            <IconButton icon="clock-outline" iconColor="#F5C518" size={20} style={styles.officeIcon} />
            <View>
              <Text style={styles.officeValue}>Open 24 Hours / 7 Days</Text>
              <Text style={styles.officeSub}>Including Public Holidays</Text>
            </View>
          </View>
          <View style={styles.officeRow}>
            <IconButton icon="email-outline" iconColor="#F5C518" size={20} style={styles.officeIcon} />
            <View>
              <Text style={styles.officeValue}>info@jollycabs.in</Text>
              <Text style={styles.officeSub}>Response within 2 hours</Text>
            </View>
          </View>
        </View>

        {/* Contact Form */}
        <View style={styles.formCard}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 14 }}>
            <MaterialCommunityIcons name="email-edit" size={20} color="#F5C518" style={{ marginRight: 6 }} />
            <Text style={[styles.sectionTitle, { marginBottom: 0 }]}>Send Us a Message</Text>
          </View>
          <Text style={styles.formSub}>Have a query, complaint or special request? Fill the form below.</Text>

          <TextInput label="Your Name *" value={name} onChangeText={setName}
            mode="outlined" outlineColor="#DDD" activeOutlineColor="#F5C518"
            style={styles.input} dense />
          <TextInput label="Mobile Number *" value={phone} onChangeText={setPhone}
            keyboardType="phone-pad" maxLength={10}
            mode="outlined" outlineColor="#DDD" activeOutlineColor="#F5C518"
            style={styles.input} dense
            left={<TextInput.Affix text="+91 " textStyle={{ fontWeight: 'bold' }} />} />
          <TextInput label="Subject *" value={subject} onChangeText={setSubject}
            mode="outlined" outlineColor="#DDD" activeOutlineColor="#F5C518"
            style={styles.input} dense />
          <TextInput label="Message *" value={message} onChangeText={setMessage}
            mode="outlined" outlineColor="#DDD" activeOutlineColor="#F5C518"
            style={styles.input} multiline numberOfLines={4} />

          <Button mode="contained" onPress={handleSubmit} loading={loading} disabled={loading}
            style={styles.submitBtn} labelStyle={styles.submitBtnLabel}>
            Send Message
          </Button>
        </View>

        {/* FAQs */}
        <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, marginTop: 10, marginBottom: 14 }}>
          <MaterialCommunityIcons name="help-circle" size={20} color="#F5C518" style={{ marginRight: 6 }} />
          <Text style={[styles.sectionTitle, { marginBottom: 0 }]}>FAQs</Text>
        </View>
        {FAQS.map((faq, i) => (
          <TouchableOpacity key={i} style={styles.faqCard}
            onPress={() => setExpandedFaq(expandedFaq === i ? null : i)}>
            <View style={styles.faqHeader}>
              <Text style={styles.faqQ} numberOfLines={expandedFaq === i ? 0 : 2}>{faq.q}</Text>
              <IconButton icon={expandedFaq === i ? 'chevron-up' : 'chevron-down'} size={18} iconColor="#666" />
            </View>
            {expandedFaq === i && (
              <Text style={styles.faqA}>{faq.a}</Text>
            )}
          </TouchableOpacity>
        ))}

        <View style={{ height: 30 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  header: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 10, paddingVertical: 10,
    backgroundColor: '#FFF', borderBottomWidth: 1, borderBottomColor: '#EEE',
  },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#1A1A1A', marginLeft: 6 },
  headerSub: { fontSize: 12, color: '#22C55E', marginLeft: 6, fontWeight: 'bold' },
  heroBanner: {
    backgroundColor: '#1A1A1A', padding: 28, alignItems: 'center',
  },
  heroContent: { alignItems: 'center' },
  heroEmoji: { fontSize: 40, marginBottom: 8 },
  heroTitle: { color: '#FFF', fontSize: 20, fontWeight: 'bold' },
  heroNumber: { color: '#F5C518', fontSize: 26, fontWeight: 'bold', marginTop: 6 },
  heroSub: { color: '#888', fontSize: 13, marginTop: 4 },
  contactGrid: {
    flexDirection: 'row', flexWrap: 'wrap',
    paddingHorizontal: 12, paddingVertical: 16,
  },
  contactCard: {
    width: (width - 48) / 2, backgroundColor: '#FFF',
    borderRadius: 14, margin: 6, padding: 16,
    alignItems: 'center', elevation: 3,
  },
  contactIconBox: {
    width: 52, height: 52, borderRadius: 26,
    alignItems: 'center', justifyContent: 'center', marginBottom: 10,
  },
  contactLabel: { fontSize: 13, fontWeight: 'bold', color: '#1A1A1A', marginBottom: 2 },
  contactValue: { fontSize: 11, color: '#666', textAlign: 'center' },
  officeCard: {
    backgroundColor: '#FFF', marginHorizontal: 16, marginBottom: 16,
    borderRadius: 14, padding: 16, elevation: 2,
  },
  sectionTitle: { fontSize: 17, fontWeight: 'bold', color: '#1A1A1A', marginBottom: 14 },
  officeRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  officeIcon: { margin: 0, marginRight: 10 },
  officeValue: { fontSize: 13, fontWeight: 'bold', color: '#1A1A1A' },
  officeSub: { fontSize: 11, color: '#666', marginTop: 2 },
  directionsBtn: {
    marginLeft: 'auto', backgroundColor: '#F5C518',
    paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20,
  },
  directionsBtnText: { color: '#1A1A1A', fontSize: 12, fontWeight: 'bold' },
  formCard: {
    backgroundColor: '#FFF', marginHorizontal: 16, marginBottom: 16,
    borderRadius: 14, padding: 16, elevation: 2,
  },
  formSub: { fontSize: 12, color: '#666', marginBottom: 16, lineHeight: 18 },
  input: { backgroundColor: '#FFF', marginBottom: 12 },
  submitBtn: { backgroundColor: '#F5C518', borderRadius: 8, marginTop: 4 },
  submitBtnLabel: { color: '#1A1A1A', fontWeight: 'bold', fontSize: 15, paddingVertical: 3 },
  faqCard: {
    backgroundColor: '#FFF', marginHorizontal: 16, marginBottom: 8,
    borderRadius: 12, padding: 14, elevation: 1,
  },
  faqHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  faqQ: { fontSize: 13, fontWeight: 'bold', color: '#1A1A1A', flex: 1 },
  faqA: { fontSize: 12, color: '#555', marginTop: 10, lineHeight: 20, paddingTop: 10, borderTopWidth: 1, borderTopColor: '#EEE' },
});
