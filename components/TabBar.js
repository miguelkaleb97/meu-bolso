import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import colors from '../colors';

export default function TabBar({ tabs, current, onChange }) {
  return (
    <View style={styles.bar}>
      {tabs.map((t) => (
        <Pressable key={t.key} style={styles.tab} onPress={() => onChange(t.key)}>
          <Text style={{ fontSize: 20 }}>{t.icon}</Text>
          <Text style={[styles.label, current === t.key && { color: colors.primary, fontWeight: '700' }]}>{t.label}</Text>
        </Pressable>
      ))}
    </View>
  );
}
const styles = StyleSheet.create({
  bar: { flexDirection: 'row', backgroundColor: colors.card, borderTopWidth: 1, borderTopColor: colors.border, paddingBottom: 6 },
  tab: { flex: 1, alignItems: 'center', paddingVertical: 8 },
  label: { fontSize: 12, color: colors.muted, marginTop: 2 },
});
