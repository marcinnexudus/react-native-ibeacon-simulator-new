import type { TurboModule } from 'react-native';
import { TurboModuleRegistry } from 'react-native';

export interface Spec extends TurboModule {
  startAdvertising(uuid: string, identifier: string, major: number, minor: number): Promise<void>;
  stopAdvertising(): Promise<void>;
  checkTransmissionSupported(): Promise<string>;
}

export default TurboModuleRegistry.getEnforcing<Spec>('IbeaconSimulatorNew');
