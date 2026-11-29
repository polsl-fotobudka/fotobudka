// src/components/body.tsx
import { Image, type ImageProps } from 'expo-image';
import { StyleSheet, View, type ViewProps } from 'react-native';

import { useTheme } from '@/hooks/use-theme';
const background = require('../../assets/images/background.svg');

export function Body({ style, children, ...props }: ViewProps) {
  return (
      <View {...props} style={[styles.body, style]}>
        <View pointerEvents="none" style={StyleSheet.absoluteFill}>
          <Image
              source={background}
              style={StyleSheet.absoluteFill}
              contentFit="cover"
              accessible={false}
          />
        </View>

        {children}
      </View>
  );
}

const styles = StyleSheet.create({
  body: {
    flex: 1,
    backgroundColor: '#EA5AFF',
    padding: 24,
  },
});