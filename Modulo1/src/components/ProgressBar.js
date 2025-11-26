import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export function ProgressBar({ progress }) {
  const pct = Math.max(0, Math.min(100, Math.round(progress)));
  return (
    <View style={styles.wrapper}>
      <View style={styles.track}>
        <View style={[styles.fill, { width: `${pct}%` }]} />
      </View>
      <Text style={styles.text}>{pct}% completo</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { marginBottom: 16 },
  track: { height: 12, backgroundColor: '#E5E7EB', borderRadius: 12, overflow: 'hidden' },
  fill: { height: '100%', backgroundColor: '#06B6D4' },
  text: { marginTop: 8, textAlign: 'center', color: '#0369A1' },
});
