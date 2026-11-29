import { NativeModule, requireNativeModule } from 'expo';

declare class FotobudkaSystemModule extends NativeModule<{}> {}

export default requireNativeModule<FotobudkaSystemModule>('FotobudkaSystem');
