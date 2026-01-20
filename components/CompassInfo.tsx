import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Colors } from '../constants/Colors';

interface CompassInfoProps {
  heading: number;
  direction: string;
  magneticField: number;
  magneticX: number;
  magneticY: number;
  magneticZ: number;
  metalDetected: boolean;
}

export const CompassInfo: React.FC<CompassInfoProps> = ({
  heading,
  direction,
  magneticField,
  magneticX,
  magneticY,
  magneticZ,
  metalDetected,
}) => {
  const getDirectionColor = () => {
    if (direction === 'N') return Colors.compassNorth;
    if (direction === 'E') return Colors.compassEast;
    if (direction === 'S') return Colors.compassSouth;
    if (direction === 'W') return Colors.compassWest;
    return Colors.primary;
  };

  const getMagneticStatus = () => {
    if (magneticField > 100) return 'Very High';
    if (magneticField > 50) return 'High';
    return 'Normal';
  };

  const getMagneticColor = () => {
    if (magneticField > 100) return Colors.magneticVeryHigh;
    if (magneticField > 50) return Colors.magneticHigh;
    return Colors.magneticNormal;
  };

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Compass Information</Text>
      
      <View style={styles.card}>
        <View style={styles.row}>
          <MaterialIcons name="explore" size={24} color={getDirectionColor()} />
          <View style={styles.rowContent}>
            <Text style={styles.label}>Direction</Text>
            <Text style={[styles.value, { color: getDirectionColor() }]}>{direction}</Text>
          </View>
        </View>
      </View>

      <View style={styles.card}>
        <View style={styles.row}>
          <MaterialIcons name="navigation" size={24} color={Colors.primary} />
          <View style={styles.rowContent}>
            <Text style={styles.label}>Heading</Text>
            <Text style={styles.value}>{Math.round(heading)}°</Text>
          </View>
        </View>
      </View>

      <View style={styles.card}>
        <View style={styles.row}>
          <MaterialIcons name="magnet" size={24} color={getMagneticColor()} />
          <View style={styles.rowContent}>
            <Text style={styles.label}>Magnetic Field</Text>
            <Text style={[styles.value, { color: getMagneticColor() }]}>
              {magneticField.toFixed(1)} μT
            </Text>
            <Text style={styles.status}>{getMagneticStatus()}</Text>
          </View>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Magnetic Components</Text>
        <View style={styles.componentsRow}>
          <View style={styles.component}>
            <Text style={styles.componentLabel}>X</Text>
            <Text style={styles.componentValue}>{magneticX.toFixed(1)}</Text>
          </View>
          <View style={styles.component}>
            <Text style={styles.componentLabel}>Y</Text>
            <Text style={styles.componentValue}>{magneticY.toFixed(1)}</Text>
          </View>
          <View style={styles.component}>
            <Text style={styles.componentLabel}>Z</Text>
            <Text style={styles.componentValue}>{magneticZ.toFixed(1)}</Text>
          </View>
        </View>
      </View>

      {metalDetected && (
        <View style={[styles.card, styles.metalCard]}>
          <View style={styles.row}>
            <MaterialIcons name="warning" size={24} color={Colors.metalDetected} />
            <View style={styles.rowContent}>
              <Text style={styles.metalLabel}>Metal Detected</Text>
              <Text style={styles.metalText}>
                Strong magnetic field detected. Metal objects may be nearby.
              </Text>
            </View>
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 16,
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  metalCard: {
    borderColor: Colors.metalDetected,
    backgroundColor: `${Colors.metalDetected}15`,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rowContent: {
    flex: 1,
    marginLeft: 12,
  },
  label: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 4,
    fontWeight: '500',
  },
  value: {
    fontSize: 18,
    color: Colors.text,
    fontWeight: '700',
  },
  status: {
    fontSize: 12,
    color: Colors.textTertiary,
    marginTop: 2,
  },
  cardTitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 12,
    fontWeight: '600',
  },
  componentsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  component: {
    alignItems: 'center',
  },
  componentLabel: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 4,
    fontWeight: '600',
  },
  componentValue: {
    fontSize: 16,
    color: Colors.text,
    fontWeight: '700',
  },
  metalLabel: {
    fontSize: 16,
    color: Colors.metalDetected,
    fontWeight: '700',
    marginBottom: 4,
  },
  metalText: {
    fontSize: 14,
    color: Colors.text,
    lineHeight: 20,
  },
});
