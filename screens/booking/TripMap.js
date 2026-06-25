import React from 'react';
import { StyleSheet } from 'react-native';
import MapView, { Marker, Polyline } from 'react-native-maps';

export default function TripMap({ pickupCoords, dropCoords }) {
  return (
    <MapView
      style={styles.map}
      initialRegion={{
        latitude: 17.4580,
        longitude: 78.4439,
        latitudeDelta: 0.15,
        longitudeDelta: 0.15,
      }}
      scrollEnabled={false}
      zoomEnabled={false}
    >
      <Marker coordinate={pickupCoords} title="Pickup" pinColor="#22C55E" />
      <Marker coordinate={dropCoords} title="Drop-off" pinColor="#EF4444" />
      <Polyline
        coordinates={[pickupCoords, dropCoords]}
        strokeColor="#F5C518"
        strokeWidth={3}
      />
    </MapView>
  );
}

const styles = StyleSheet.create({
  map: {
    width: '100%',
    height: '100%',
  },
});
