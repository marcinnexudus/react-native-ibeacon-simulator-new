import NativeIbeaconSimulatorNew from './NativeIbeaconSimulatorNew';
import type { TransmissionSupport } from './types';

export type { TransmissionSupport };

const BeaconBroadcast = {
  startAdvertising(uuid: string, identifier: string, major: number, minor: number): Promise<void> {
    return NativeIbeaconSimulatorNew.startAdvertising(uuid, identifier, major, minor);
  },

  stopAdvertising(): Promise<void> {
    return NativeIbeaconSimulatorNew.stopAdvertising();
  },

  async checkTransmissionSupported(): Promise<TransmissionSupport> {
    const result = await NativeIbeaconSimulatorNew.checkTransmissionSupported();
    return result as TransmissionSupport;
  },
};

export default BeaconBroadcast;
