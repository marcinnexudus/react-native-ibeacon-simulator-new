# react-native-ibeacon-simulator-new

A complete rewrite of [`@rodrigo7/react-native-ibeacon-simulator`](https://github.com/rodrigo7/react-native-ibeacon-simulator) for React Native's New Architecture (Turbo Modules, Codegen, JSI). If you are using the old (legacy) architecture, use the original library instead: https://github.com/rodrigo7/react-native-ibeacon-simulator

## Requirements

- React Native 0.80+
- iOS 13+
- Android API 21+

## Installation

```sh
npm install react-native-ibeacon-simulator-new
```

### iOS

Run pod install after installing:

```sh
cd ios && pod install
```

Add the following key to your `Info.plist` (required for Bluetooth access):

```xml
<key>NSBluetoothAlwaysUsageDescription</key>
<string>This app uses Bluetooth to broadcast as an iBeacon.</string>
```

### Android

On Android 12+ (API 31+), the `BLUETOOTH_ADVERTISE` permission is required. Add it to your `AndroidManifest.xml`:

```xml
<uses-permission android:name="android.permission.BLUETOOTH_ADVERTISE" />
```

Request it at runtime before calling `startAdvertising`:

```ts
import { PermissionsAndroid, Platform } from 'react-native';

if (Platform.OS === 'android' && Platform.Version >= 31) {
  await PermissionsAndroid.requestMultiple([
    PermissionsAndroid.PERMISSIONS.BLUETOOTH_ADVERTISE,
    PermissionsAndroid.PERMISSIONS.BLUETOOTH_CONNECT,
  ]);
}
```

## Quick Start

```ts
import BeaconBroadcast from 'react-native-ibeacon-simulator-new';

// Check whether the device can broadcast
const support = await BeaconBroadcast.checkTransmissionSupported();

if (support === 'supported') {
  // Start advertising as an iBeacon
  await BeaconBroadcast.startAdvertising(
    'B9407F30-F5F8-466E-AFF9-25556B57FE6D', // UUID
    'MyBeacon',                              // identifier (iOS only, ignored on Android)
    1,                                       // major
    1                                        // minor
  );

  // Later, stop advertising
  await BeaconBroadcast.stopAdvertising();
}
```

## API Reference

### `BeaconBroadcast.startAdvertising(uuid, identifier, major, minor)`

Starts broadcasting as an iBeacon.

| Parameter    | Type     | Description                                          |
|--------------|----------|------------------------------------------------------|
| `uuid`       | `string` | The proximity UUID of the beacon (standard UUID v4)  |
| `identifier` | `string` | A human-readable identifier (used on iOS only)       |
| `major`      | `number` | Major value (0–65535)                                |
| `minor`      | `number` | Minor value (0–65535)                                |

Returns `Promise<void>`. Throws if advertising cannot be started.

---

### `BeaconBroadcast.stopAdvertising()`

Stops an active beacon broadcast.

Returns `Promise<void>`.

---

### `BeaconBroadcast.checkTransmissionSupported()`

Returns a `Promise<TransmissionSupport>` indicating whether the device supports iBeacon advertising.

#### `TransmissionSupport` type

```ts
type TransmissionSupport =
  | 'supported'                      // Device can broadcast
  | 'notSupportedMinSdk'             // Android API level too low
  | 'notSupportedBle'                // Device does not support BLE
  | 'notSupportedCannotGetAdvertiser'; // BLE advertiser unavailable
```

## Migration from the Old Library

The original `@rodrigo7/react-native-ibeacon-simulator` used a different method naming convention. Here is a before/after comparison:

| Old library                                            | This library                                                  |
|--------------------------------------------------------|---------------------------------------------------------------|
| `BeaconBroadcast.startAdvertisingBeacon(uuid, id, major, minor)` | `BeaconBroadcast.startAdvertising(uuid, id, major, minor)` |
| `BeaconBroadcast.stopAdvertisingBeacon()`              | `BeaconBroadcast.stopAdvertising()`                           |
| `BeaconBroadcast.checkTransmissionSupported(cb)`       | `BeaconBroadcast.checkTransmissionSupported()` (Promise-based) |

## Platform Notes

- **iOS**: Advertising is always available on supported hardware. No runtime permissions are needed beyond the `Info.plist` entry.
- **Android**: Requires `BLUETOOTH_ADVERTISE` at runtime on Android 12+ (API 31+). On older versions, `ACCESS_FINE_LOCATION` may be required depending on the device.
- **Background mode**: Broadcasting stops when the app is backgrounded on both platforms. There is no background broadcasting support.

## License

MIT
