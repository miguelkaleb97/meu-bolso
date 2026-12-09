import React from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';
import colors from '../colors';

export default function Chip({ label, active, onPress }) {
  return (
    <Pressable onPress={onPress} style={[styles.chip, active && styles.on]}>
      <Text style={[styles.txt, active && { color: '#fff' }]}>{label}</Text>
    </Pressable>
  );
}
const styles = StyleSheet.create({
  chip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.card, marginRight: 8, marginBottom: 8 },
  on: { backgroundColor: colors.primary, borderColor: colors.primary },
  txt: { color: colors.text, fontWeight: '600' },
});
