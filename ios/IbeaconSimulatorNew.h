#import <Foundation/Foundation.h>
#import <CoreBluetooth/CoreBluetooth.h>
#import <CoreLocation/CoreLocation.h>
#import <IbeaconSimulatorNewSpec/IbeaconSimulatorNewSpec.h>

NS_ASSUME_NONNULL_BEGIN

@interface IbeaconSimulatorNew : NSObject <NativeIbeaconSimulatorNewSpec, CBPeripheralManagerDelegate>

@end

NS_ASSUME_NONNULL_END
