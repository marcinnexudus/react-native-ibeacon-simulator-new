package com.ibeaconsimulatornew

import com.facebook.react.bridge.*
import org.altbeacon.beacon.*

class IbeaconSimulatorNewModule(reactContext: ReactApplicationContext) :
    NativeIbeaconSimulatorNewSpec(reactContext) {

  private var beaconTransmitter: BeaconTransmitter? = null

  companion object {
    const val NAME = NativeIbeaconSimulatorNewSpec.NAME
    const val IBEACON_LAYOUT = "m:2-3=0215,i:4-19,i:20-21,i:22-23,p:24-24"
  }

  override fun startAdvertising(uuid: String, identifier: String, major: Double, minor: Double, promise: Promise) {
    try {
      val beacon = Beacon.Builder()
        .setId1(uuid)
        .setId2(major.toInt().toString())
        .setId3(minor.toInt().toString())
        .setManufacturer(0x004C)
        .setTxPower(-59)
        .build()

      val beaconParser = BeaconParser().setBeaconLayout(IBEACON_LAYOUT)
      beaconTransmitter = BeaconTransmitter(reactApplicationContext, beaconParser)
      beaconTransmitter?.startAdvertising(beacon)
      promise.resolve(null)
    } catch (e: Exception) {
      promise.reject("ADVERTISE_ERROR", e.message, e)
    }
  }

  override fun stopAdvertising(promise: Promise) {
    try {
      beaconTransmitter?.stopAdvertising()
      beaconTransmitter = null
      promise.resolve(null)
    } catch (e: Exception) {
      promise.reject("ADVERTISE_ERROR", e.message, e)
    }
  }

  override fun checkTransmissionSupported(promise: Promise) {
    val result = BeaconTransmitter.checkTransmissionSupported(reactApplicationContext)
    val status = when (result) {
      BeaconTransmitter.SUPPORTED -> "supported"
      BeaconTransmitter.NOT_SUPPORTED_MIN_SDK -> "notSupportedMinSdk"
      BeaconTransmitter.NOT_SUPPORTED_BLE -> "notSupportedBle"
      else -> "notSupportedCannotGetAdvertiser"
    }
    promise.resolve(status)
  }
}
