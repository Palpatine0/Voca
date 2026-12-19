import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { colors } from '../lib/theme';

type OrbVariant = 'mint' | 'peach' | 'lavender' | 'sky' | 'rose';

interface GradientOrbProps {
  variant?: OrbVariant;
  size?: number;
  style?: object;
}

const ORB_COLORS: Record<OrbVariant, [string, string]> = {
  mint: [colors.gradientMint, `${colors.canvas}00`],
  peach: [colors.gradientPeach, `${colors.canvas}00`],
  lavender: [colors.gradientLavender, `${colors.canvas}00`],
  sky: [colors.gradientSky, `${colors.canvas}00`],
  rose: [colors.gradientRose, `${colors.canvas}00`],
};

export function GradientOrb({ variant = 'mint', size = 200, style }: GradientOrbProps) {
  const gradientColors = ORB_COLORS[variant];

  return (
    <View
      style={[
        styles.container,
        { width: size, height: size, borderRadius: size / 2 },
        style,
      ]}
    >
      <LinearGradient
        colors={gradientColors}
        start={{ x: 0.2, y: 0.2 }}
        end={{ x: 0.8, y: 0.8 }}
        style={[styles.gradient, { borderRadius: size / 2 }]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
    opacity: 0.6,
  },
  gradient: {
    flex: 1,
  },
});
