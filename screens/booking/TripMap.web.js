import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { IconButton } from 'react-native-paper';

export default function TripMap({ pickupCoords, dropCoords }) {
  return (
    <View style={styles.webMapContainer}>
      <View style={styles.mapGridPattern}>
        <View style={styles.mapCard}>
          <View style={styles.routeContainer}>
            <View style={styles.pinCol}>
              <IconButton icon="map-marker" iconColor="#22C55E" size={24} style={styles.icon} />
              <Text style={styles.pinLabel}>Pickup</Text>
            </View>
            
            <View style={styles.dottedLineContainer}>
              <View style={styles.line} />
              <View style={styles.carBadge}>
                <IconButton icon="car" iconColor="#F5C518" size={16} style={styles.carIcon} />
              </View>
            </View>
            
            <View style={styles.pinCol}>
              <IconButton icon="flag-checkered" iconColor="#EF4444" size={24} style={styles.icon} />
              <Text style={styles.pinLabel}>Drop-off</Text>
            </View>
          </View>
          <Text style={styles.webMapTip}>Live Map Routing enabled on Mobile devices</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  webMapContainer: {
    width: '100%',
    height: '100%',
    backgroundColor: '#1E1E1E',
    justifyContent: 'center',
    alignItems: 'center',
  },
  mapGridPattern: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
    backgroundColor: '#2A2A2A',
  },
  mapCard: {
    width: '90%',
    backgroundColor: '#1A1A1A',
    borderRadius: 8,
    padding: 15,
    alignItems: 'center',
    borderColor: '#333333',
    borderWidth: 1,
  },
  routeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 10,
  },
  pinCol: {
    alignItems: 'center',
  },
  icon: {
    margin: 0,
  },
  pinLabel: {
    color: '#CCCCCC',
    fontSize: 11,
    fontWeight: 'bold',
  },
  dottedLineContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    height: 30,
  },
  line: {
    width: '80%',
    height: 2,
    backgroundColor: '#F5C518',
  },
  carBadge: {
    position: 'absolute',
    backgroundColor: '#1A1A1A',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#F5C518',
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  carIcon: {
    margin: 0,
  },
  webMapTip: {
    color: '#666666',
    fontSize: 10,
    fontStyle: 'italic',
    marginTop: 5,
  },
});
