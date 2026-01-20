import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Text,
  StatusBar,
  Platform,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Magnetometer } from 'expo-sensors';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { CompassVisualizer } from './components/CompassVisualizer';
import { CompassInfo } from './components/CompassInfo';
import { CompassChart } from './components/CompassChart';
import { Colors } from './constants/Colors';

const UPDATE_INTERVAL = 100;
const MAX_HISTORY = 60;
const METAL_DETECTION_THRESHOLD = 80;

export default function App() {
  const [magneticX, setMagneticX] = useState<number>(0);
  const [magneticY, setMagneticY] = useState<number>(0);
  const [magneticZ, setMagneticZ] = useState<number>(0);
  const [heading, setHeading] = useState<number>(0);
  const [magneticField, setMagneticField] = useState<number>(0);
  const [magneticHistory, setMagneticHistory] = useState<number[]>([]);
  const [isAvailable, setIsAvailable] = useState<boolean>(false);
  const [isMonitoring, setIsMonitoring] = useState<boolean>(false);
  const subscriptionRef = useRef<any>(null);

  useEffect(() => {
    checkAvailability();
    return () => {
      if (subscriptionRef.current) {
        subscriptionRef.current.remove();
      }
    };
  }, []);

  const checkAvailability = async () => {
    try {
      const available = await Magnetometer.isAvailableAsync();
      setIsAvailable(available);
      
      if (!available) {
        Alert.alert(
          'Magnetometer Not Available',
          'This device may not have a magnetometer sensor. Please test on a device with magnetometer support.',
          [{ text: 'OK' }]
        );
      }
    } catch (error) {
      console.error('Magnetometer availability check error:', error);
      setIsAvailable(false);
    }
  };

  const startMonitoring = () => {
    if (!isAvailable) {
      Alert.alert(
        'Sensor Not Available',
        'Magnetometer is not available on this device.',
        [{ text: 'OK' }]
      );
      return;
    }

    try {
      Magnetometer.setUpdateInterval(UPDATE_INTERVAL);
      
      subscriptionRef.current = Magnetometer.addListener((data) => {
        const { x, y, z } = data;
        
        setMagneticX(x);
        setMagneticY(y);
        setMagneticZ(z);
        
        const fieldStrength = Math.sqrt(x * x + y * y + z * z);
        setMagneticField(fieldStrength);
        
        const calculatedHeading = Math.atan2(y, x) * (180 / Math.PI);
        const normalizedHeading = calculatedHeading < 0 ? calculatedHeading + 360 : calculatedHeading;
        setHeading(normalizedHeading);
        
        setMagneticHistory((prev) => [...prev.slice(-MAX_HISTORY), fieldStrength]);
      });
      
      setIsMonitoring(true);
    } catch (error) {
      console.error('Magnetometer start error:', error);
      Alert.alert(
        'Error',
        'Failed to start magnetometer monitoring.',
        [{ text: 'OK' }]
      );
    }
  };

  const stopMonitoring = () => {
    if (subscriptionRef.current) {
      subscriptionRef.current.remove();
      subscriptionRef.current = null;
    }
    setIsMonitoring(false);
  };

  const resetHistory = () => {
    setMagneticHistory([]);
    setMagneticField(0);
    setHeading(0);
    setMagneticX(0);
    setMagneticY(0);
    setMagneticZ(0);
  };

  const getDirection = (): string => {
    const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
    const index = Math.round(heading / 45) % 8;
    return directions[index];
  };

  const isMetalDetected = (): boolean => {
    return magneticField > METAL_DETECTION_THRESHOLD;
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <MaterialIcons name="explore" size={32} color={Colors.primary} />
          <Text style={styles.title}>Magnetometer Compass</Text>
          <Text style={styles.subtitle}>Navigate with magnetic field</Text>
        </View>

        {!isAvailable && (
          <View style={styles.warningBox}>
            <MaterialIcons name="warning" size={24} color={Colors.warning} />
            <Text style={styles.warningText}>
              Magnetometer may not be available on this device. Try on a physical device.
            </Text>
          </View>
        )}

        <CompassVisualizer heading={heading} magneticField={magneticField} />

        <CompassInfo
          heading={heading}
          direction={getDirection()}
          magneticField={magneticField}
          magneticX={magneticX}
          magneticY={magneticY}
          magneticZ={magneticZ}
          metalDetected={isMetalDetected()}
        />

        <CompassChart history={magneticHistory} />

        <View style={styles.controlsContainer}>
          <TouchableOpacity
            style={[
              styles.controlButton,
              isMonitoring ? styles.stopButton : styles.startButton,
            ]}
            onPress={isMonitoring ? stopMonitoring : startMonitoring}
          >
            <MaterialIcons
              name={isMonitoring ? 'pause' : 'play-arrow'}
              size={24}
              color={Colors.text}
            />
            <Text style={styles.controlButtonText}>
              {isMonitoring ? 'Stop Monitoring' : 'Start Monitoring'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.controlButton, styles.resetButton]}
            onPress={resetHistory}
          >
            <MaterialIcons name="refresh" size={24} color={Colors.text} />
            <Text style={styles.controlButtonText}>Reset History</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.infoBox}>
          <MaterialIcons name="info" size={20} color={Colors.info} />
          <Text style={styles.infoText}>
            <Text style={styles.infoBold}>Note:</Text> The magnetometer measures magnetic field strength in microteslas (μT). 
            The compass heading is calculated from the X and Y components. Metal detection is based on 
            unusually high magnetic field readings. For accurate compass readings, calibrate your device 
            by moving it in a figure-8 motion.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
    marginTop: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: Colors.text,
    marginTop: 12,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: Colors.textSecondary,
    marginTop: 8,
    textAlign: 'center',
  },
  warningBox: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: Colors.warning,
    alignItems: 'center',
  },
  warningText: {
    flex: 1,
    fontSize: 14,
    color: Colors.text,
    marginLeft: 12,
    lineHeight: 20,
  },
  controlsContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  controlButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    gap: 8,
  },
  startButton: {
    backgroundColor: Colors.success,
  },
  stopButton: {
    backgroundColor: Colors.error,
  },
  resetButton: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  controlButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text,
  },
  infoBox: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.info,
  },
  infoText: {
    flex: 1,
    fontSize: 12,
    color: Colors.textSecondary,
    marginLeft: 12,
    lineHeight: 18,
  },
  infoBold: {
    fontWeight: '700',
    color: Colors.text,
  },
});
