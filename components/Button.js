import React from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';
import colors from '../colors';

export default function Button({ title, onPress, color = colors.primary, style }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.btn, { backgroundColor: color, opacity: pressed ? 0.8 : 1 }, style]}>
      <Text style={styles.txt}>{title}</Text>
    </Pressable>
  );
}
const styles = StyleSheet.create({
  btn: { paddingVertical: 14, borderRadius: 12, alignItems: 'center' },
  txt: { color: '#fff', fontWeight: '700', fontSize: 16 },
});
