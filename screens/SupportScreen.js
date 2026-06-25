import React, { useState } from 'react';
import { StyleSheet, View, Text, ScrollView, Linking, Alert } from 'react-native';
import { TextInput, Button, Card, IconButton, List } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SupportScreen() {
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleCall = () => {
    Linking.openURL('tel:+917981232371').catch(() =>
      Alert.alert('Error', 'Calling is not supported on this device')
    );
  };

  const handleEmail = () => {
    Linking.openURL('mailto:info@jollycabs.in?subject=Support Enquiry').catch(() =>
      Alert.alert('Error', 'Mail app is not available')
    );
  };

  const handleWebsite = () => {
    Linking.openURL('https://jollycabs.in').catch(() =>
      Alert.alert('Error', 'Browser is not available')
    );
  };

  const handleDirections = () => {
    const daddr = 'Kukatpally, Hyderabad, Telangana 500072';
    const url = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(daddr)}`;
    Linking.openURL(url).catch(() =>
      Alert.alert('Error', 'Map application is not available')
    );
  };

  const handleSubmitTicket = () => {
    if (!subject.trim() || !message.trim()) {
      Alert.alert('Validation Error', 'Please fill in both the Subject and Message fields.');
      return;
    }

    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSubject('');
      setMessage('');
      Alert.alert(
        'Ticket Submitted',
        'Your support ticket has been received. Our team will contact you within 24 hours.'
      );
    }, 1500);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Support & Contact</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Quick Contacts Header */}
        <Card style={styles.contactCard}>
          <Card.Content>
            <Text style={styles.cardTitle}>Get in Touch</Text>
            <Text style={styles.cardSub}>We are available 24/7 for booking support and queries.</Text>
            
            <View style={styles.quickActions}>
              <TouchableOpacity style={styles.actionBtn} onPress={handleCall}>
                <IconButton icon="phone" iconColor="#1A1A1A" size={24} style={styles.actionIcon} />
                <Text style={styles.actionLabel}>Call Us</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.actionBtn} onPress={handleEmail}>
                <IconButton icon="email" iconColor="#1A1A1A" size={24} style={styles.actionIcon} />
                <Text style={styles.actionLabel}>Email Us</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.actionBtn} onPress={handleWebsite}>
                <IconButton icon="earth" iconColor="#1A1A1A" size={24} style={styles.actionIcon} />
                <Text style={styles.actionLabel}>Website</Text>
              </TouchableOpacity>
            </View>
          </Card.Content>
        </Card>

        {/* Detailed Info */}
        <Card style={styles.infoCard}>
          <Card.Content style={styles.noPadding}>
            <List.Item
              title="Phone Support"
              description="+91 7981232371"
              left={props => <List.Icon {...props} icon="phone-outline" iconColor="#F5C518" />}
              onPress={handleCall}
            />
            <List.Item
              title="Official Website"
              description="jollycabs.in"
              left={props => <List.Icon {...props} icon="web" iconColor="#F5C518" />}
              onPress={handleWebsite}
            />
            <List.Item
              title="Head Office Address"
              description="Kukatpally, Hyderabad — 500072"
              left={props => <List.Icon {...props} icon="map-marker-outline" iconColor="#F5C518" />}
              right={props => <IconButton {...props} icon="directions" iconColor="#3A86FF" onPress={handleDirections} />}
            />
          </Card.Content>
        </Card>

        {/* Contact Form */}
        <Card style={styles.formCard}>
          <Card.Content>
            <Text style={styles.formTitle}>Submit a Support Ticket</Text>
            <Text style={styles.formSub}>Have a complaint or query about a recent ride? Drop us a message.</Text>

            <TextInput
              label="Subject / Topic"
              value={subject}
              onChangeText={setSubject}
              mode="outlined"
              outlineColor="#CCCCCC"
              activeOutlineColor="#F5C518"
              style={styles.input}
              placeholder="e.g. Lost item in cab, payment issue..."
            />

            <TextInput
              label="Describe your issue"
              value={message}
              onChangeText={setMessage}
              mode="outlined"
              outlineColor="#CCCCCC"
              activeOutlineColor="#F5C518"
              multiline
              numberOfLines={4}
              style={[styles.input, styles.textArea]}
              placeholder="Type your message details here..."
            />

            <Button
              mode="contained"
              onPress={handleSubmitTicket}
              loading={loading}
              disabled={loading}
              style={styles.submitBtn}
              labelStyle={styles.submitBtnLabel}
            >
              Submit Request
            </Button>
          </Card.Content>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

import { TouchableOpacity } from 'react-native';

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
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },
  contactCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginBottom: 16,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  cardSub: {
    fontSize: 13,
    color: '#666666',
    marginTop: 4,
    marginBottom: 20,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  actionBtn: {
    alignItems: 'center',
    width: 80,
  },
  actionIcon: {
    backgroundColor: '#F5C518',
    margin: 0,
  },
  actionLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginTop: 6,
  },
  infoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginBottom: 16,
    elevation: 2,
  },
  noPadding: {
    paddingHorizontal: 0,
    paddingVertical: 4,
  },
  formCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    elevation: 2,
  },
  formTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  formSub: {
    fontSize: 12,
    color: '#666666',
    marginTop: 4,
    marginBottom: 15,
  },
  input: {
    backgroundColor: '#FFFFFF',
    marginBottom: 12,
  },
  textArea: {
    textAlignVertical: 'top',
  },
  submitBtn: {
    backgroundColor: '#F5C518',
    borderRadius: 8,
    marginTop: 8,
  },
  submitBtnLabel: {
    color: '#1A1A1A',
    fontWeight: 'bold',
    fontSize: 15,
  },
});
