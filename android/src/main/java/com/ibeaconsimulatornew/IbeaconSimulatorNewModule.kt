package com.ibeaconsimulatornew

import com.facebook.react.bridge.ReactApplicationContext

class IbeaconSimulatorNewModule(reactContext: ReactApplicationContext) :
  NativeIbeaconSimulatorNewSpec(reactContext) {

  override fun multiply(a: Double, b: Double): Double {
    return a * b
  }

  companion object {
    const val NAME = NativeIbeaconSimulatorNewSpec.NAME
  }
}
