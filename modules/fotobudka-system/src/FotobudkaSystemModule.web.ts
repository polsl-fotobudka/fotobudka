import { registerWebModule, NativeModule } from 'expo';

// FotobudkaSystemModule is not available on the web platform.
class FotobudkaSystemModule extends NativeModule<{}> {}

export default registerWebModule(FotobudkaSystemModule, 'FotobudkaSystemModule');
