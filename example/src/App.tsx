import { useState } from 'react';
import {
  SafeAreaView,
  Text,
  View,
  Button,
  TextInput,
  StyleSheet,
  Platform,
  PermissionsAndroid,
  ScrollView,
} from 'react-native';
import BeaconBroadcast from 'react-native-ibeacon-simulator-new';
import type { TransmissionSupport } from 'react-native-ibeacon-simulator-new';

export default function App() {
  const [uuid, setUuid] = useState('B9407F30-F5F8-466E-AFF9-25556B57FE6D');
  const [identifier, setIdentifier] = useState('TestBeacon');
  const [major, setMajor] = useState('1');
  const [minor, setMinor] = useState('1');
  const [isBroadcasting, setIsBroadcasting] = useState(false);
  const [transmissionSupport, setTransmissionSupport] = useState<TransmissionSupport | null>(null);
  const [logs, setLogs] = useState<string[]>([]);

  const log = (msg: string) => {
    setLogs((prev) => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev.slice(0, 29)]);
  };

  const handleRequestPermissions = async () => {
    if (Platform.OS === 'android') {
      const granted = await PermissionsAndroid.requestMultiple([
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        ...(Platform.Version >= 31
          ? [PermissionsAndroid.PERMISSIONS.BLUETOOTH_ADVERTISE, PermissionsAndroid.PERMISSIONS.BLUETOOTH_CONNECT]
          : []),
      ]);
      log(`Permissions: ${JSON.stringify(granted)}`);
    } else {
      log('iOS: no runtime permissions needed for advertising');
    }
  };

  const handleCheckSupport = async () => {
    const result = await BeaconBroadcast.checkTransmissionSupported();
    setTransmissionSupport(result);
    log(`Transmission support: ${result}`);
  };

  const handleStart = async () => {
    try {
      await BeaconBroadcast.startAdvertising(uuid, identifier, parseInt(major, 10), parseInt(minor, 10));
      setIsBroadcasting(true);
      log(`Broadcasting: UUID=${uuid.substring(0, 8)}... M:${major} m:${minor}`);
    } catch (e: any) {
      log(`Error: ${e.message}`);
    }
  };

  const handleStop = async () => {
    await BeaconBroadcast.stopAdvertising();
    setIsBroadcasting(false);
    log('Stopped broadcasting');
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>iBeacon Simulator Demo</Text>
      <Text style={styles.status}>
        {isBroadcasting ? 'Broadcasting' : 'Idle'}
        {transmissionSupport ? ` | Support: ${transmissionSupport}` : ''}
      </Text>

      <View style={styles.inputs}>
        <TextInput style={styles.input} value={uuid} onChangeText={setUuid} placeholder="UUID" />
        <TextInput style={styles.input} value={identifier} onChangeText={setIdentifier} placeholder="Identifier" />
        <View style={styles.row}>
          <TextInput style={[styles.input, styles.half]} value={major} onChangeText={setMajor} placeholder="Major" keyboardType="numeric" />
          <TextInput style={[styles.input, styles.half]} value={minor} onChangeText={setMinor} placeholder="Minor" keyboardType="numeric" />
        </View>
      </View>

      <View style={styles.buttons}>
        <Button title="Request Permissions" onPress={handleRequestPermissions} />
        <Button title="Check Support" onPress={handleCheckSupport} />
        <Button
          title={isBroadcasting ? 'Stop Broadcasting' : 'Start Broadcasting'}
          onPress={isBroadcasting ? handleStop : handleStart}
        />
      </View>

      <ScrollView style={styles.logs}>
        {logs.map((l, i) => (
          <Text key={i} style={styles.logLine}>{l}</Text>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f5f5f5' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 4 },
  status: { fontSize: 14, color: '#666', marginBottom: 16 },
  inputs: { marginBottom: 16 },
  input: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 10, marginBottom: 8, fontSize: 14 },
  row: { flexDirection: 'row', gap: 8 },
  half: { flex: 1 },
  buttons: { gap: 8, marginBottom: 16 },
  logs: { flex: 1 },
  logLine: { fontSize: 11, color: '#333', fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace' },
});
