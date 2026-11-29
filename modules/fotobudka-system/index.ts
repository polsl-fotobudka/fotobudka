// Re-export the native module. On web, it will be resolved to FotobudkaSystemModule.web.ts
// and on native platforms to FotobudkaSystemModule.ts
export { default } from './src/FotobudkaSystemModule';
export * from './src/FotobudkaSystem.types';
