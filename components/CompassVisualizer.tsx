import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Colors } from '../constants/Colors';

interface CompassVisualizerProps {
  heading: number;
  magneticField: number;
}

const COMPASS_SIZE = 240;
const NEEDLE_LENGTH = 80;

export const CompassVisualizer: React.FC<CompassVisualizerProps> = ({ heading, magneticField }) => {
  const rotationAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(rotationAnim, {
      toValue: heading,
      useNativeDriver: true,
      tension: 50,
      friction: 7,
    }).start();
  }, [heading, rotationAnim]);

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 0,
          duration: 2000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, [pulseAnim]);

  const rotation = rotationAnim.interpolate({
    inputRange: [0, 360],
    outputRange: ['0deg', '360deg'],
  });

  const pulseOpacity = pulseAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.3, 0.6],
  });

  const getMagneticColor = () => {
    if (magneticField > 100) return Colors.magneticVeryHigh;
    if (magneticField > 50) return Colors.magneticHigh;
    return Colors.magneticNormal;
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Compass</Text>
      <View style={styles.compassContainer}>
        <View style={styles.compassRing}>
          <View style={styles.directionMarker}>
            <Text style={[styles.directionText, { top: 10 }]}>N</Text>
          </View>
          <View style={[styles.directionMarker, { transform: [{ rotate: '90deg' }] }]}>
            <Text style={[styles.directionText, { right: 10 }]}>E</Text>
          </View>
          <View style={[styles.directionMarker, { transform: [{ rotate: '180deg' }] }]}>
            <Text style={[styles.directionText, { bottom: 10 }]}>S</Text>
          </View>
          <View style={[styles.directionMarker, { transform: [{ rotate: '270deg' }] }]}>
            <Text style={[styles.directionText, { left: 10 }]}>W</Text>
          </View>
          
          <Animated.View
            style={[
              styles.needleContainer,
              {
                transform: [{ rotate: rotation }],
              },
            ]}
          >
            <View style={[styles.needle, { backgroundColor: Colors.compassNorth }]} />
            <View style={[styles.needleTail, { backgroundColor: Colors.compassSouth }]} />
            <View style={styles.needleCenter} />
          </Animated.View>

          <Animated.View
            style={[
              styles.pulseRing,
              {
                opacity: pulseOpacity,
                borderColor: getMagneticColor(),
              },
            ]}
          />
        </View>
      </View>
      <View style={styles.infoContainer}>
        <Text style={[styles.headingValue, { color: getMagneticColor() }]}>
          {Math.round(heading)}°
        </Text>
        <Text style={styles.headingUnit}>Heading</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 16,
    fontWeight: '500',
  },
  compassContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: COMPASS_SIZE,
    height: COMPASS_SIZE,
    position: 'relative',
  },
  compassRing: {
    width: COMPASS_SIZE,
    height: COMPASS_SIZE,
    borderRadius: COMPASS_SIZE / 2,
    borderWidth: 3,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  directionMarker: {
    position: 'absolute',
    width: 2,
    height: 20,
    backgroundColor: Colors.textSecondary,
  },
  directionText: {
    position: 'absolute',
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text,
  },
  needleContainer: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    width: COMPASS_SIZE,
    height: COMPASS_SIZE,
  },
  needle: {
    width: 4,
    height: NEEDLE_LENGTH,
    borderRadius: 2,
    position: 'absolute',
    top: COMPASS_SIZE / 2 - NEEDLE_LENGTH,
  },
  needleTail: {
    width: 4,
    height: NEEDLE_LENGTH,
    borderRadius: 2,
    position: 'absolute',
    bottom: COMPASS_SIZE / 2 - NEEDLE_LENGTH,
  },
  needleCenter: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: Colors.background,
    borderWidth: 3,
    borderColor: Colors.primary,
    position: 'absolute',
  },
  pulseRing: {
    position: 'absolute',
    width: COMPASS_SIZE + 20,
    height: COMPASS_SIZE + 20,
    borderRadius: (COMPASS_SIZE + 20) / 2,
    borderWidth: 2,
  },
  infoContainer: {
    alignItems: 'center',
    marginTop: 20,
  },
  headingValue: {
    fontSize: 48,
    fontWeight: '800',
    marginBottom: 4,
  },
  headingUnit: {
    fontSize: 18,
    color: Colors.textSecondary,
    fontWeight: '600',
  },
});
