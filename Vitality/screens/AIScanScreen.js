import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, Image } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function AIScanScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>AI Health Scan</Text>
      </View>
      
      <View style={styles.scannerWrapper}>
        <View style={styles.cameraPlaceholder}>
          <MaterialCommunityIcons name="camera-iris" size={80} color="#CFE1D6" />
          <Text style={styles.cameraText}>Align your face/food within the frame</Text>
          
          <View style={[styles.cornerBox, styles.tl]} />
          <View style={[styles.cornerBox, styles.tr]} />
          <View style={[styles.cornerBox, styles.bl]} />
          <View style={[styles.cornerBox, styles.br]} />
        </View>
      </View>

      <View style={styles.actionContainer}>
        <TouchableOpacity style={styles.captureBtn}>
          <MaterialCommunityIcons name="camera" size={32} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.actionSubtext}>Tap to analyze nutrients or vitals</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1E2320', // Darker theme for scanner
  },
  header: {
    padding: 24,
    alignItems: 'center',
    paddingTop: 40,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#fff',
  },
  scannerWrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
  },
  cameraPlaceholder: {
    width: '100%',
    aspectRatio: 3/4,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  cameraText: {
    color: '#8BA597',
    marginTop: 20,
    fontSize: 16,
    textAlign: 'center',
    paddingHorizontal: 40,
  },
  cornerBox: {
    position: 'absolute',
    width: 40,
    height: 40,
    borderColor: '#4A7C59',
  },
  tl: { top: 20, left: 20, borderTopWidth: 4, borderLeftWidth: 4, borderTopLeftRadius: 10 },
  tr: { top: 20, right: 20, borderTopWidth: 4, borderRightWidth: 4, borderTopRightRadius: 10 },
  bl: { bottom: 20, left: 20, borderBottomWidth: 4, borderLeftWidth: 4, borderBottomLeftRadius: 10 },
  br: { bottom: 20, right: 20, borderBottomWidth: 4, borderRightWidth: 4, borderBottomRightRadius: 10 },
  actionContainer: {
    paddingBottom: 60,
    alignItems: 'center',
  },
  captureBtn: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#4A7C59',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 4,
    borderColor: 'rgba(74, 124, 89, 0.3)',
    marginBottom: 16,
  },
  actionSubtext: {
    color: '#8BA597',
    fontSize: 14,
  },
});
