# Expo Magnetometer Compass - Navigation & Metal Detection

A professional React Native app demonstrating magnetometer-based compass functionality using `expo-sensors`. Features real-time compass heading, magnetic field measurement, metal detection, and navigation assistance.

## Features

- ✅ **Compass Heading** - Real-time compass direction in degrees (0-360°)
- ✅ **Direction Display** - Cardinal and intercardinal directions (N, NE, E, SE, S, SW, W, NW)
- ✅ **Magnetic Field Measurement** - Total field strength in microteslas (μT)
- ✅ **Magnetic Components** - X, Y, Z component breakdown
- ✅ **Metal Detection** - Detect nearby metal objects based on magnetic anomalies
- ✅ **Visual Compass** - Animated compass with rotating needle
- ✅ **Magnetic History** - Track magnetic field changes over time
- ✅ **Modern UI** - Beautiful dark theme with smooth animations

## Installation

```bash
npx expo install expo-sensors @expo/vector-icons
```

## Usage

### Basic Magnetometer Reading

```tsx
import { Magnetometer } from 'expo-sensors';

const available = await Magnetometer.isAvailableAsync();
if (available) {
  Magnetometer.setUpdateInterval(100);
  
  const subscription = Magnetometer.addListener((data) => {
    console.log('Magnetic Field:', data);
    console.log('X:', data.x);
    console.log('Y:', data.y);
    console.log('Z:', data.z);
  });
  
  subscription.remove();
}
```

### Calculate Compass Heading

```tsx
const subscription = Magnetometer.addListener((data) => {
  const { x, y } = data;
  
  const heading = Math.atan2(y, x) * (180 / Math.PI);
  const normalizedHeading = heading < 0 ? heading + 360 : heading;
  
  console.log('Heading:', normalizedHeading);
});
```

### Calculate Magnetic Field Strength

```tsx
const subscription = Magnetometer.addListener((data) => {
  const { x, y, z } = data;
  
  const fieldStrength = Math.sqrt(x * x + y * y + z * z);
  console.log('Field Strength:', fieldStrength, 'μT');
});
```

### Check Availability

```tsx
const isAvailable = await Magnetometer.isAvailableAsync();
```

### Set Update Interval

```tsx
Magnetometer.setUpdateInterval(100);
```

## API Reference

### Methods

- `isAvailableAsync()` - Check if magnetometer is available
- `setUpdateInterval(ms)` - Set update interval in milliseconds
- `addListener(callback)` - Listen to magnetic field changes
- `removeAllListeners()` - Remove all listeners

### Data Structure

```typescript
interface MagnetometerData {
  x: number;  // Magnetic field X component (μT)
  y: number;  // Magnetic field Y component (μT)
  z: number;  // Magnetic field Z component (μT)
}
```

## Components

### CompassVisualizer

Animated compass with rotating needle showing current heading.

```tsx
<CompassVisualizer heading={heading} magneticField={magneticField} />
```

### CompassInfo

Display compass information, direction, heading, and magnetic field data.

```tsx
<CompassInfo
  heading={heading}
  direction={direction}
  magneticField={magneticField}
  magneticX={magneticX}
  magneticY={magneticY}
  magneticZ={magneticZ}
  metalDetected={metalDetected}
/>
```

### CompassChart

Visualize magnetic field history over time.

```tsx
<CompassChart history={magneticHistory} />
```

## Compass Heading Calculation

The compass heading is calculated from the X and Y components of the magnetic field:

```typescript
const heading = Math.atan2(y, x) * (180 / Math.PI);
const normalizedHeading = heading < 0 ? heading + 360 : heading;
```

- **0°** = North
- **90°** = East
- **180°** = South
- **270°** = West

## Magnetic Field Strength

Total magnetic field strength is calculated using the magnitude formula:

```typescript
const fieldStrength = Math.sqrt(x * x + y * y + z * z);
```

Typical values:
- **Normal**: 20-50 μT (Earth's magnetic field)
- **High**: 50-100 μT (near magnetic objects)
- **Very High**: >100 μT (strong magnetic interference or metal objects)

## Metal Detection

Metal detection is based on magnetic field anomalies:
- Normal magnetic field: 20-50 μT
- Metal detected threshold: >80 μT
- Strong metal signal: >100 μT

## Direction Mapping

- **N** (North): 0° - 22.5° or 337.5° - 360°
- **NE** (Northeast): 22.5° - 67.5°
- **E** (East): 67.5° - 112.5°
- **SE** (Southeast): 112.5° - 157.5°
- **S** (South): 157.5° - 202.5°
- **SW** (Southwest): 202.5° - 247.5°
- **W** (West): 247.5° - 292.5°
- **NW** (Northwest): 292.5° - 337.5°

## Platform Considerations

### iOS
- ✅ Magnetometer is available on iOS devices
- ⚠️ Requires Motion & Fitness permission on iOS 17.4+
- ⚠️ Test on physical device (simulator doesn't support sensors)
- ⚠️ May need calibration for accurate readings

### Android
- ✅ Magnetometer is available on Android devices
- ⚠️ Some devices may not have a magnetometer sensor
- ⚠️ Requires physical device (emulator doesn't support sensors)
- ⚠️ May need calibration for accurate readings

### Web
- ❌ Magnetometer API is not available on web
- App will show availability warning

## Calibration

For accurate compass readings, calibrate your device:

1. **Figure-8 Motion**: Move your device in a figure-8 pattern
2. **Rotation**: Rotate device slowly in all directions
3. **Avoid Interference**: Keep away from magnetic objects and electronic devices

## Use Cases

- **Navigation Apps** - Compass functionality for direction finding
- **Metal Detection** - Detect nearby metal objects
- **Augmented Reality** - Orientation tracking for AR apps
- **Games** - Compass-based gameplay mechanics
- **Outdoor Apps** - Hiking and navigation assistance
- **Educational Apps** - Learn about magnetic fields and compass navigation

## Try It

[Open in Expo Snack](https://snack.expo.dev/@prasadranjane/expo-magnetometer-compass)

**Note**: Magnetometer requires a physical device with a magnetometer sensor. Test on iOS or Android for full functionality.

## License

MIT
