#import "IbeaconSimulatorNew.h"

@implementation IbeaconSimulatorNew {
  CBPeripheralManager *_peripheralManager;
  NSDictionary *_pendingAdvertisementData;
  RCTPromiseResolveBlock _startResolve;
  RCTPromiseRejectBlock _startReject;
}

RCT_EXPORT_MODULE()

- (instancetype)init {
  self = [super init];
  if (self) {
    _peripheralManager = [[CBPeripheralManager alloc] initWithDelegate:self queue:nil];
  }
  return self;
}

+ (BOOL)requiresMainQueueSetup {
  return YES;
}

- (std::shared_ptr<facebook::react::TurboModule>)getTurboModule:
    (const facebook::react::ObjCTurboModule::InitParams &)params {
  return std::make_shared<facebook::react::NativeIbeaconSimulatorNewSpecJSI>(params);
}

#pragma mark - startAdvertising

- (void)startAdvertising:(NSString *)uuid
              identifier:(NSString *)identifier
                   major:(double)major
                   minor:(double)minor
                 resolve:(RCTPromiseResolveBlock)resolve
                  reject:(RCTPromiseRejectBlock)reject {
  NSUUID *nsuuid = [[NSUUID alloc] initWithUUIDString:uuid];
  if (!nsuuid) {
    reject(@"INVALID_UUID", @"Invalid UUID format", nil);
    return;
  }

  CLBeaconRegion *region = [[CLBeaconRegion alloc]
      initWithUUID:nsuuid
             major:(CLBeaconMajorValue)major
             minor:(CLBeaconMinorValue)minor
        identifier:identifier];

  NSDictionary *advertisementData = [region peripheralDataWithMeasuredPower:nil];

  if (_peripheralManager.state == CBManagerStatePoweredOn) {
    [_peripheralManager startAdvertising:advertisementData];
    resolve(nil);
  } else {
    _pendingAdvertisementData = advertisementData;
    _startResolve = resolve;
    _startReject = reject;
  }
}

#pragma mark - stopAdvertising

- (void)stopAdvertising:(RCTPromiseResolveBlock)resolve
                 reject:(RCTPromiseRejectBlock)reject {
  [_peripheralManager stopAdvertising];
  _pendingAdvertisementData = nil;
  _startResolve = nil;
  _startReject = nil;
  resolve(nil);
}

#pragma mark - checkTransmissionSupported

- (void)checkTransmissionSupported:(RCTPromiseResolveBlock)resolve
                            reject:(RCTPromiseRejectBlock)reject {
  resolve(@"supported");
}

#pragma mark - CBPeripheralManagerDelegate

- (void)peripheralManagerDidUpdateState:(CBPeripheralManager *)peripheral {
  if (peripheral.state == CBManagerStatePoweredOn && _pendingAdvertisementData) {
    [_peripheralManager startAdvertising:_pendingAdvertisementData];
    if (_startResolve) {
      _startResolve(nil);
      _startResolve = nil;
      _startReject = nil;
    }
    _pendingAdvertisementData = nil;
  } else if (peripheral.state != CBManagerStatePoweredOn && _startReject) {
    _startReject(@"BLUETOOTH_OFF", @"Bluetooth is not available", nil);
    _startResolve = nil;
    _startReject = nil;
    _pendingAdvertisementData = nil;
  }
}

@end
